const T=require('../app/tajwid.js');const fs=require('fs');const D='/home/user/src-data/equran/';
for(const r of process.argv.slice(2)){const[s,a]=r.split(':').map(Number);const v=JSON.parse(fs.readFileSync(D+s+'.json')).data.ayat[a-1];
const x=T.analyse(v.teksArab,{muq:a===1||(s===42&&a===2)});console.log('\n'+r,v.teksLatin);console.log(x.words.map(w=>w.tr+(w.paus?'('+w.paus+')':'')+(w.link?'-':w.stop?', ':' ')).join(''));
console.log(x.words.map(w=>w.syl.map(y=>y.la).join(' ')+(w.stop?' |':'')).join('  '));console.log(x.words.map(w=>w.syl.map(y=>y.ar).join(' ')).join(' ، '));if(x.issues.length)console.log('!!',x.issues);}
