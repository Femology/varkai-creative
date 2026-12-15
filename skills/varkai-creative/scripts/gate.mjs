import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const sha = /^[a-f0-9]{40}$/;
const nonempty = v => typeof v === 'string' && v.trim().length > 0;
export const requirements = ['scope','brand-and-ux','all-routes-and-footer','responsive-and-browser','accessibility','motion-and-performance','seo-and-indexing','security-and-privacy','environment-isolation','candidate-tests','recovery-and-rollback','monitoring-and-incident-plan','owner-authorization','post-deploy-plan','handover'];
export const categories = ['smoke','sanity','unit','integration','end-to-end','regression','visual','responsive','cross-browser','accessibility','negative','security','load','stress','recovery','user-acceptance'];
export function init(commit) {
  if (!sha.test(commit)) throw Error('Use full lowercase 40-character candidate commit SHA');
  return {version:'1.0.0',candidate:commit,implementer:'',reviewer:'',attestation:'',requirements:requirements.map(id=>({id,status:'pending',evidence:[],reason:''})),tests:categories.map(id=>({id,status:'pending',evidence:[],reason:''})),findings:[]};
}
export function check(report, commit) {
  const errors=[];
  if(!report || typeof report!=='object' || !sha.test(commit) || report.candidate!==commit || report.version!=='1.0.0') return ['Missing/stale candidate or version'];
  if(!['implementer','reviewer','attestation'].every(k=>nonempty(report[k])) || report.implementer.trim().toLowerCase()===report.reviewer.trim().toLowerCase()) errors.push('Independent reviewer and attestation required');
  const inspect=(items,ids,mandatory)=>{
    if(!Array.isArray(items)){errors.push('Missing review list');return;}
    const seen=new Set();
    for(const item of items){
      if(!item || !ids.includes(item.id) || seen.has(item.id)){errors.push('Unknown/duplicate review item');continue;}
      seen.add(item.id);
      if(!nonempty(item.reason)) errors.push(item.id+': missing reason');
      if(item.status==='pass'){
        if(!Array.isArray(item.evidence)||!item.evidence.length||!item.evidence.every(nonempty)) errors.push(item.id+': missing evidence');
      } else if(item.status==='planned' && item.id==='smoke' && !mandatory){
        if(!Array.isArray(item.evidence)||!item.evidence.length||!item.evidence.every(nonempty)) errors.push('smoke: missing post-deploy plan');
      } else if(item.status==='not-applicable' && !mandatory && !['smoke','sanity','regression','responsive','cross-browser','accessibility','negative','security','recovery','user-acceptance'].includes(item.id)) {
        // Only genuinely absent features may be inapplicable; reviewer verifies.
      } else errors.push(item.id+': unresolved or impermissible disposition');
    }
    for(const id of ids) if(!seen.has(id)) errors.push(id+': missing item');
  };
  inspect(report.requirements,requirements,true);inspect(report.tests,categories,false);
  if(!Array.isArray(report.findings)) errors.push('Missing findings register');
  else {const seen=new Set();for(const f of report.findings){
    if(!f || !nonempty(f.id)||seen.has(f.id)||!['critical','high','medium','low','informational'].includes(f.severity)){errors.push('Malformed finding');continue;}
    seen.add(f.id);
    if(['resolved','false-positive'].includes(f.status)){if(!nonempty(f.verification))errors.push(f.id+': missing closure evidence');}
    else if(['critical','high'].includes(f.severity))errors.push(f.id+': unresolved high/critical');
    else if(f.status!=='accepted'||!['approval','mitigation','followup'].every(k=>nonempty(f[k])))errors.push(f.id+': undocumented acceptance');
  }}
  return errors;
}
if(process.argv[1] && fs.existsSync(process.argv[1]) && fs.realpathSync(process.argv[1])===fileURLToPath(import.meta.url)){
  const [command,path,commit]=process.argv.slice(2);
  try{
    if(!path || !commit)throw Error('Usage: gate.mjs init|check evidence.json FULL_COMMIT_SHA');
    if(command==='init')fs.writeFileSync(path,JSON.stringify(init(commit),null,2)+'\n',{flag:'wx'});
    else if(command==='check'){const errors=check(JSON.parse(fs.readFileSync(path,'utf8')),commit);if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else console.log('PASS: preflight ledger structure only; verify real evidence independently; record actual post-deploy checks separately.');}
    else throw Error('Unknown command');
  }catch(err){console.error(err.message);process.exitCode=1;}
}
