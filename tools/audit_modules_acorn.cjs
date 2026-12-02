#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const readline = require('node:readline');
const path = require('node:path');
const acorn = require('../tools/js-parser/node_modules/acorn');
const jsx = require('../tools/js-parser/node_modules/acorn-jsx');
const Parser = acorn.Parser.extend(jsx());
const input = process.argv[2] || `${process.env.HOME}/HERMES_COMPLETE_RECOVERY/full/decompiled.js`;
const output = process.argv[3] || `${process.env.HOME}/HERMES_COMPLETE_RECOVERY/audit/module_coverage_acorn.json`;
const inventoryPath = process.argv[4] || `${process.env.HOME}/HERMES_COMPLETE_RECOVERY/benchmarks/cached_modules/all_modules.json`;
const marker = /^\/\/ === Module (\d+): (.*?) ===\s*$/;
const placeholder = /\{\s*\.\.\.\s*\}/g;
const records = [];
let current = null;
let lines = [];
let totalBytes = 0;
let totalAstFunctions = 0;
let totalPlaceholders = 0;
let totalFunctionKeywordTokens = 0;
let totalArrowTokens = 0;
let failures = [];
function countFunctions(ast) {
  let count = 0;
  const stack = [ast];
  while (stack.length) {
    const n = stack.pop();
    if (!n || typeof n !== 'object') continue;
    if (n.type === 'FunctionDeclaration' || n.type === 'FunctionExpression' || n.type === 'ArrowFunctionExpression') count++;
    if (Array.isArray(n)) {
      for (const x of n) if (x && typeof x === 'object') stack.push(x);
      continue;
    }
    for (const [k, v] of Object.entries(n)) {
      if (k === 'loc' || k === 'start' || k === 'end' || k === 'range') continue;
      if (v && typeof v === 'object') stack.push(v);
    }
  }
  return count;
}
function finishModule() {
  if (!current) return;
  const source = lines.join('\n') + '\n';
  const rec = {
    module_id: current.id,
    module_name: current.name || null,
    status: 'INCOMPLETE_OUTPUT',
    syntax_valid_jsx_aware: false,
    source_bytes_utf8: Buffer.byteLength(source, 'utf8'),
    line_count: lines.length,
    exact_placeholder_body_count: (source.match(placeholder) || []).length,
    function_keyword_tokens_approx: (source.match(/\bfunction\b/g) || []).length,
    arrow_tokens_approx: (source.match(/=>/g) || []).length,
    ast_function_nodes: null
  };
  try {
    const ast = Parser.parse(source, { ecmaVersion: 'latest', sourceType: 'module', allowHashBang: true });
    rec.syntax_valid_jsx_aware = true;
    rec.status = 'MODULE_SOURCE_RENDERED_SYNTAX_VALID';
    rec.ast_function_nodes = countFunctions(ast);
  } catch (e) {
    rec.syntax_error = String(e && e.message || e).slice(0, 1000);
    if (failures.length < 100) failures.push({ module_id: current.id, error: rec.syntax_error });
  }
  totalBytes += rec.source_bytes_utf8;
  totalAstFunctions += rec.ast_function_nodes || 0;
  totalPlaceholders += rec.exact_placeholder_body_count;
  totalFunctionKeywordTokens += rec.function_keyword_tokens_approx;
  totalArrowTokens += rec.arrow_tokens_approx;
  records.push(rec);
  current = null;
  lines = [];
  if (records.length % 1000 === 0) process.stderr.write(`parsed ${records.length} modules\n`);
}
(async () => {
  const rl = readline.createInterface({ input: fs.createReadStream(input, { encoding: 'utf8' }), crlfDelay: Infinity });
  for await (const line of rl) {
    const m = line.match(marker);
    if (m) {
      finishModule();
      current = { id: Number(m[1]), name: m[2] };
      lines = [line];
    } else if (current) lines.push(line);
  }
  finishModule();
  const invObj = JSON.parse(fs.readFileSync(inventoryPath, 'utf8'));
  const modules = Array.isArray(invObj) ? invObj : (invObj.modules || []);
  const expected = new Set(modules.map(m => m.module_id).filter(Number.isInteger));
  const ids = records.map(r => r.module_id);
  const actual = new Set(ids);
  const functions = JSON.parse(fs.readFileSync(`${process.env.HOME}/HERMES_ONLY/metadata/functions.json`, 'utf8'));
  const summary = {
    input,
    output,
    generated_utc: new Date().toISOString(),
    parser: { name: 'Acorn with acorn-jsx', acorn_version: require('../tools/js-parser/node_modules/acorn/package.json').version, acorn_jsx_version: require('../tools/js-parser/node_modules/acorn-jsx/package.json').version, ecma_version: 'latest', source_type: 'module' },
    hbc_function_inventory_count: functions.length,
    expected_module_count: expected.size,
    rendered_module_marker_count: records.length,
    unique_rendered_module_ids: actual.size,
    duplicate_module_markers: ids.length - actual.size,
    missing_module_ids: [...expected].filter(id => !actual.has(id)).sort((a,b)=>a-b),
    unexpected_module_ids: [...actual].filter(id => !expected.has(id)).sort((a,b)=>a-b),
    syntax_valid_modules: records.filter(r => r.syntax_valid_jsx_aware).length,
    syntax_invalid_modules: records.filter(r => !r.syntax_valid_jsx_aware).length,
    syntax_valid_percentage: records.length ? 100 * records.filter(r => r.syntax_valid_jsx_aware).length / records.length : 0,
    total_module_source_bytes: totalBytes,
    exact_placeholder_body_count: totalPlaceholders,
    ast_function_node_count: totalAstFunctions,
    function_keyword_tokens_approx: totalFunctionKeywordTokens,
    arrow_tokens_approx: totalArrowTokens,
    parse_failure_examples: failures,
    module_records: records
  };
  fs.mkdirSync(path.dirname(output), { recursive: true });
  const tmp = output + '.tmp';
  const fd = fs.openSync(tmp, 'w');
  fs.writeFileSync(fd, JSON.stringify(summary, null, 2) + '\n');
  fs.fsyncSync(fd);
  fs.closeSync(fd);
  fs.renameSync(tmp, output);
  process.stdout.write(JSON.stringify({
    expected_module_count: summary.expected_module_count,
    rendered_module_marker_count: summary.rendered_module_marker_count,
    unique_rendered_module_ids: summary.unique_rendered_module_ids,
    missing_module_ids: summary.missing_module_ids.length,
    syntax_valid_modules: summary.syntax_valid_modules,
    syntax_invalid_modules: summary.syntax_invalid_modules,
    syntax_valid_percentage: summary.syntax_valid_percentage,
    exact_placeholder_body_count: summary.exact_placeholder_body_count,
    ast_function_node_count: summary.ast_function_node_count,
    hbc_function_inventory_count: summary.hbc_function_inventory_count,
    output
  }, null, 2) + '\n');
})().catch(e => { console.error(e); process.exitCode = 1; });
