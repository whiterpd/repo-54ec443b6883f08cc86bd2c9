# HERMES_COMPLETE_RECOVERY

This folder contains a default-mode, module-level reconstruction of the Discord Android Hermes bundle plus the supporting provenance, benchmarks, syntax audits, and coverage manifest. The central source artifact is [`full/decompiled.js`](full/decompiled.js); its exact parser and module-coverage results are in [`audit/module_coverage_acorn.json`](audit/module_coverage_acorn.json). Read [`FINAL_REPORT.md`](FINAL_REPORT.md) for measured performance, limitations, and the selective repair outcomes.

## Main artifacts

- `full/decompiled.js` — complete 20,233-module default-mode render; 137,986,771 bytes.
- `audit/module_coverage_acorn.json` — JSX-aware parse status for every emitted module, including the seven remaining syntax errors.
- `audit/function_recovery_manifest.jsonl` — one record for each of the 142,021 HBC function IDs with conservative source-attribution status.
- `audit/function_recovery_manifest_summary.json` — manifest totals and the per-function mapping limitation.
- `audit/mcp_sample_syntax.json` — validation and hashes for the 100 individually saved MCP function samples.
- `audit/module_dependency_graph.json` — Metro module-level dependencies; it is not a function-closure graph.
- `audit/closure_relationship_graph.json` — explicit status that a complete function-closure graph was not reconstructed.
- `benchmarks/` — warm-cache module rendering and persistent MCP throughput evidence.
- `logs/` — full-render, targeted rerender, guarded deep and assembly attempt records.
- `provenance/` — copied HBC bundle, warm cache, metadata, source logs, and verified v0.2.4 release tools. The uploaded APK itself is excluded.

The seven syntax-invalid module IDs are `5249`, `7020`, `7121`, `8800`, `10029`, `10310`, and `10981`. A default-mode repeat rendered each byte-identically, so these were not replaced with unvalidated edits. The `--deep` repair and full assembly attempts crossed the recorded 4.8 GiB soft memory guard and produced no output; their records are retained.

## Integrity

`SHA256SUMS.txt` covers the package files other than itself, the ZIP, and the external ZIP checksum sidecar. From this directory, verify its entries with:

```sh
sha256sum -c SHA256SUMS.txt
```

Test the archive with `unzip -t HERMES_ONLY_VALIDATED.zip`. Verify the archive checksum using `HERMES_ONLY_VALIDATED.zip.sha256`. The ZIP contains no APK file; it does include the extracted Hermes bundle and analysis cache needed to reproduce the work.
