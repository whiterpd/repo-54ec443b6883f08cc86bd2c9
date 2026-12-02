#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const acorn = require('./js-parser/node_modules/acorn');
const jsx = require('./js-parser/node_modules/acorn-jsx');
const Parser = acorn.Parser.extend(jsx());
const root = path.join(process.env.HOME, 'HERMES_COMPLETE_RECOVERY');
const input = path.join(root, 'benchmarks/mcp/benchmark.json');
const output = path.join(root, 'audit/mcp_sample_syntax.json');
const benchmark = JSON.parse(fs.readFileSync(input, 'utf8'));
const phase = benchmark.phases.find(x => x.workers === 1);
if (!phase) throw new Error('No one-worker serial benchmark phase');
const records = [];
for (const row of phase.records) {
  const file = row.output_path;
  const rec = {function_id: row.function_id, benchmark_status: row.status, output_path: path.relative(root, file), expected_bytes: row.output_bytes, benchmark_placeholder_flag: row.contains_placeholder_pattern};
  try {
    const source = fs.readFileSync(file, 'utf8');
    rec.exists = true;
    rec.actual_bytes = Buffer.byteLength(source, 'utf8');
    rec.sha256 = crypto.createHash('sha256').update(source, 'utf8').digest('hex');
    rec.exact_placeholder_body_count = (source.match(/\{\s*\.\.\.\s*\}/g) || []).length;
    rec.byte_count_matches_benchmark = rec.actual_bytes === row.output_bytes;
    let parsed = false, lastError = null;
    for (const [mode, text, sourceType] of [['standalone_module', source, 'module'], ['standalone_script', source, 'script'], ['function_body_fragment', `function __recovery_wrapper__(){\n${source}\n}`, 'script']]) {
      try { Parser.parse(text, {ecmaVersion:'latest', sourceType, allowHashBang:true}); rec.syntax_valid = true; rec.parse_mode = mode; parsed = true; break; }
      catch (e) { lastError = String(e && e.message || e).slice(0,1000); }
    }
    if (!parsed) { rec.syntax_valid = false; rec.syntax_error = lastError; }
  } catch (e) {
    rec.exists = false; rec.syntax_valid = false; rec.syntax_error = String(e && e.message || e).slice(0,1000);
  }
  records.push(rec);
}
const unique = new Set(records.map(x => x.function_id));
const summary = {generated_utc:new Date().toISOString(), input, parser:{name:'Acorn with acorn-jsx',acorn_version:require('./js-parser/node_modules/acorn/package.json').version,acorn_jsx_version:require('./js-parser/node_modules/acorn-jsx/package.json').version,ecma_version:'latest'},method:'one-worker persistent hermes-mcp decompile_function benchmark outputs',total_records:records.length,unique_function_ids:unique.size,nonempty_existing_outputs:records.filter(x=>x.exists&&x.actual_bytes>0).length,syntax_valid:records.filter(x=>x.syntax_valid).length,syntax_invalid:records.filter(x=>x.exists&&!x.syntax_valid).length,missing_outputs:records.filter(x=>!x.exists).length,placeholder_body_count:records.reduce((a,x)=>a+(x.exact_placeholder_body_count||0),0),records};
fs.mkdirSync(path.dirname(output),{recursive:true});
const tmp=output+'.tmp'; fs.writeFileSync(tmp,JSON.stringify(summary,null,2)+'\n'); fs.renameSync(tmp,output);
console.log(JSON.stringify({output,total_records:summary.total_records,unique_function_ids:summary.unique_function_ids,nonempty_existing_outputs:summary.nonempty_existing_outputs,syntax_valid:summary.syntax_valid,syntax_invalid:summary.syntax_invalid,missing_outputs:summary.missing_outputs,placeholder_body_count:summary.placeholder_body_count,by_parse_mode:Object.fromEntries([...new Set(records.map(x=>x.parse_mode).filter(Boolean))].map(m=>[m,records.filter(x=>x.parse_mode===m).length]))},null,2));
