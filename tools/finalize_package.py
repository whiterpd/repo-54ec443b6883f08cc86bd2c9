#!/usr/bin/env python3
"""Finalize and verify the Hermes-only recovery package without overwriting prior outputs."""
from pathlib import Path
import hashlib,json,datetime,os,subprocess,sys
ROOT=Path('/home/ubuntu/HERMES_COMPLETE_RECOVERY')
APK=Path('/home/ubuntu/upload/Discord(1).apk')
HBC=Path('/home/ubuntu/HERMES_ONLY/input/discord-index.android.bundle.hbc')
CACHE=Path(str(HBC)+'.hdcache')
BINARY=Path('/home/ubuntu/tools/hermes-decomp-v0.2.4/extracted/hermes-decomp')
RELEASE=Path('/home/ubuntu/tools/hermes-decomp-v0.2.4/hermes-decomp-v0.2.4-linux-arm64.tar.gz')
EXPECTED={'apk':'61b7a5d154e912ca853c7a6d872408e28ca4ba4d243ba8aeb5fa8826af02e853','hbc':'7c441b9aa2b0f8084754c4dcd267bec676f5dcef644ea4e53a4624275541c765','cache':'ce1c2d8af3df26bc8a941e0b8a6434c803267d632c8c370908ddf67b2d445e18','binary':'168bba2e91943054baaaeb8c5bfb3addfbbe6ca9f75889432245a9e7f61bd706','release_archive':'09d70f25ae159a815c71d6ab29e0779af94b194606a7917c8a74485698298b45','full_output':'3c9334790f4ce5daca5ba9d5386f7a9f8f7d924e4c240b824facb0e5812757b8'}
ARCHIVE=ROOT/'HERMES_ONLY_VALIDATED.zip'
SIDECAR=ROOT/'HERMES_ONLY_VALIDATED.zip.sha256'
SUMS=ROOT/'SHA256SUMS.txt'

def sha(p):
    h=hashlib.sha256()
    with open(p,'rb') as f:
        for b in iter(lambda:f.read(4*1024*1024),b''):h.update(b)
    return h.hexdigest()
def atomic_json(p,obj):
    tmp=p.with_name(p.name+'.tmp')
    tmp.write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    os.replace(tmp,p)
def require(cond,msg):
    if not cond: raise SystemExit('VALIDATION FAILED: '+msg)

require(ROOT.is_dir(),'recovery directory is missing')
for path in [ROOT/'FINAL_REPORT.md',ROOT/'README.md',ROOT/'full/decompiled.js',ROOT/'audit/module_coverage_acorn.json',ROOT/'audit/function_recovery_manifest.jsonl',ROOT/'audit/function_recovery_manifest_summary.json',ROOT/'audit/mcp_sample_syntax.json',ROOT/'audit/repair7_default_comparison.json',ROOT/'logs/repair7_deep.json',ROOT/'logs/repair7_default.json',ROOT/'logs/full_assembly_run.json']:
    require(path.is_file(),f'missing required artifact: {path}')
for p,k in [(APK,'apk'),(HBC,'hbc'),(CACHE,'cache'),(BINARY,'binary'),(RELEASE,'release_archive'),(ROOT/'full/decompiled.js','full_output')]:
    require(sha(p)==EXPECTED[k],f'{k} SHA-256 changed')

full=json.loads((ROOT/'logs/full_decompile_run.json').read_text())
syntax=json.loads((ROOT/'audit/module_coverage_acorn.json').read_text())
manifest=json.loads((ROOT/'audit/function_recovery_manifest_summary.json').read_text())
mcp=json.loads((ROOT/'audit/mcp_sample_syntax.json').read_text())
repair=json.loads((ROOT/'logs/repair7_deep.json').read_text())
repair_default=json.loads((ROOT/'logs/repair7_default.json').read_text())
repair_cmp=json.loads((ROOT/'audit/repair7_default_comparison.json').read_text())
assembly=json.loads((ROOT/'logs/full_assembly_run.json').read_text())
require(syntax['expected_module_count']==20233 and syntax['rendered_module_marker_count']==20233 and syntax['unique_rendered_module_ids']==20233,'module marker coverage mismatch')
require(syntax['syntax_valid_modules']==20226 and syntax['syntax_invalid_modules']==7 and syntax['exact_placeholder_body_count']==0,'syntax coverage differs from audited result')
require(mcp['total_records']==100 and mcp['syntax_valid']==100 and mcp['missing_outputs']==0,'MCP sample validation failed')
require(manifest['function_inventory_count']==142021 and manifest['function_inventory_unique_id_count']==142021,'function inventory count mismatch')
require(repair.get('guard_triggered') is True and repair['output_bytes']==0,'deep repair state unexpected')
require(repair_default['exit_code']==0 and repair_default['output_bytes']>0 and repair_cmp['byte_identical_modules']==7 and repair_cmp['syntax_valid_after_rerender']==0,'targeted default comparison mismatch')
require(assembly.get('guard_triggered') is True and assembly['output_bytes']==0,'assembly attempt state unexpected')
require(repair['cache_sha256_after']==EXPECTED['cache'] and repair_default['cache_sha256_after']==EXPECTED['cache'] and assembly['cache_sha256_after']==EXPECTED['cache'],'cache changed during targeted attempts')

# Capture final state before checksum and archive generation.
final_status={
 'generated_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),
 'status':'module-level full-bundle decompilation and audit complete; function-ID attribution remains partial',
 'hbc_version':'98','hbc_size_bytes':HBC.stat().st_size,'hbc_sha256':EXPECTED['hbc'],'cache_size_bytes':CACHE.stat().st_size,'cache_sha256':EXPECTED['cache'],'apk_sha256_unchanged':EXPECTED['apk'],'apk_included_in_package':False,
 'decompiler_binary_sha256':EXPECTED['binary'],'official_release_archive_sha256':EXPECTED['release_archive'],
 'full_render':{'exit_code':full['exit_code'],'elapsed_seconds':full['elapsed_seconds'],'source_bytes':full['output_size_bytes'],'source_sha256':full['output_sha256'],'peak_process_rss_kib':full['peak_process_rss_kib'],'peak_cgroup_current_bytes':full['peak_cgroup_current_bytes']},
 'module_validation':{k:syntax.get(k) for k in ['expected_module_count','rendered_module_marker_count','unique_rendered_module_ids','duplicate_module_markers','missing_module_ids','syntax_valid_modules','syntax_invalid_modules','syntax_valid_percentage','exact_placeholder_body_count','ast_function_node_count','hbc_function_inventory_count']},
 'function_validation':{'inventory_entries':manifest['function_inventory_count'],'individually_mcp_sample_syntax_valid':manifest['mcp_sample_syntax_valid_function_ids'],'module_root_associated_body_not_isolated':manifest['manifest_status_counts']['module_root_associated_only'],'not_individually_attributed':manifest['manifest_status_counts']['not_individually_attributed']},
 'deep_repair':{'guard_triggered':repair.get('guard_triggered',False),'elapsed_seconds':repair['elapsed_seconds'],'exit_code':repair['exit_code'],'output_bytes':repair['output_bytes'],'peak_cgroup_current_bytes':repair['peak_cgroup_current_bytes'],'cache_sha256_after':repair['cache_sha256_after']},
 'targeted_default_rerender':{'exit_code':repair_default['exit_code'],'elapsed_seconds':repair_default['elapsed_seconds'],'modules_byte_identical':repair_cmp['byte_identical_modules'],'syntax_valid_after_rerender':repair_cmp['syntax_valid_after_rerender'],'cache_sha256_after':repair_default['cache_sha256_after']},
 'full_assembly_attempt':{'guard_triggered':assembly.get('guard_triggered',False),'elapsed_seconds':assembly['elapsed_seconds'],'exit_code':assembly['exit_code'],'output_bytes':assembly['output_bytes'],'peak_cgroup_current_bytes':assembly['peak_cgroup_current_bytes'],'cache_sha256_after':assembly['cache_sha256_after']},
 'closure_relationship_graph':'not reconstructed; see audit/closure_relationship_graph.json',
 'module_dependency_graph':'audit/module_dependency_graph.json',
 'package_archive':ARCHIVE.name,
 'package_scope':'recovery source, audits, benchmarks, logs, HBC/cache, metadata, and pinned tool artifacts; excludes original APK'
}
checkpoint=ROOT/'checkpoints/final_status.json'
if checkpoint.exists(): raise SystemExit('refusing to overwrite final checkpoint')
atomic_json(checkpoint,final_status)
package_manifest=ROOT/'PACKAGE_MANIFEST.json'
if package_manifest.exists(): raise SystemExit('refusing to overwrite package manifest')
atomic_json(package_manifest,{'generated_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'archive_name':ARCHIVE.name,'apk_included':False,'excluded_apk_sha256':EXPECTED['apk'],'included_input_files':['provenance/input/discord-index.android.bundle.hbc','provenance/input/discord-index.android.bundle.hbc.hdcache'],'primary_source':'full/decompiled.js','module_coverage_audit':'audit/module_coverage_acorn.json','function_manifest':'audit/function_recovery_manifest.jsonl','file_count_excludes':['SHA256SUMS.txt','HERMES_ONLY_VALIDATED.zip','HERMES_ONLY_VALIDATED.zip.sha256'],'validation':'SHA-256 verified for source HBC/cache/decompiler/release archive/full source; module and function audit counts reconciled'})

require(not ARCHIVE.exists() and not SIDECAR.exists() and not SUMS.exists(),'final package artifact already exists; refusing overwrite')
files=sorted(p for p in ROOT.rglob('*') if p.is_file() and p not in {ARCHIVE,SIDECAR,SUMS} and not p.name.endswith('.tmp'))
lines=[]
for p in files: lines.append(f'{sha(p)}  {p.relative_to(ROOT).as_posix()}')
SUMS.write_text('\n'.join(lines)+'\n',encoding='utf-8')
# Create ZIP from the package directory, excluding the archive itself and its checksum sidecar.
subprocess.run(['zip','-q','-r','-1',str(ARCHIVE),'.','-x','./HERMES_ONLY_VALIDATED.zip','HERMES_ONLY_VALIDATED.zip','./HERMES_ONLY_VALIDATED.zip.sha256','HERMES_ONLY_VALIDATED.zip.sha256'],cwd=ROOT,check=True)
# Validate compression integrity and package scope.
subprocess.run(['unzip','-tq',str(ARCHIVE)],check=True)
listing=subprocess.run(['unzip','-Z1',str(ARCHIVE)],check=True,capture_output=True,text=True).stdout.splitlines()
require(not any(n.lower().endswith('.apk') for n in listing),'APK found inside archive')
require(any(n.endswith('full/decompiled.js') for n in listing),'full source missing from archive')
require(any(n.endswith('audit/function_recovery_manifest.jsonl') for n in listing),'function manifest missing from archive')
require(not any(n.endswith('HERMES_ONLY_VALIDATED.zip') for n in listing),'archive recursively contains itself')
with open(SIDECAR,'w',encoding='utf-8') as f: f.write(f'{sha(ARCHIVE)}  {ARCHIVE.name}\n')
# Validate all file checksums, the external ZIP checksum, and exact package member count.
subprocess.run(['sha256sum','-c','SHA256SUMS.txt'],cwd=ROOT,check=True,stdout=subprocess.DEVNULL)
sidecar_line=SIDECAR.read_text().split()[0]
require(sidecar_line==sha(ARCHIVE),'ZIP checksum sidecar mismatch')
# Record package checks outside the package and keep the main archive internally consistent.
result={'status':'verified','package_root':str(ROOT),'archive':str(ARCHIVE),'archive_size_bytes':ARCHIVE.stat().st_size,'archive_sha256':sha(ARCHIVE),'archive_member_count':len(listing),'archive_contains_apk':False,'checksum_manifest_entries':len(lines),'checksums_verified':True,'official_archive_sha256':EXPECTED['release_archive'],'apk_sha256_unchanged_but_excluded':EXPECTED['apk'],'source_sha256':EXPECTED['full_output'],'module_count':syntax['expected_module_count'],'syntax_valid_modules':syntax['syntax_valid_modules'],'syntax_invalid_modules':syntax['syntax_invalid_modules'],'function_inventory_count':manifest['function_inventory_count'],'individually_validated_function_sample_count':manifest['mcp_sample_syntax_valid_function_ids'],'cache_sha256':EXPECTED['cache']}
verification=ROOT/'PACKAGE_VERIFICATION.json'
# This file is written after packaging so it is a delivery-side record not embedded in ZIP; its hash is independent of the archive.
verification.write_text(json.dumps(result,indent=2)+'\n',encoding='utf-8')
print(json.dumps(result,indent=2))
