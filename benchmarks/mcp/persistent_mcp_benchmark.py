#!/usr/bin/env python3
"""Benchmark persistent hermes-mcp function recovery with atomic per-function outputs."""
from __future__ import annotations
import datetime as dt
import hashlib
import json
import os
import random
import select
import subprocess
import sys
import threading
import time
from pathlib import Path

BIN = Path.home() / "tools/hermes-decomp-v0.2.4/extracted/hermes-mcp"
HBC = Path.home() / "HERMES_ONLY/input/discord-index.android.bundle.hbc"
FUNCTIONS = Path.home() / "HERMES_ONLY/metadata/functions.json"
MODULES = Path.home() / "HERMES_COMPLETE_RECOVERY/benchmarks/cached_modules/all_modules.json"
ROOT = Path.home() / "HERMES_COMPLETE_RECOVERY/benchmarks/mcp"
CACHE = Path(str(HBC) + ".hdcache")
RPC_TIMEOUT = 120
CGROUP_SOFT_LIMIT = int(4.8 * 1024**3)  # user's requested ~80% guard for a nominal 6 GiB runtime


def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for block in iter(lambda: f.read(4 * 1024 * 1024), b""):
            h.update(block)
    return h.hexdigest()


def cgroup_current() -> int | None:
    try:
        return int(Path("/sys/fs/cgroup/system.slice/memory.current").read_text().strip())
    except (OSError, ValueError):
        return None


def process_rss_kib(pid: int) -> int:
    try:
        for line in Path(f"/proc/{pid}/status").read_text().splitlines():
            if line.startswith("VmRSS:"):
                return int(line.split()[1])
    except OSError:
        pass
    return 0


def atomic_json(path: Path, obj: object) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".tmp")
    with tmp.open("w", encoding="utf-8") as f:
        json.dump(obj, f, indent=2, ensure_ascii=False)
        f.write("\n")
        f.flush()
        os.fsync(f.fileno())
    os.replace(tmp, path)


def atomic_text(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".tmp")
    with tmp.open("w", encoding="utf-8", errors="replace") as f:
        f.write(text)
        f.flush()
        os.fsync(f.fileno())
    os.replace(tmp, path)


def choose_sample() -> list[dict]:
    functions = json.loads(FUNCTIONS.read_text())
    modules = json.loads(MODULES.read_text())
    by_id = {r["id"]: r for r in functions if isinstance(r.get("id"), int)}
    eligible = [r for r in functions if isinstance(r.get("id"), int) and r["id"] != 0 and r.get("size", 0) > 0]
    ordered = sorted(eligible, key=lambda r: (r.get("size", 0), r["id"]))
    chosen: dict[int, set[str]] = {}

    def add(records, tag):
        n = len(records)
        for r in records:
            chosen.setdefault(r["id"], set()).add(tag)

    add(ordered[:20], "small")
    mid = ordered[len(ordered)//2 - 10:len(ordered)//2 + 10]
    add(mid, "median-size")
    add(ordered[-20:], "large")

    roots = [m.get("function_id") for m in modules if isinstance(m, dict)]
    roots = [by_id[i] for i in roots if isinstance(i, int) and i in by_id]
    if roots:
        stride = max(1, len(roots) // 20)
        add(roots[::stride][:20], "module-entry")

    rng = random.Random(980024)
    remaining = [r for r in eligible if r["id"] not in chosen]
    rng.shuffle(remaining)
    for r in remaining:
        if len(chosen) >= 100:
            break
        add([r], "random")
    result = []
    for fid in sorted(chosen):
        r = by_id[fid]
        result.append({"function_id": fid, "name": r.get("name"), "size": r.get("size"), "params": r.get("params"), "categories": sorted(chosen[fid])})
    if len(result) < 100:
        raise RuntimeError(f"Only selected {len(result)} functions")
    return result[:100]


class StdioMCP:
    def __init__(self):
        self.proc = subprocess.Popen([str(BIN)], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE, bufsize=0, env={**os.environ, "RUST_LOG": "debug"})
        self.buf = b""
        self.next_id = 1
        self.peak_rss = 0
        self.peak_cgroup = cgroup_current() or 0
        self.stderr_path = ROOT / "server.stderr.log"
        self.stderr_file = self.stderr_path.open("wb")
        self.stderr_thread = threading.Thread(target=self._copy_stderr, daemon=True)
        self.stderr_thread.start()

    def _copy_stderr(self):
        while True:
            chunk = self.proc.stderr.read(65536)
            if not chunk:
                break
            self.stderr_file.write(chunk)
            self.stderr_file.flush()

    def observe(self):
        self.peak_rss = max(self.peak_rss, process_rss_kib(self.proc.pid))
        cur = cgroup_current()
        if cur is not None:
            self.peak_cgroup = max(self.peak_cgroup, cur)
            if cur > CGROUP_SOFT_LIMIT:
                raise MemoryError(f"cgroup current {cur} exceeded ~4.8 GiB soft guard")

    def send(self, obj):
        self.proc.stdin.write((json.dumps(obj, separators=(",", ":")) + "\n").encode())
        self.proc.stdin.flush()

    def receive(self, wanted_ids: set[int], timeout=RPC_TIMEOUT):
        deadline = time.monotonic() + timeout
        received = {}
        while wanted_ids - received.keys():
            self.observe()
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                raise TimeoutError(f"MCP response timeout for ids {sorted(wanted_ids-received.keys())}")
            ready, _, _ = select.select([self.proc.stdout.fileno()], [], [], min(0.2, remaining))
            if not ready:
                if self.proc.poll() is not None:
                    raise RuntimeError(f"MCP server exited {self.proc.returncode}")
                continue
            chunk = os.read(self.proc.stdout.fileno(), 65536)
            if not chunk:
                raise RuntimeError("MCP stdout closed")
            self.buf += chunk
            while b"\n" in self.buf:
                line, self.buf = self.buf.split(b"\n", 1)
                if not line.strip():
                    continue
                msg = json.loads(line)
                mid = msg.get("id")
                if mid in wanted_ids:
                    received[mid] = msg
        return received

    def request(self, method, params, timeout=RPC_TIMEOUT):
        ident = self.next_id
        self.next_id += 1
        self.send({"jsonrpc": "2.0", "id": ident, "method": method, "params": params})
        return self.receive({ident}, timeout)[ident]

    def call(self, name, arguments, timeout=RPC_TIMEOUT):
        return self.request("tools/call", {"name": name, "arguments": arguments}, timeout)

    def initialize(self):
        init = self.request("initialize", {"protocolVersion": "2024-11-05", "capabilities": {}, "clientInfo": {"name": "hermes-recovery-benchmark", "version": "1.0"}})
        self.send({"jsonrpc": "2.0", "method": "notifications/initialized", "params": {}})
        return init

    def stop(self):
        try:
            self.request("shutdown", {}, timeout=3)
        except Exception:
            pass
        try:
            self.proc.stdin.close()
        except Exception:
            pass
        try:
            self.proc.terminate()
            self.proc.wait(timeout=5)
        except Exception:
            self.proc.kill()
            self.proc.wait()
        self.stderr_file.close()


def extract_text(response) -> tuple[str, bool]:
    if "error" in response:
        return json.dumps(response["error"], ensure_ascii=False), True
    result = response.get("result", {})
    is_error = bool(result.get("isError"))
    content = result.get("content", [])
    text = "\n".join(item.get("text", "") for item in content if isinstance(item, dict))
    if not text and "structuredContent" in result:
        text = json.dumps(result["structuredContent"], ensure_ascii=False)
    return text, is_error


def persist_result(outdir: Path, item: dict, response: dict, elapsed: float, phase: str) -> dict:
    text, is_error = extract_text(response)
    fid = item["function_id"]
    out = outdir / f"function_{fid:06d}.js"
    atomic_text(out, text)
    rec = {**item, "phase": phase, "status": "ERROR" if is_error or not text.strip() else "NONEMPTY_SOURCE_OUTPUT", "elapsed_seconds": round(elapsed, 6), "output_path": str(out), "output_bytes": out.stat().st_size, "is_error": is_error, "contains_placeholder_pattern": "{ ... }" in text or "{...}" in text}
    return rec


def main():
    ROOT.mkdir(parents=True, exist_ok=True)
    sample = choose_sample()
    atomic_json(ROOT / "sample_functions.json", sample)
    cache_before = {"exists": CACHE.exists(), "size_bytes": CACHE.stat().st_size if CACHE.exists() else None, "sha256": sha256(CACHE) if CACHE.exists() else None}
    data = {"started_utc": dt.datetime.now(dt.timezone.utc).isoformat(), "method": "one persistent hermes-mcp stdio process, one load_file, repeated decompile_function calls", "binary": str(BIN), "binary_sha256": sha256(BIN), "input": str(HBC), "input_sha256": sha256(HBC), "cache_before": cache_before, "sample_count": len(sample), "sample_categories": {tag: sum(tag in r["categories"] for r in sample) for tag in sorted({t for r in sample for t in r["categories"]})}, "phases": []}
    atomic_json(ROOT / "benchmark.json", data)
    client = StdioMCP()
    try:
        data["initialize"] = client.initialize()
        t0 = time.monotonic()
        loaded = client.call("load_file", {"path": str(HBC)})
        load_elapsed = time.monotonic() - t0
        data["load_file"] = {"elapsed_seconds": round(load_elapsed, 3), "response": loaded, "peak_rss_kib_so_far": client.peak_rss, "peak_cgroup_bytes_so_far": client.peak_cgroup}
        atomic_json(ROOT / "benchmark.json", data)
        if loaded.get("error") or loaded.get("result", {}).get("isError"):
            raise RuntimeError("load_file failed: " + json.dumps(loaded)[:1000])

        phase_dir = ROOT / "serial"
        phase_dir.mkdir(exist_ok=True)
        records = []
        start_all = time.monotonic()
        for ix, item in enumerate(sample, 1):
            t0 = time.monotonic()
            response = client.call("decompile_function", {"function_id": item["function_id"]})
            rec = persist_result(phase_dir, item, response, time.monotonic() - t0, "serial")
            records.append(rec)
            if ix % 10 == 0 or ix == len(sample):
                phase = {"workers": 1, "completed": ix, "total": len(sample), "elapsed_seconds": round(time.monotonic() - start_all, 3), "records": records, "peak_rss_kib": client.peak_rss, "peak_cgroup_bytes": client.peak_cgroup}
                data["phases"] = [phase]
                atomic_json(ROOT / "benchmark.json", data)
                print(f"serial progress {ix}/{len(sample)} elapsed={phase['elapsed_seconds']}s peak_rss={client.peak_rss}KiB", flush=True)
        serial_elapsed = time.monotonic() - start_all
        data["phases"] = [{"workers": 1, "completed": len(records), "total": len(sample), "elapsed_seconds": round(serial_elapsed, 3), "functions_per_second": round(len(records)/serial_elapsed, 4), "records": records, "peak_rss_kib": client.peak_rss, "peak_cgroup_bytes": client.peak_cgroup}]
        atomic_json(ROOT / "benchmark.json", data)

        # Test 2 and 4 simultaneous in-flight requests within this same loaded process.
        for workers in (2, 4):
            phase_dir = ROOT / f"workers_{workers}"
            phase_dir.mkdir(exist_ok=True)
            start_all = time.monotonic()
            records = []
            for start in range(0, len(sample), workers):
                batch = sample[start:start+workers]
                ids = []
                sent_at = {}
                for item in batch:
                    ident = client.next_id
                    client.next_id += 1
                    ids.append(ident)
                    sent_at[ident] = time.monotonic()
                    client.send({"jsonrpc": "2.0", "id": ident, "method": "tools/call", "params": {"name": "decompile_function", "arguments": {"function_id": item["function_id"]}}})
                responses = client.receive(set(ids))
                now = time.monotonic()
                for ident, item in zip(ids, batch):
                    rec = persist_result(phase_dir, item, responses[ident], now - sent_at[ident], f"workers_{workers}")
                    records.append(rec)
                if len(records) % 20 == 0 or len(records) == len(sample):
                    print(f"workers={workers} progress {len(records)}/{len(sample)} elapsed={time.monotonic()-start_all:.3f}s", flush=True)
            elapsed = time.monotonic() - start_all
            data["phases"].append({"workers": workers, "completed": len(records), "total": len(sample), "elapsed_seconds": round(elapsed, 3), "functions_per_second": round(len(records)/elapsed, 4), "records": records, "peak_rss_kib": client.peak_rss, "peak_cgroup_bytes": client.peak_cgroup})
            atomic_json(ROOT / "benchmark.json", data)

    except Exception as e:
        data["error"] = repr(e)
        atomic_json(ROOT / "benchmark.json", data)
        raise
    finally:
        client.stop()
    data["finished_utc"] = dt.datetime.now(dt.timezone.utc).isoformat()
    data["cache_after"] = {"exists": CACHE.exists(), "size_bytes": CACHE.stat().st_size if CACHE.exists() else None, "sha256": sha256(CACHE) if CACHE.exists() else None}
    atomic_json(ROOT / "benchmark.json", data)
    print(json.dumps({"load_file": data.get("load_file"), "phases": [{k:v for k,v in p.items() if k!="records"} for p in data["phases"]], "cache_after": data["cache_after"], "finished_utc": data["finished_utc"]}, indent=2), flush=True)


if __name__ == "__main__":
    main()
