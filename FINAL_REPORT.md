# Discord Android Hermes recovery report

## Result

The default, cache-warm decompilation recovered the full Metro module set from the 46,642,880-byte HBC v98 bundle in 199.187 seconds. It emitted 137,986,771 bytes across 20,233 modules. The output is in [`full/decompiled.js`](full/decompiled.js), SHA-256 `3c9334790f4ce5daca5ba9d5386f7a9f8f7d924e4c240b824facb0e5812757b8`.

This completes the **module-level** source extraction well within the 24-hour objective. It does not establish complete function-ID-to-body recovery: the HBC inventory has 142,021 function IDs, while the combined JavaScript audit counted 138,252 AST function nodes. Those counts are not directly mappable, so the report and manifest do not treat them as equivalent.

The source audit found one marker for each of the 20,233 expected modules, no duplicate or missing module markers, and no literal `{ ... }` placeholder bodies. Acorn with JSX support parsed 20,226 modules (99.9654%). Seven modules remain syntax-invalid: 5249, 7020, 7121, 8800, 10029, 10310, and 10981. Their parser errors are recorded in [`audit/module_coverage_acorn.json`](audit/module_coverage_acorn.json).

## Identity, cache, and runtime

The pinned SymbioticSec v0.2.4 Linux ARM64 release archive SHA-256 is `09d70f25ae159a815c71d6ab29e0779af94b194606a7917c8a74485698298b45`. The `hermes-decomp` binary SHA-256 is `168bba2e91943054baaaeb8c5bfb3addfbbe6ca9f75889432245a9e7f61bd706`; the persistent `hermes-mcp` binary SHA-256 is `63951cb07ad8a3973d404ec67ca5746e0d84dda43c1692b0c75f256551e449c9`. The HBC SHA-256 is `7c441b9aa2b0f8084754c4dcd267bec676f5dcef644ea4e53a4624275541c765`. The on-disk cache is 503,732,515 bytes with SHA-256 `ce1c2d8af3df26bc8a941e0b8a6434c803267d632c8c370908ddf67b2d445e18`.

The cold module inventory took approximately 58 minutes and produced the cache. A later inventory of the same bundle logged a cache hit and completed in 9.528 seconds. Warm module renders for selections of 1, 5, 10, 25, and 100 modules took 9.026–11.433 seconds and each logged a cache hit. The full default decompilation used no `--deep` or `--stable`; it completed with exit code 0, peaked at 2,866,500 KiB process RSS and 4,437,372,928 bytes cgroup memory, and left the cache hash unchanged. v0.2.4 documents the cache-decoder and bounded-closure-rendering changes that motivated this controlled validation [1].

## Function-level benchmark and coverage

One persistent MCP process loaded the bundle in 0.083 seconds and returned 100 distinct `decompile_function` samples in 343.748 seconds at 0.2909 functions per second. Acorn with JSX support parsed all 100 saved samples; none was missing or matched the placeholder pattern. The sample median request time was 0.000608 seconds, while its 95th-percentile request time was 15.140327 seconds, reflecting the mix of small and large functions. The MCP documentation distinguishes the fast function tool from the more expensive full operation and describes the persistent-session workflow [2].

Two workers completed the same 100-function sample at 0.2821 functions per second; four workers reached 0.2842. Neither improved throughput, so an eight-worker test was not warranted. A straight-line projection of the one-worker rate across all 142,021 function IDs is 135.61 hours. That is only a measured-rate extrapolation, not the expected time for module-level source extraction, which has already completed. It also means complete individually ID-attributed recovery is **not** demonstrated within 24 hours by this MCP method.

The complete per-ID inventory is in [`audit/function_recovery_manifest.jsonl`](audit/function_recovery_manifest.jsonl), with totals and limitations in [`audit/function_recovery_manifest_summary.json`](audit/function_recovery_manifest_summary.json). It marks 100 function IDs as individually recovered and syntax-validated from MCP outputs. Another 20,188 IDs are associated only with Metro module-root functions; the module renderer does not isolate those bodies. The remaining 121,733 IDs have no verified individual JavaScript-body attribution. The 2,645 function-source records are metadata, not additional recovered function bodies.

## Selective repair and assembly attempts

A selective `--deep` rerender of the seven parser-failing modules was stopped by the 4.8 GiB soft guard after 3,486.172 seconds. It reached 5,169,127,424 bytes peak cgroup memory, produced no output, and did not change the cache. The v0.2.4 help describes `--deep` as a slower iterative naming pass; selecting modules constrained emitted output but did not keep this run below the memory guard. No second deep attempt was made.

A default-mode rerender of those seven modules completed in 9.231 seconds, logged a cache hit, and peaked at 4,304,007,168 bytes cgroup memory. All seven were byte-identical to the original modules and retained the same syntax errors, so no repaired composite was substituted for the original.

A guarded `--assembly` attempt logged a cache miss, entered full analysis, and crossed the same soft guard after 182.250 seconds at 5,165,871,104 bytes peak cgroup memory. It produced no assembly output. The original HBC, cache, and completed JavaScript remained intact. The cgroup reported no OOM events. No full assembly artifact is claimed.

## Inputs and package

The uploaded APK still has SHA-256 `61b7a5d154e912ca853c7a6d872408e28ca4ba4d243ba8aeb5fa8826af02e853`; it was not modified and is **not included** in the recovery ZIP. Only the Hermes HBC bundle, cache, metadata, verified release artifacts, source output, audits, benchmarks, and logs are packaged. [`SHA256SUMS.txt`](SHA256SUMS.txt) lists the package-content checksums; the ZIP has a separate checksum sidecar.

The complete function inventory, module audit, benchmark evidence, recovery output, and supporting provenance are listed in [`README.md`](README.md). The Metro module dependency graph is in [`audit/module_dependency_graph.json`](audit/module_dependency_graph.json). A function-closure graph was not reconstructed; [`audit/closure_relationship_graph.json`](audit/closure_relationship_graph.json) records that limitation rather than presenting module dependencies as function closures.

## References

[1]: https://github.com/SymbioticSec/hermes-decomp/releases/tag/v0.2.4 "SymbioticSec hermes-decomp v0.2.4 release notes"
[2]: https://github.com/SymbioticSec/hermes-decomp/blob/v0.2.4/docs/MCP.md "SymbioticSec hermes-decomp MCP documentation"
