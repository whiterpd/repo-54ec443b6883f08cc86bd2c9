#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const readline = require('node:readline');
const vm = require('node:vm');
const input = process.argv[2] || `${process.env.HOME}/HERMES_COMPLETE_RECOVERY/full/decompiled.js`;
const output = process.argv[3] || `${process.env.HOME}/HERMES_COMPLETE_RECOVERY/audit/module_coverage.json`;
const marker = /^\/\/ === Module (\d+): (.*?) ===\s*$/;
const placeholder = /\{\s*\.\.\.\s*\}/g;
const records = [];
let current = null;
let lines = [];
let totalBytes = 0;
let totalFunctionKeywords = 0;
let totalArrowTokens = 0;
let totalPlaceholderMatches = 0;
let parseFailures = [];
function finishModule() {
  if (!current) return;
  const source = lines.join('\n') + '\n';
  const result = {
    module_id: current.id,
    module_name: current.name || null,
    status: 'INCOMPLETE_OUTPUT',
    syntax_valid: false,
    source_bytes_utf8: Buffer.byteLength(source, 'utf8'),
    line_count: lines.length,
    function_keyword_tokens_approx: (source.match(/\bfunction\b/g) || []).length,
    arrow_tokens_approx: (source.match(/=>/g) || []).length,
    exact_placeholder_body_count: (source.match(placeholder) || []).length
  };
  try {
    new vm.SourceTextModule(source, { identifier: `module_${current.id}.mjs` });
    result.syntax_valid = true;
    result.status = 'MODULE_SOURCE_RENDERED_SYNTAX_VALID';
  } catch (e) {
    result.syntax_error = String(e && e.message || e).slice(0, 1000);
    if (parseFailures.length < 100) parseFailures.push({ module_id: current.id, error: result.syntax_error });
  }
  totalBytes += result.source_bytes_utf8;
  totalFunctionKeywords += result.function_keyword_tokens_approx;
  totalArrowTokens += result.arrow_tokens_approx;
  totalPlaceholderMatches += result.exact_placeholder_body_count;
  records.push(result);
  current = null;
  lines = [];
  if (records.length % 1000 === 0) {
    process.stderr.write(`validated ${records.length} modules\n`);
  }
}
(async () => {
  const rl = readline.createInterface({ input: fs.createReadStream(input, { encoding: 'utf8' }), crlfDelay: Infinity });
  for await (const line of rl) {
    const m = line.match(marker);
    if (m) {
      finishModule();
      current = { id: Number(m[1]), name: m[2] };
      lines = [line];
    } else if (current) {
      lines.push(line);
    }
  }
  finishModule();
  const ids = records.map(r => r.module_id);
  const unique = new Set(ids);
  const summary = {
    input,
    output,
    created_utc: new Date().toISOString(),
    rendered_module_markers: records.length,
    unique_module_ids: unique.size,
    duplicate_markers: ids.length - unique.size,
    syntax_valid_modules: records.filter(r => r.syntax_valid).length,
    syntax_invalid_modules: records.filter(r => !r.syntax_valid).length,
    syntax_valid_percentage: records.length ? 100 * records.filter(r => r.syntax_valid).length / records.length : 0,
    total_module_source_bytes: totalBytes,
    exact_placeholder_body_count: totalPlaceholderMatches,
    function_keyword_tokens_approx: totalFunctionKeywords,
    arrow_tokens_approx: totalArrowTokens,
    module_records: records,
    parse_failure_examples: parseFailures
  };
  const tmp = output + '.tmp';
  fs.mkdirSync(require('node:path').dirname(output), { recursive: true });
  const fd = fs.openSync(tmp, 'w');
  fs.writeFileSync(fd, JSON.stringify(summary, null, 2) + '\n');
  fs.fsyncSync(fd);
  fs.closeSync(fd);
  fs.renameSync(tmp, output);
  process.stdout.write(JSON.stringify({
    rendered_module_markers: summary.rendered_module_markers,
    unique_module_ids: summary.unique_module_ids,
    syntax_valid_modules: summary.syntax_valid_modules,
    syntax_invalid_modules: summary.syntax_invalid_modules,
    syntax_valid_percentage: summary.syntax_valid_percentage,
    exact_placeholder_body_count: summary.exact_placeholder_body_count,
    total_module_source_bytes: summary.total_module_source_bytes,
    function_keyword_tokens_approx: summary.function_keyword_tokens_approx,
    arrow_tokens_approx: summary.arrow_tokens_approx,
    output
  }, null, 2) + '\n');
})().catch(e => { console.error(e); process.exitCode = 1; });
