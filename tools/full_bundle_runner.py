#!/usr/bin/env python3
"""Run one default full-bundle decompilation, monitor resources, and checkpoint atomically."""
from __future__ import annotations
import datetime as dt
import hashlib
import json
import os
from pathlib import Path
import signal
import subprocess
import time

ROOT = Path.home() / "HERMES_COMPLETE_RECOVERY"
BIN = Path.home() / "tools/hermes-decomp-v0.2.4/extracted/hermes-decomp"
HBC = Path.home() / "HERMES_ONLY/input/discord-index.android.bundle.hbc"
CACHE = Path(str(HBC) + ".hdcache")
OUT = ROOT / "full/decompiled.js"
LOG = ROOT / "logs/full_decompile.stderr.log"
STDOUT = ROOT / "logs/full_decompile.stdout.log"
RUN = ROOT / "logs/full_decompile_run.json"
CHECKPOINT = ROOT / "checkpoints/full_bundle_progress.json"
CGROUP_LIMIT = 4.8 * 1024**3
REPORT_INTERVAL = 15.0


def atomic_json(path: Path, obj: object) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".tmp")
    with tmp.open("w", encoding="utf-8") as f:
        json.dump(obj, f, indent=2, ensure_ascii=False)
        f.write("\n")
        f.flush()
        os.fsync(f.fileno())
    os.replace(tmp, path)


def sha(path: Path) -> str | None:
    if not path.is_file():
        return None
    h = hashlib.sha256()
    with path.open("rb") as f:
        for block in iter(lambda: f.read(4 * 1024 * 1024), b""):
            h.update(block)
    return h.hexdigest()


def proc_rss_kib(pid: int) -> int | None:
    try:
        for line in Path(f"/proc/{pid}/status").read_text().splitlines():
            if line.startswith("VmRSS:"):
                return int(line.split()[1])
    except OSError:
        pass
    return None


def cgroup_current() -> int | None:
    try:
        return int(Path("/sys/fs/cgroup/system.slice/memory.current").read_text().strip())
    except (OSError, ValueError):
        return None


def main() -> int:
    for p in [OUT, LOG, STDOUT, RUN, CHECKPOINT]:
        if p.exists():
            raise SystemExit(f"Refusing to overwrite existing output: {p}")
    running = subprocess.run(["pgrep", "-af", r"^/home/ubuntu/tools/hermes-decomp-v0.2.4/extracted/hermes-decomp|^/home/ubuntu/tools/hermes-decomp-v0.2.4/extracted/hermes-mcp"], text=True, capture_output=True).stdout.strip()
    if running:
        raise SystemExit("Refusing to start while another Hermes process is active:\n" + running)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    LOG.parent.mkdir(parents=True, exist_ok=True)
    command = [str(BIN), "decompile", str(HBC), "-o", str(OUT), "--log", "debug"]
    cache_before = {"path": str(CACHE), "size_bytes": CACHE.stat().st_size if CACHE.exists() else None, "sha256": sha(CACHE)}
    record = {"started_utc": dt.datetime.now(dt.timezone.utc).isoformat(), "command": command, "input_sha256": sha(HBC), "binary_sha256": sha(BIN), "cache_before": cache_before, "cgroup_limit_configured": Path("/sys/fs/cgroup/system.slice/memory.max").read_text().strip(), "soft_cgroup_guard_bytes": int(CGROUP_LIMIT), "termination_reason": None, "exit_code": None, "peak_process_rss_kib": 0, "peak_cgroup_current_bytes": cgroup_current(), "progress_samples": []}
    atomic_json(RUN, record)
    start = time.monotonic()
    next_log = start
    guard = False
    with STDOUT.open("wb") as stdout, LOG.open("wb") as stderr:
        p = subprocess.Popen(command, stdout=stdout, stderr=stderr, start_new_session=True)
        record["pid"] = p.pid
        while p.poll() is None:
            now = time.monotonic()
            rss = proc_rss_kib(p.pid)
            cg = cgroup_current()
            if rss is not None:
                record["peak_process_rss_kib"] = max(record["peak_process_rss_kib"], rss)
            if cg is not None:
                record["peak_cgroup_current_bytes"] = max(record["peak_cgroup_current_bytes"] or 0, cg)
            sample = {"elapsed_seconds": round(now-start, 1), "rss_kib": rss, "cgroup_current_bytes": cg, "output_bytes": OUT.stat().st_size if OUT.exists() else 0}
            record["latest_sample"] = sample
            if now >= next_log:
                record["progress_samples"].append(sample)
                record["updated_utc"] = dt.datetime.now(dt.timezone.utc).isoformat()
                atomic_json(CHECKPOINT, record)
                atomic_json(RUN, record)
                print(f"full-decompile progress elapsed={sample['elapsed_seconds']}s rss_kib={rss} cgroup={cg} output_bytes={sample['output_bytes']}", flush=True)
                next_log = now + REPORT_INTERVAL
            if cg is not None and cg > CGROUP_LIMIT:
                guard = True
                record["termination_reason"] = "soft_memory_guard_4_8GiB_cgroup_current"
                p.send_signal(signal.SIGTERM)
                try:
                    p.wait(timeout=10)
                except subprocess.TimeoutExpired:
                    p.kill()
                    p.wait()
                break
            time.sleep(0.5)
        rc = p.wait()
    elapsed = time.monotonic() - start
    record.update({"finished_utc": dt.datetime.now(dt.timezone.utc).isoformat(), "elapsed_seconds": round(elapsed, 3), "exit_code": rc, "termination_reason": record.get("termination_reason") or ("successful_exit" if rc == 0 else "other_failure"), "output_exists": OUT.exists(), "output_size_bytes": OUT.stat().st_size if OUT.exists() else 0, "output_sha256": sha(OUT), "cache_after": {"path": str(CACHE), "size_bytes": CACHE.stat().st_size if CACHE.exists() else None, "sha256": sha(CACHE)}, "stderr_size_bytes": LOG.stat().st_size, "stdout_size_bytes": STDOUT.stat().st_size})
    if record["output_size_bytes"] > 0:
        with OUT.open("rb") as f:
            record["output_prefix"] = f.read(256).decode("utf-8", errors="replace")
        record["readable_utf8"] = True
    else:
        record["readable_utf8"] = False
    atomic_json(RUN, record)
    atomic_json(CHECKPOINT, record)
    print(json.dumps({k:record[k] for k in ["finished_utc","elapsed_seconds","exit_code","termination_reason","peak_process_rss_kib","peak_cgroup_current_bytes","output_size_bytes","output_sha256","cache_after","stderr_size_bytes","readable_utf8"]}, indent=2), flush=True)
    if guard:
        return 75
    return rc if rc is not None else 1


if __name__ == "__main__":
    raise SystemExit(main())
