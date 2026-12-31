const T=require('../app/tajwid.js'),fs=require('fs');const BB={},B=s=>BB[s]=BB[s]||JSON.parse(fs.readFileSync(__dirname+'/../bina/s/'+s+'.json'));const D='/home/user/src-data/equran/';const fix=JSON.parse(fs.readFileSync(__dirname+'/fixes.json'));
const R={};JSON.parse(fs.readFileSync('/home/user/src-data/ref/tajweed.json')).forEach(v=>{const c=R[v.surah+':'+v.ayah]={};v.annotations.forEach(a=>c[a.rule]=(c[a.rule]||0)+1)});
const map={ikhfa:['ikhfa'],iqlab:['iqlab'],idghamG:['idghaam_ghunnah'],idghamL:['idghaam_no_ghunnah'],idghamM:['idghaam_shafawi'],ikhfaS:['ikhfa_shafawi'],qalqalah:['qalqalah'],jaiz:['madd_munfasil'],wajib:['madd_muttasil'],lazim:['madd_6'],idghamT:['idghaam_mutajanisayn','idghaam_mutaqaribayn']};
const E={},tot={},ok={};
for(let s=1;s<=114;s++)for(const v of JSON.parse(fs.readFileSync(D+s+'.json')).data.ayat){const id=s+':'+v.nomorAyat;let ar=B(s)[v.nomorAyat-1][0];
 const x=T.analyse(ar,{muq:v.nomorAyat===1||(s===42&&v.nomorAyat===2),stops:false}),c={};
 x.words.forEach(w=>w.syl.forEach(y=>{(y.muq?[y.rule,y.extra]:y.rules).forEach(r=>c[r]=(c[r]||0)+1)}));
 for(const k in map){const e=map[k].reduce((n,r)=>n+(R[id][r]||0),0),m=c[k]||0;tot[k]=(tot[k]||0)+1;if(e===m)ok[k]=(ok[k]||0)+1;else(E[k]=E[k]||[]).push(id+' kita'+m+'/ruj'+e);}}
for(const k in map)console.log(k,ok[k],'/',tot[k],(E[k]||[]).slice(0,22).join(' ; '));
