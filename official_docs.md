# Official v0.2.4 optimization references

The official v0.2.4 release notes say that whole-bundle snapshots were previously refused by the MsgPack decoder, causing `--modules` and `--json` inspection commands to silently rebuild the analysis; v0.2.4 lifts that depth limit and logs cache hits/refusals. The release notes also describe bounded rendering to prevent recursively expanding repeated/cyclic closures and indicate end-to-end parse behavior for HBC 98.

The official MCP documentation states that `hermes-mcp` exposes a fast `decompile_function` tool as well as `decompile_function_full`, `decompile_all`, and `decompile_module`. It requires `load_file` first, supports stdio transport, and warns that each HTTP connection has an isolated session.

Sources:
- [1] https://github.com/SymbioticSec/hermes-decomp/releases/tag/v0.2.4
- [2] https://github.com/SymbioticSec/hermes-decomp/blob/v0.2.4/docs/MCP.md
