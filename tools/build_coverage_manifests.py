#!/usr/bin/env python3
"""Build honest function-ID and module relationship manifests from existing artifacts."""
import json, os, hashlib, datetime, pathlib, sys
ROOT = pathlib.Path('/home/ubuntu/HERMES_COMPLETE_RECOVERY')
HERMES = pathlib.Path('/home/ubuntu/HERMES_ONLY')

def load(p):
    with open(p, encoding='utf-8') as f: return json.load(f)
def atomic_json(p, obj):
    p = pathlib.Path(p); p.parent.mkdir(parents=True, exist_ok=True)
    tmp = p.with_name(p.name + '.tmp')
    tmp.write_text(json.dumps(obj, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    os.replace(tmp, p)
def sha_file(p):
    h=hashlib.sha256()
    with open(p,'rb') as f:
        for b in iter(lambda:f.read(4*1024*1024),b''): h.update(b)
    return h.hexdigest()

functions = load(HERMES/'metadata/functions.json')
source_meta = load(HERMES/'metadata/function-sources.json')
modules_obj = load(ROOT/'benchmarks/cached_modules/all_modules.json')
modules = modules_obj.get('modules', [])
module_audit = load(ROOT/'audit/module_coverage_acorn.json')
module_records = {int(r['module_id']): r for r in module_audit['module_records']}
mcp_audit = load(ROOT/'audit/mcp_sample_syntax.json')
mcp_records = {int(r['function_id']): r for r in mcp_audit['records']}
root_modules_by_function = {}
for m in modules:
    fid = m.get('function_id')
    if isinstance(fid, int): root_modules_by_function.setdefault(fid, []).append(m)
source_meta_by_function = {}
for r in source_meta:
    fid = r.get('function_id')
    if isinstance(fid, int): source_meta_by_function.setdefault(fid, []).append(r)

manifest = ROOT/'audit/function_recovery_manifest.jsonl'
manifest.parent.mkdir(parents=True, exist_ok=True)
tmp = manifest.with_name(manifest.name+'.tmp')
counts = {'total_function_inventory_entries': len(functions), 'individual_mcp_sample_syntax_valid': 0, 'module_root_associated_only': 0, 'not_individually_attributed': 0, 'with_debug_source_metadata': 0, 'multi_module_root_associations': 0}
seen_ids=set()
with open(tmp,'w',encoding='utf-8',newline='\n') as out:
    for f in functions:
        fid=int(f['id']); seen_ids.add(fid)
        roots=root_modules_by_function.get(fid,[])
        sample=mcp_records.get(fid)
        src=source_meta_by_function.get(fid,[])
        if sample and sample.get('exists') and sample.get('syntax_valid'):
            status='INDIVIDUAL_MCP_SAMPLE_SYNTAX_VALID'
            counts['individual_mcp_sample_syntax_valid']+=1
        elif roots:
            status='MODULE_ROOT_ASSOCIATED_BODY_NOT_ISOLATED'
            counts['module_root_associated_only']+=1
        else:
            status='NOT_INDIVIDUALLY_ATTRIBUTED_TO_RENDERED_SOURCE'
            counts['not_individually_attributed']+=1
        if src: counts['with_debug_source_metadata']+=1
        if len(roots)>1: counts['multi_module_root_associations']+=1
        root_ids=sorted({int(m['module_id']) for m in roots})
        root_status=[]
        for m in roots:
            mid=int(m['module_id']); audit=module_records.get(mid)
            root_status.append({'module_id':mid,'module_name':m.get('name'),'module_syntax_status':('SYNTAX_VALID' if audit and audit.get('syntax_valid_jsx_aware') else 'SYNTAX_INVALID' if audit else 'MODULE_AUDIT_MISSING')})
        row=dict(f)
        row.update({
            'function_id':fid,
            'module_root_module_ids':root_ids,
            'module_root_status':root_status,
            'debug_source_metadata':src,
            'recovery_status':status,
            'individually_mapped_source_path':sample.get('output_path') if status=='INDIVIDUAL_MCP_SAMPLE_SYNTAX_VALID' else None,
            'individual_source_sha256':sample.get('sha256') if status=='INDIVIDUAL_MCP_SAMPLE_SYNTAX_VALID' else None,
            'individual_source_syntax_valid':True if status=='INDIVIDUAL_MCP_SAMPLE_SYNTAX_VALID' else None,
            'individual_source_placeholder_count':sample.get('exact_placeholder_body_count') if status=='INDIVIDUAL_MCP_SAMPLE_SYNTAX_VALID' else None,
            'module_level_source_artifact':'full/decompiled.js' if roots else None,
            'mapping_note':('Direct MCP function output was saved and syntax-validated; this is a measured benchmark sample, not full-inventory coverage.' if status=='INDIVIDUAL_MCP_SAMPLE_SYNTAX_VALID' else 'HBC metadata associates this ID with a Metro module entry, but the combined module output does not isolate this function body.' if roots else 'No verified function-ID-to-JavaScript-body attribution was produced for this entry.')
        })
        out.write(json.dumps(row,ensure_ascii=False,separators=(',',':'))+'\n')
os.replace(tmp,manifest)

# Build a Metro module dependency graph from the decompiler's cached module inventory.
module_ids={int(m['module_id']) for m in modules if isinstance(m.get('module_id'),int)}
edges=[]; unresolved=[]; seen_edges=set()
for m in modules:
    src=int(m['module_id'])
    for dep in m.get('dependencies') or []:
        if not isinstance(dep,int):
            unresolved.append({'module_id':src,'dependency_value':dep}); continue
        key=(src,dep)
        if key in seen_edges: continue
        seen_edges.add(key)
        if dep in module_ids: edges.append({'source_module_id':src,'target_module_id':dep})
        else: unresolved.append({'module_id':src,'dependency_module_id':dep})
module_graph={'generated_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'kind':'Metro module dependency graph, not a function-closure graph','module_count':len(module_ids),'dependency_edge_count':len(edges),'unresolved_dependency_reference_count':len(unresolved),'nodes':[{'module_id':int(m['module_id']),'module_name':m.get('name'),'root_function_id':m.get('function_id'),'export_count':len(m.get('exports') or {})} for m in modules if isinstance(m.get('module_id'),int)],'edges':edges,'unresolved_references':unresolved}
atomic_json(ROOT/'audit/module_dependency_graph.json',module_graph)

mcp_bench=load(ROOT/'benchmarks/mcp/benchmark.json')
phases=[]
for p in mcp_bench.get('phases',[]):
    recs=[x.get('elapsed_seconds') for x in p.get('records',[]) if isinstance(x.get('elapsed_seconds'),(int,float))]
    sorted_r=sorted(recs)
    phases.append({'workers':p.get('workers'),'completed':p.get('completed'),'total':p.get('total'),'elapsed_seconds':p.get('elapsed_seconds'),'functions_per_second':p.get('functions_per_second'),'peak_rss_kib':p.get('peak_rss_kib'),'peak_cgroup_bytes':p.get('peak_cgroup_bytes'),'record_median_seconds':sorted_r[len(sorted_r)//2] if sorted_r else None,'record_p95_seconds':sorted_r[max(0,int(.95*(len(sorted_r)-1)))] if sorted_r else None})
unique_roots=set(root_modules_by_function)
unique_samples=set(mcp_records)
summary={
 'generated_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),
 'source_inventory':str(HERMES/'metadata/functions.json'),
 'function_inventory_count':len(functions),
 'function_inventory_unique_id_count':len(seen_ids),
 'function_source_metadata_record_count':len(source_meta),
 'function_source_metadata_unique_function_count':len(source_meta_by_function),
 'module_count':len(module_ids),
 'module_root_function_id_unique_count':len(unique_roots),
 'module_root_function_ids_individually_sampled':len(unique_roots & unique_samples),
 'module_root_function_ids_associated_but_body_not_isolated':len(unique_roots - unique_samples),
 'mcp_sample_unique_function_ids':len(unique_samples),
 'mcp_sample_syntax_valid_function_ids':sum(1 for r in mcp_records.values() if r.get('exists') and r.get('syntax_valid')),
 'mcp_sample_nonempty_function_ids':sum(1 for r in mcp_records.values() if r.get('exists') and r.get('actual_bytes',0)>0),
 'manifest_status_counts':counts,
 'module_audit':{k:module_audit.get(k) for k in ['expected_module_count','rendered_module_marker_count','unique_rendered_module_ids','duplicate_module_markers','missing_module_ids','syntax_valid_modules','syntax_invalid_modules','syntax_valid_percentage','exact_placeholder_body_count','ast_function_node_count','hbc_function_inventory_count']},
 'function_id_mapping_limit':'AST function-node count from the combined module source is not an ID-to-body mapping. The manifest therefore claims direct per-ID source recovery only for syntax-validated persistent-MCP benchmark outputs; module-root links remain module-level associations.',
 'mcp_benchmark_phases':phases,
 'individual_function_manifest':'audit/function_recovery_manifest.jsonl',
 'module_dependency_graph':'audit/module_dependency_graph.json',
 'closure_graph_status':'NOT_RECONSTRUCTED',
 'closure_graph_reason':'No complete verified function-closure edge inventory was generated. Metro module dependencies are reported separately and are not treated as closure relationships.'
}
atomic_json(ROOT/'audit/function_recovery_manifest_summary.json',summary)
closure={'generated_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'status':'NOT_RECONSTRUCTED','node_count':None,'edge_count':None,'nodes':None,'edges':None,'reason':'The available function inventory and module-level renderer output do not establish a complete function-closure graph. No edges are inferred from module dependencies. See audit/module_dependency_graph.json for the distinct Metro module graph.'}
atomic_json(ROOT/'audit/closure_relationship_graph.json',closure)
print(json.dumps({'manifest':str(manifest),'manifest_bytes':manifest.stat().st_size,'summary':summary,'module_dependency_graph':{'nodes':module_graph['module_count'],'edges':len(edges),'unresolved':len(unresolved)}},ensure_ascii=False,indent=2))
