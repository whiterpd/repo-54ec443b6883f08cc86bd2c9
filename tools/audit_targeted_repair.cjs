#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const readline = require('node:readline');
const crypto = require('node:crypto');
const path = require('node:path');
const acorn = require('./js-parser/node_modules/acorn');
const jsx = require('./js-parser/node_modules/acorn-jsx');
const Parser = acorn.Parser.extend(jsx());
const ids = new Set([5249, 7020, 7121, 8800, 10029, 10310, 10981]);
const fullPath = process.argv[2] || path.join(process.env.HOME, 'HERMES_COMPLETE_RECOVERY/full/decompiled.js');
const targetedPath = process.argv[3] || path.join(process.env.HOME, 'HERMES_COMPLETE_RECOVERY/chunks/repair7_default.js');
const outputPath = process.argv[4] || path.join(process.env.HOME, 'HERMES_COMPLETE_RECOVERY/audit/repair7_default_comparison.json');
const marker = /^\/\/ === Module (\d+): (.*?) ===\s*$/;
function sha(text) { return crypto.createHash('sha256').update(text, 'utf8').digest('hex'); }
async function scan(file) {
  const rl = readline.createInterface({input: fs.createReadStream(file, {encoding:'utf8'}), crlfDelay: Infinity});
  const found = new Map();
  let markerCount = 0, currentId = null, currentName = null, lines = [];
  function finish() {
    if (currentId === null) return;
    if (ids.has(currentId)) {
      const source = lines.join('\n') + '\n';
      let syntaxError = null, astFunctions = null;
      try {
        const ast = Parser.parse(source, {ecmaVersion:'latest', sourceType:'module', allowHashBang:true});
        let count = 0, stack = [ast];
        while (stack.length) {
          const n = stack.pop();
          if (!n || typeof n !== 'object') continue;
          if (n.type === 'FunctionDeclaration' || n.type === 'FunctionExpression' || n.type === 'ArrowFunctionExpression') count++;
          if (Array.isArray(n)) { for (const x of n) if (x && typeof x === 'object') stack.push(x); continue; }
          for (const [k,v] of Object.entries(n)) if (!['loc','start','end','range'].includes(k) && v && typeof v === 'object') stack.push(v);
        }
        astFunctions = count;
      } catch (e) { syntaxError = String(e && e.message || e).slice(0,1000); }
      const rows = found.get(currentId) || [];
      rows.push({module_id:currentId,module_name:currentName,source,sha256:sha(source),source_bytes_utf8:Buffer.byteLength(source),syntax_valid_jsx_aware:syntaxError===null,syntax_error:syntaxError,ast_function_nodes:astFunctions,exact_placeholder_body_count:(source.match(/\{\s*\.\.\.\s*\}/g)||[]).length});
      found.set(currentId,rows);
    }
    currentId = null; currentName = null; lines = [];
  }
  for await (const line of rl) {
    const m = line.match(marker);
    if (m) { finish(); markerCount++; currentId=Number(m[1]); currentName=m[2]; lines=[line]; }
    else if (currentId !== null) lines.push(line);
  }
  finish();
  return {file,marker_count:markerCount,modules:found};
}
(async()=>{
  const [base, rerender] = await Promise.all([scan(fullPath),scan(targetedPath)]);
  const comparisons=[];
  for (const id of [...ids].sort((a,b)=>a-b)) {
    const a=base.modules.get(id)||[], b=rerender.modules.get(id)||[];
    const x=a[0], y=b[0];
    comparisons.push({module_id:id,baseline_marker_count:a.length,rerender_marker_count:b.length,baseline_syntax_valid:x?.syntax_valid_jsx_aware??null,baseline_syntax_error:x?.syntax_error??null,rerender_syntax_valid:y?.syntax_valid_jsx_aware??null,rerender_syntax_error:y?.syntax_error??null,byte_identical:x&&y?x.sha256===y.sha256:null,baseline_sha256:x?.sha256??null,rerender_sha256:y?.sha256??null,baseline_source_bytes:x?.source_bytes_utf8??null,rerender_source_bytes:y?.source_bytes_utf8??null,baseline_ast_function_nodes:x?.ast_function_nodes??null,rerender_ast_function_nodes:y?.ast_function_nodes??null,rerender_placeholder_count:y?.exact_placeholder_body_count??null});
  }
  const result={generated_utc:new Date().toISOString(),parser:{name:'Acorn with acorn-jsx',acorn_version:require('./js-parser/node_modules/acorn/package.json').version,acorn_jsx_version:require('./js-parser/node_modules/acorn-jsx/package.json').version},target_module_ids:[...ids].sort((a,b)=>a-b),baseline:{file:fullPath,module_marker_count:base.markerCount},targeted_rerender:{file:targetedPath,module_marker_count:rerender.markerCount},selected_modules_found_in_baseline:comparisons.filter(x=>x.baseline_marker_count>0).length,selected_modules_found_in_rerender:comparisons.filter(x=>x.rerender_marker_count>0).length,syntax_valid_after_rerender:comparisons.filter(x=>x.rerender_syntax_valid===true).length,byte_identical_modules:comparisons.filter(x=>x.byte_identical===true).length,module_comparisons:comparisons};
  fs.mkdirSync(path.dirname(outputPath),{recursive:true});
  const tmp=outputPath+'.tmp';fs.writeFileSync(tmp,JSON.stringify(result,null,2)+'\n');fs.renameSync(tmp,outputPath);
  console.log(JSON.stringify({output:outputPath,selected_modules_found_in_baseline:result.selected_modules_found_in_baseline,selected_modules_found_in_rerender:result.selected_modules_found_in_rerender,syntax_valid_after_rerender:result.syntax_valid_after_rerender,byte_identical_modules:result.byte_identical_modules,module_comparisons:comparisons},null,2));
})().catch(e=>{console.error(e);process.exitCode=1;});
