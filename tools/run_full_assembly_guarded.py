#!/usr/bin/env python3
import subprocess,time,json,datetime,hashlib,signal,pathlib
root=pathlib.Path('/home/ubuntu/HERMES_COMPLETE_RECOVERY')
binpath=pathlib.Path('/home/ubuntu/tools/hermes-decomp-v0.2.4/extracted/hermes-decomp')
hbc=pathlib.Path('/home/ubuntu/HERMES_ONLY/input/discord-index.android.bundle.hbc')
cache=pathlib.Path(str(hbc)+'.hdcache')
out=root/'assembly/decompiled_with_offsets.js'
err=root/'logs/full_assembly.stderr.log'
recpath=root/'logs/full_assembly_run.json'
if any(p.exists() for p in (out,err,recpath)):
    raise SystemExit('refusing to overwrite an assembly artifact')
other=subprocess.run(['ps','-C','hermes-decomp','-o','pid='],capture_output=True,text=True)
if other.stdout.strip():
    raise SystemExit('another Hermes decompiler process is running; refusing to compete')
out.parent.mkdir(parents=True,exist_ok=True);err.parent.mkdir(parents=True,exist_ok=True)
def sha(p):
    h=hashlib.sha256()
    with p.open('rb') as f:
        for b in iter(lambda:f.read(4*1024*1024),b''):h.update(b)
    return h.hexdigest()
cmd=[str(binpath),'decompile',str(hbc),'--assembly','-o',str(out),'--log','info']
rec={'started_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'command':cmd,'input_sha256':sha(hbc),'binary_sha256':sha(binpath),'cache_sha256_before':sha(cache),'cache_size_before':cache.stat().st_size,'cgroup_soft_guard_bytes':int(4.8*1024**3)}
start=time.monotonic();peak_rss=0;peak_cg=0;samples=[];guard=4.8*1024**3
with out.open('wb') as fo,err.open('wb') as fe:
    p=subprocess.Popen(cmd,stdout=fo,stderr=fe)
    while p.poll() is None:
        rss=None
        try:
            for line in open(f'/proc/{p.pid}/status'):
                if line.startswith('VmRSS:'):rss=int(line.split()[1]);peak_rss=max(peak_rss,rss)
        except OSError:pass
        try:cg=int(pathlib.Path('/sys/fs/cgroup/system.slice/memory.current').read_text());peak_cg=max(peak_cg,cg)
        except Exception:cg=None
        elapsed=time.monotonic()-start
        if len(samples)<10000 and (not samples or elapsed-samples[-1]['elapsed_seconds']>=30):
            samples.append({'elapsed_seconds':round(elapsed,2),'rss_kib':rss,'cgroup_current_bytes':cg,'output_bytes':out.stat().st_size})
        if cg and cg>guard:
            rec['guard_triggered']=True;p.send_signal(signal.SIGTERM)
            try:p.wait(timeout=10)
            except subprocess.TimeoutExpired:p.kill();p.wait()
            break
        time.sleep(.25)
    rc=p.wait()
rec.update({'finished_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'elapsed_seconds':round(time.monotonic()-start,3),'exit_code':rc,'peak_process_rss_kib':peak_rss,'peak_cgroup_current_bytes':peak_cg,'progress_samples':samples,'output_bytes':out.stat().st_size,'output_sha256':sha(out),'stderr_bytes':err.stat().st_size,'cache_sha256_after':sha(cache),'cache_size_after':cache.stat().st_size})
recpath.write_text(json.dumps(rec,indent=2)+'\n')
print(json.dumps(rec,indent=2));print('== stderr tail ==');print('\n'.join(err.read_text(errors='replace').splitlines()[-10:]))
