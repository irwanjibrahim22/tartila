const T=require('../app/tajwid.js'),fs=require('fs');const BB={},B=s=>BB[s]=BB[s]||JSON.parse(fs.readFileSync(__dirname+'/../bina/s/'+s+'.json'));const D=process.env.QDIR||'/home/user/src-data/equran/';
const N=s=>s.normalize('NFC').toLowerCase().replace(/[\u00ad]/g,'').replace(/[\u0091´`]/g,'‘').replace(/’/g,"'").replace(/uw\(a\)/g,'ū').replace(/iy\(a\)/g,'ī').replace(/\([^)]*\)/g,'')
 .replace(/[-\s.,…;:!?]/g,'').replace(/'(?=[aiuāīūê])/g,'').replace(/aw/g,'au').replace(/ay/g,'ai').replace(/uw(?![aiuāīū])/g,'uw');
const fix=fs.existsSync(__dirname+'/fixes.json')?JSON.parse(fs.readFileSync(__dirname+'/fixes.json')):{};
let ok=0,n=0,bad=[],iss={},mad={};
for(let s=1;s<=114;s++){const d=JSON.parse(fs.readFileSync(D+s+'.json')).data;for(const v of d.ayat){n++;const id=s+':'+v.nomorAyat;
 let ar=B(s)[v.nomorAyat-1][0];
 const o={muq:v.nomorAyat===1||(s===42&&v.nomorAyat===2)},x=T.analyse(ar,o);
 x.issues.forEach(i=>(iss[i]=iss[i]||[]).push(id));
 x.words.forEach((w,i)=>w.syl.forEach(y=>{if(!y.muq&&y.long===2&&y.on.madda&&!y.on.waqf)(mad['tanda mad tanpa sebab']=mad['tanda mad tanpa sebab']||[]).push(id+' '+w.raw);
   if(!y.muq&&y.long>=4&&!y.on.madda&&!(y.coda&&y.coda.u.waqf))(mad['mad '+y.rules+' tanpa tanda']=mad['mad '+y.rules+' tanpa tanda']||[]).push(id+' '+w.raw+' '+(x.words[i+1]||{}).raw)}));
 const f=x=>N(x.words.map(w=>w.tr+(w.paus?'('+w.paus+')':'')).join(' ')),b=N(v.teksLatin);
 let a=f(x),good=a===b;
 if(!good){const ws=T._words(ar),pos=ws.map((w,i)=>w.sign?i:-1).filter(i=>i>=0&&i<ws.length-1);let best=0;
  if(pos.length<=12)for(let m=0;m<1<<pos.length&&!good;m++){const c=f(T.analyse(ar,Object.assign({stopAt:new Set(pos.filter((_,j)=>m>>j&1))},o)));if(c===b)good=true;else{let i=0;while(c[i]===b[i])i++;if(i>best){best=i;a=c;}}}}
 if(good)ok++;else{let i=0;while(a[i]===b[i])i++;bad.push([id,a.slice(Math.max(0,i-10),i+12),b.slice(Math.max(0,i-10),i+12),a,b]);}}}
console.log(ok,'/',n,'issues',JSON.stringify(iss).slice(0,3000));for(const k in mad)console.log(k,mad[k].length,mad[k].slice(0,14).join(' ; '));
fs.writeFileSync('/tmp/claude-0/s/586709570727/scratchpad/bad.json',JSON.stringify(bad));
bad.slice(0,+process.argv[2]||400).forEach(b=>console.log(b[0],b[1],'≠',b[2]));
