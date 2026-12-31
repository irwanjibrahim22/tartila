/* Enjin tajwid: teks Arab berbaris (ejaan Kemenag) -> suku kata, rumi dan hukum tajwid (riwayat Hafs).
   Digunakan oleh halaman dan oleh ujian dalam tools/. */
(function (root) {
'use strict';
const FATHA='\u064e',DAMMA='\u064f',KASRA='\u0650',SHADDA='\u0651',SUKUN='\u0652',
  TF='\u064b',TD='\u064c',TK='\u064d',DAG='\u0670',SUBI='\u0656',INVU='\u0657',M1='\u0653',M2='\u06e4',
  HA='\u0654',HB='\u0655',ZERO='\u06df',RZERO='\u06e0',SEEN='\u06dc',LSEEN='\u06e3',SYEH='\u06e7',SNUN='\u06e8',
  IMALA='\u06ea',ISHMAM='\u06eb',TASHIL='\u06ec';
const isMark=c=>/[\u064b-\u065f\u0670\u06d6-\u06dc\u06df-\u06e8\u06ea-\u06ed\u08d6]/.test(c);
const isLetter=c=>/[\u0621-\u063a\u0640-\u064a]/.test(c);
const SHORT={[FATHA]:'a',[KASRA]:'i',[DAMMA]:'u',[TF]:'a',[TK]:'i',[TD]:'u'};

/* rumi suku kata, ikut gaya cetakan: ه = H, ث = ts, ذ = dz */
const RUMI={'ء':"'",'ب':'b','ت':'t','ث':'ts','ج':'j','ح':'h','خ':'kh','د':'d','ذ':'dz','ر':'r','ز':'z','س':'s','ش':'sy','ص':'sh','ض':'dh','ط':'th','ظ':'zh','ع':'‘','غ':'gh','ف':'f','ق':'q','ك':'k','ل':'l','م':'m','ن':'n','ه':'H','و':'w','ي':'y'};
/* transliterasi baris merah, ikut pedoman Kemenag */
const LATIN={'ء':"'",'ب':'b','ت':'t','ث':'ṡ','ج':'j','ح':'ḥ','خ':'kh','د':'d','ذ':'ż','ر':'r','ز':'z','س':'s','ش':'sy','ص':'ṣ','ض':'ḍ','ط':'ṭ','ظ':'ẓ','ع':'‘','غ':'g','ف':'f','ق':'q','ك':'k','ل':'l','م':'m','ن':'n','ه':'h','و':'w','ي':'y'};
const LONGV={a:'ā',i:'ī',u:'ū'};

/* tanda yang bacaan berhenti padanya */
const STOP={'\u06d7':1,'\u06da':1,'\u06d8':1};
/* perkataan yang bermula ا berbaris tetapi hamzah asli (bukan "al-" / hamzah wasal) */
const QATI=new Set("اَلَّا اَلَّفَ اَلَّفْتَ اَلَّنْ اَلْحَقْتُمْ اَلْحَقْنَا اَلْزَمْنٰهُ اَلْسِنَتَهُمْ اَلْسِنَتُكُمُ اَلْسِنَتُهُمُ اَلْسِنَتُهُمْ اَلْسِنَتِكُمْ اَلْفًا اَلْفٌ اَلْفٍ اَلْفَ اَلْفَافًا اَلْفَوْا اَلْفَيْنَا اَلْفَيْنِ اَلْفِ اَلْقَوْا اَلْقَى اَلْقُوْا اَلْقِ اَلْقِهَا اَلْقٰى اَلْقٰىهَا اَلْقٰىهُ اَلْوَاحٍ اَلْوَانُهَا اَلْوَانُهٗ".split(' '));
/* bukan "al-" tetapi hamzah wasal yang ditulis berbaris selepas tanda waqaf */
const WASLB=new Set("اُدْخُلُوا اُنْظُرُوْا اُنْظُرْ اِتَّخَذَتْ اِتَّخَذُوْهُ اِدْفَعْ اِسْتَكْبَرَ اِعْدِلُوْا اِعْمَلُوْا اِنْتَهُوْا اِهْبِطُوْا".split(' '));

const MUQ={ /* huruf muqatta'ah: [arab, rumi, latin, hukum] */
 A:[['اَ','a','a'],['لِفْ','lif','lif']],
 L:[['لَاۤمْ','laaaaaam','lām','lazim']], M:[['مِيْۤمْ','miiiiiim','mīm','lazim']],
 R:[['رَا','raa','rā','mad']], S:[['سِيْۤنْ','siiiiiin','sīn','lazim']], T:[['طَا','thaa','ṭā','mad']],
 H:[['هَا','Haa','hā','mad']], Y:[['يَا','yaa','yā','mad']], K:[['كَاۤفْ','kaaaaaaf','kāf','lazim']],
 E:[['عَيْۤنْ','‘aiiiin','‘aīn','lazim']], D:[['صَاۤدْ','shaaaaaad*','ṣād','lazim']],
 X:[['حَا','haa','ḥā','mad']], Q:[['قَاۤفْ','qaaaaaaf','qāf','lazim']], N:[['نُوْۤنْ','nuuuuuun','nūn','lazim']]};
const MUQWORD={'الۤمّۤ':'ALM','الۤمّۤصۤ':'ALMD','الۤرٰ':'ALR','الۤمّۤرٰ':'ALMR','كۤهٰيٰعۤصۤ':'KHYED','طٰهٰ':'TH','طٰسۤمّۤ':'TSM','طٰسۤ':'TS','يٰسۤ':'YS','صۤ':'D','حٰمۤ':'XM','عۤسۤقۤ':'ESQ','قۤ':'Q','نۤ':'N'};

const MUQKEY={}; for(const k in MUQWORD) MUQKEY[k.replace(/[^\u0621-\u064a]/g,'')]=MUQWORD[k];

/* 1. pecah kepada perkataan; tanda waqaf dilekatkan pada perkataan sebelumnya */
function words(text){
  const out=[]; let cur=null;
  const push=()=>{ if(cur&&cur.raw) out.push(cur); cur=null; };
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(/\s/.test(c)||c==='\u00a0'){ push(); continue; }
    if(/[\u06d6-\u06db]/.test(c)){                       // tanda waqaf
      const w=cur&&cur.raw?cur:out[out.length-1];
      if(w){ w.sign=(w.sign||'')+c; if(w===cur) push(); } continue; }
    if(c==='\u06d5'||c==='\u06d4'||c==='\u08d6') continue; // penanda nombor/ruku'
    if(c==='۞'||c==='۩'){ const w=out[out.length-1]; if(c==='۩'&&w) w.sajda=true; continue; }
    if(/[،,.؛:؟!\n«»()]/.test(c)){ const w=cur&&cur.raw?cur:out[out.length-1]; if(w&&!/[«»()]/.test(c)){ w.punct=c; } if(w===cur) push(); continue; }
    if(!cur) cur={raw:''};
    if(!cur.raw&&(isMark(c)||c==='\u06e2')&&out.length){  // tanda terpisah oleh ruang: ۢ  َۧ  ۜ
      const w=out[out.length-1]; w.raw+=c; continue; }
    cur.raw+=c;
  }
  push(); return out;
}

/* 2. perkataan -> unit {c, v, len, tan, sh} */
function letters(w){
  const L=[];
  for(let i=0;i<w.raw.length;i++){
    const c=w.raw[i];
    if(isMark(c)){ if(L.length){ L[L.length-1].m+=c; L[L.length-1].e=i+1; } else L.push({c:'',m:c,s:i,e:i+1}); }
    else if(isLetter(c)) L.push({c,m:'',s:i,e:i+1});
  }
  return L;
}
const has=(l,...k)=>k.some(x=>l&&l.m.includes(x));

function units(ws,issues){
  const U=[]; const last=()=>U[U.length-1];
  ws.forEach((w,wi)=>{
    const key=w.raw.replace(/[\u06d6-\u06db]/g,'');
    if(w.muq&&wi===0&&!/[\u064e\u0652]/.test(key)){ const k=MUQKEY[key.replace(/[^\u0621-\u064a]/g,'')]; if(k){ U.push({muq:k,w:wi}); return; } }
    let L=letters(w);
    // hamzah di atas ـ / ى
    L=L.filter(l=>!(l.c===''&&l.m===SNUN));
    let first=true;
    for(let i=0;i<L.length;i++){
      const l=L[i], n=L[i+1]; let {c,m}=l;
      const add=o=>{ const x=Object.assign({w:wi,s:l.s,e:l.e,first},o); U.push(x); first=false; return x; };
      const carry=()=>{ const p=last(); return p&&p.w===wi&&!p.muq?p:null; };
      const ext=(p)=>{ if(p){ p.le=l.e; if(p.ls==null) p.ls=l.s; } };
      const madda=has(l,M1)?1:has(l,M2)?2:0;
      // ya kecil / nun kecil
      if(c==='ـ'&&m===SNUN+SUKUN){ add({c:'ن',v:''}); continue; }          // نُـْۨجِى
      if(c==='ى'&&!m&&/ا\u064eي[\u0650\u0651]{2}ىك/.test(w.raw)) continue;               // ya tambahan rasm, tidak dibaca
      if(m.includes(SYEH)){ // cth وَلِيِّ َۧ اللّٰهُ
        const k=m.indexOf(SYEH); const before=m.slice(0,k).replace(/\u064e$/,'');
        l.m=before; L.splice(i+1,0,{c:'ي',m:FATHA,s:l.e-2,e:l.e}); m=before; }
      if(m.includes(SNUN)){ m=m.replace(new RegExp('['+KASRA+']?'+SNUN),''); if(/[\u064e\u064f\u0650]/.test(m)) m=m.replace(FATHA,TF).replace(DAMMA,TD).replace(KASRA,TK); l.m=m; }
      if(c===''){ if(m.replace(/[\u06e2\u06dc]/g,'')) issues.push('tanda lepas '+w.raw); continue; }
      if(m.includes(SEEN)){ w.sakt=true; m=m.replace(SEEN,''); }
      if(m.includes(ZERO)){                                   // huruf tidak dibaca
        if(/[\u0654\u0655]/.test(m)){ /* إِ۟ : نَبَإِ */ add({c:'ء',v:SHORT[(m.match(/[\u064b-\u0650]/)||[])[0]]||'',sh:false}); }
        else { const p=carry(); if(p) p.zero=true; } continue; }
      if(m.includes(RZERO)){ const p=carry(); if(p){ p.ana=true; ext(p);} continue; } // اَنَا۠ : panjang hanya ketika waqaf
      const vm=(m.match(/[\u064b-\u0650]/)||[])[0];
      const tan=vm===TF||vm===TD||vm===TK, sh=m.includes(SHADDA);
      const dag=m.includes(DAG), subi=m.includes(SUBI), invu=m.includes(INVU);
      // hamzah
      if('ءأؤئ'.includes(c)||((c==='ى'||c==='ي'||c==='ـ'||c==='ا')&&/[\u0654\u0655]/.test(m))||(c==='ـ'&&vm)||c==='إ'){
        if(c==='ـ'&&!/[\u0654\u0655]/.test(m)) { issues.push('tatwil berbaris '+w.raw); }
        const u=add({c:'ء',v:dag?'a':subi?'i':invu?'u':SHORT[vm]||'',tan,sh});
        if(dag||subi||invu){u.long=1;u.madda=madda;} else if(!vm&&!m.includes(SUKUN)) issues.push('hamzah tanpa baris '+w.raw);
        if(madda&&!u.long){ u.madda=madda; } continue; }
      if(c==='آ'){ const p=carry();
        if(p&&p.v==='a'&&!p.long&&!p.tan){ p.long=1;p.madda=1;ext(p);} else { const u=add({c:'ء',v:'a'}); u.long=1; u.w0=first; } continue; }
      if(c==='ـ'){ if(dag){const p=carry(); if(p){p.v='a';p.long=1;p.madda=madda;ext(p);}} continue; }
      if(c==='ا'||c==='ى'){
        const p=carry();
        if(c==='ى'&&(vm||m.includes(SUKUN))&&!dag){ // ى sebagai ي berbaris
          if(m.includes(SUKUN)&&p&&p.v==='i'){p.long=1;p.madda=madda;ext(p);continue;}
          add({c:'ي',v:SHORT[vm]||'',tan,sh}); continue; }
        if(c==='ا'&&(vm||dag||subi||invu)){
          if(dag&&p&&p.v==='a'&&!p.long&&!p.tan&&false){}
          const u=add({c:'ء',v:dag?'a':subi?'i':invu?'u':SHORT[vm],tan,sh,alif:true});
          if(dag||subi||invu){u.long=1;u.madda=madda;}
          if(m.includes(TASHIL)) u.tashil=true;
          // hamzah wasal yang ditulis berbaris
          if(u.first&&!u.long&&!tan){
            const nx=L[i+1],n2=L[i+2];
            if(vm===FATHA&&nx&&nx.c==='ل'&&(has(nx,SUKUN)||(nx.m===''&&n2&&has(n2,SHADDA))||has(nx,SHADDA))&&!QATI.has(w.raw.replace(M1,''))) u.wasl=true;
            else if(vm!==FATHA&&nx&&(has(nx,SUKUN)||has(nx,SHADDA))&&WASLB.has(w.raw.replace(M1,''))) u.wasl=true;
          }
          continue; }
        if(!p){ add({c:'ا',v:'',waslBare:true}); continue; }
        // pemanjang / huruf diam
        if(p.tan){ ext(p); if(m.includes('\u06e2')) p.iq=true; continue; }
        if(p.waslBare) continue;
        if(c==='ا'&&!m&&n&&p.v&&(has(n,SUKUN)||has(n,SHADDA)||(n.m===''&&L[i+2]&&has(L[i+2],SHADDA)))&&!(p.long)&&(n.c!=='و'||!has(n,SUKUN)||true)){ w.innerWasl=true; if(n.c==='ل'&&!has(n,SHADDA)) n.art=true; ext(p); continue; }
        if(c==='ا'&&p.long&&p.c==='ء'&&n&&n.c==='ل'){ if(!has(n,SHADDA)) n.art=true; continue; }
        if(p.v==='a'){ if(!p.long){p.long=1;p.bareAlif=c==='ا';} if(madda) p.madda=madda; if(m.includes(IMALA)) p.imala=true; if(m.includes(ISHMAM)) p.ishmam=true; ext(p); }
        else if(p.v==='i'&&c==='ى'){ p.long=1; if(madda) p.madda=madda; ext(p); }
        else if(p.v==='u'&&c==='ا'){ /* alif selepas waw jamak */ if(madda) p.madda=madda; p.zero=true; }
        else if(p.v===''){ if((p.c==='و')&&c==='ا') p.zero=true; else issues.push('alif selepas mati '+w.raw); }
        continue; }
      if((c==='و'||c==='ي')&&!vm&&!sh&&!dag&&!subi&&!invu){
        const p=carry();
        if(m.includes(SUKUN)){
          if(p&&!p.long&&!p.tan&&((c==='و'&&p.v==='u')||(c==='ي'&&p.v==='i'))){ p.long=1;p.madda=madda;ext(p); continue; }
          if(p&&p.long&&((c==='و'&&p.v==='u')||(c==='ي'&&p.v==='i'))){ if(madda)p.madda=madda; ext(p); continue; }
          add({c,v:'',madda}); continue; }
        // و / ي tanpa tanda
        if(n&&has(n,SHADDA)&&!p){ add({c,v:''}); continue; }
        if(p){ if(madda){ if(!p.long){p.long=1;} p.madda=madda; } if(p.long) ext(p); else p.shortCarrier=c; continue; }
        issues.push('huruf tanpa baris '+w.raw); add({c,v:''}); continue; }
      // konsonan biasa
      let cc=c==='ة'?'ت':c;
      if(m.includes(LSEEN)) cc='س';
      const u=add({c:cc,art:l.art||(c==='ل'&&i>0&&L[i-1].c==='ا'&&i===1&&(m===''||m===SUKUN))||(c==='ل'&&i===1&&L[0].c==='ل'&&(m===''||m===SUKUN)),v:dag?'a':subi?'i':invu?'u':SHORT[vm]||'',tan,sh,tm:c==='ة'});
      if(dag||subi||invu){ u.long=1; u.madda=madda; if(subi||invu) u.sila=cc==='ه'; }
      if(m.includes(IMALA)) u.imala=true; if(m.includes(ISHMAM)) u.ishmam=true;
      if(!u.v&&!m.includes(SUKUN)){ // tanpa tanda: mesti luluh ke dalam huruf bertasydid
        u.bare=true; if(!(n&&has(n,SHADDA))) issues.push('huruf tanpa baris '+w.raw); }
    }
  });
  return U;
}

const SUN='تثدذرزسشصضطظلن', KHLQ='ءهعحغخ', IKHFA='تثجدذزسشصضطظفقك', QALQ='قطبجد';

/* permulaan hamzah wasal */
function waslVowel(U,i,w){
  const a=U[i+1],b=U[i+2],raw=w.raw.replace(/^[\u06e8\u0650]+/,'');
  if(/^ا[ل]/.test(raw)&&!/^ال[\u064e\u064f\u0650]/.test(raw)) return 'a';
  if(/^ا(?:بْن|سْم|مْر|ثْن)/.test(raw)) return 'i';
  if(/^ا(?:مْشُ|قْضُ|ئْتُ|بْنُ|تَّقُ|مْضُ)/.test(raw)) return 'i';
  if(b&&b.v==='u'&&a&&!a.sh&&!a.v) return 'u';
  if(a&&a.sh&&a.v==='u') return 'u';
  if(a&&!a.v&&b&&b.v==='u') return 'u';
  if(/^ا[تضسنخ][\u0652]?.\u064f.\u0652?.\u0650/.test(raw)) return 'u';
  return 'i';
}

/* 3. satu nafas (antara dua waqaf) -> suku kata */
function breath(U,ws,issues,endStop){
  U=U.map(u=>Object.assign({},u));
  const S=[];
  // muqatta'ah
  if(U[0]&&U[0].muq){ const names=U[0].muq.split(''); const seq=[];
    names.forEach((k,i)=>MUQ[k].forEach(x=>seq.push({w:U[0].w,ar:x[0],la:x[1],tr:x[2],rule:x[3]||'',s:0,e:ws[U[0].w].raw.length,k,len:x[3]==='lazim'?6:x[3]?2:0,muq:1})));
    seq.forEach((x,i)=>{ const nx=seq[i+1]; if(!nx) return;
      if((x.k==='L'&&nx.k==='M')){x.extra='idghamMim';x.tr2=1;}
      if(x.k==='S'&&nx.k==='M'){x.ar='سِيْۤمْ';x.la='siiiiiim';x.tr='sīm';x.extra='idgham';}
      if(x.k==='E'&&(nx.k==='D'||nx.k==='S')) x.extra='ikhfa';
      if(x.k==='S'&&nx.k==='Q') x.extra='ikhfa'; });
    S.push(...seq); U=U.slice(1); if(!U.length) return S; }

  // hamzah wasal
  for(let i=0;i<U.length;i++){ const u=U[i];
    if(u.waslBare||u.wasl){
      if(i===0){ if(u.waslBare){ u.c='ء'; u.v=waslVowel(U,i,ws[u.w]); u.begin=true; u.waslBare=false;
          // اِئْتِ -> iiti
          if(U[1]&&U[1].c==='ء'&&!U[1].v){ u.long=1; U.splice(1,1); } } u.wasl=false; }
      else { const p=U[i-1];
        U.splice(i,1); i--;
        if(p.tan){ p.tan=false; p.tanw=p.v; const nn={c:'ن',v:'i',w:u.w,s:u.s,e:u.e,nunWasl:true}; U.splice(i+1,0,nn); i++; }
        else if(p.long&&p.w!==u.w) { p.long=0; p.cut=true; p.madda=0; }
        else if(!p.v&&p.w!==u.w) { p.v='i'; }
      } } }
  // lam & huruf tanpa baris yang luluh, serta idgham penuh
  for(let i=0;i<U.length-1;i++){ const u=U[i],n=U[i+1]; if(u.v) continue;
    if(u.bare&&n.sh){ u.gone=true; if(u.c==='ل'&&n.w===u.w) n.syams=n.c!=='ل'; else n.idg=u.c; } }
  U=U.filter(u=>!u.gone);

  // waqaf
  if(endStop){ const z=U[U.length-1];
    if(z){ z.waqf=true;
      if(z.ana){ z.long=1; }
      else if(z.tan){ if(z.v==='a'&&!z.tm){ z.tan=false; z.long=1; z.iwad=true; } else { z.wv=z.v; z.wt=true; z.v=''; z.tan=false; } }
      else if(z.long&&z.sila){ z.wv=z.v; z.v=''; z.long=0; }
      else if(!z.long&&z.v){ z.wv=z.v; z.v=''; if(z.cut) {z.v=z.wv;z.long=1;} else if(z.shortCarrier){ z.v=z.wv; z.long=1; } }
      if(z.tm&&!z.v) z.c='ه';
      if(z.madda&&z.long) z.madda=0;
      if(!z.v&&(z.c==='ي'||z.c==='و')&&!z.sh){ const p=U[U.length-2]; if(p&&!p.long&&((z.c==='ي'&&p.v==='i')||(z.c==='و'&&p.v==='u'))){ p.long=1; p.waqfYa=true; p.wv=z.wv; p.wc=z.c; p.e2=z.e; U.pop(); } }
    } }

  // bina suku kata
  for(let i=0;i<U.length;i++){ const u=U[i],p=S[S.length-1];
    if(u.sh){ // huruf bertasydid: bahagian mati menutup suku kata sebelum
      if(p&&!p.coda&&!u.initialSh){
        p.coda={c:u.c,u,dbl:true};
      } else if(p&&p.coda&&!p.coda.dbl){ // idgham: huruf mati sebelum menjadi huruf ini
        const old=p.coda.c, sakt=ws[p.coda.u.w].sakt;
        if(!sakt&&p.coda.u.w!==undefined){ p.coda.was=old; p.coda.wasTan=p.coda.tan; p.coda.c=u.c; p.coda.dbl=true; p.coda.by=u; }
      }
    }
    if(u.v){ const sy={on:u,c:u.c,v:u.v,long:u.long?2:0,w:u.w,coda:null}; S.push(sy); if(u.tan) sy.coda={c:'ن',u,tan:true}; }
    else { if(!p){ issues.push('mula dengan mati '+ws[u.w].raw); continue; }
      if(u.sh) continue;                      // ditutup di atas (waqaf pada tasydid)
      if(p.coda) p.coda2={c:u.c,u}; else p.coda={c:u.c,u}; }
  }

  // hukum
  S.forEach((s,i)=>{ if(s.muq) return;
    const n=S[i+1], cd=s.coda, u=s.on, nc=n&&!n.muq?n.c:null, end=i===S.length-1;
    s.rules=[]; const R=r=>{ if(!s.rules.includes(r)) s.rules.push(r); };
    // nun mati & tanwin, mim mati
    if(cd&&nc&&!s.coda2){
      const acrossSakt=ws[cd.u.w].sakt&&n.w!==cd.u.w;
      const across=n.w!==cd.u.w||cd.tan;
      const src=cd.dbl&&cd.was?cd.was:cd.c, tan=cd.tan||cd.wasTan;
      if(!acrossSakt&&(src==='ن')&&!(cd.dbl&&!cd.was)){
        if(nc==='ب'){ cd.c='م'; R('iqlab'); }
        else if(across&&'ينمو'.includes(nc)){ cd.c=nc; R('idghamG'); }
        else if(across&&'لر'.includes(nc)){ cd.c=nc; R('idghamL'); }
        else if(KHLQ.includes(nc)) R('izhar');
        else if(IKHFA.includes(nc)) R('ikhfa');
      } else if(src==='م'&&!(cd.dbl&&!cd.was)){
        if(nc==='ب') R('ikhfaS'); else if(nc==='م'){ R('idghamM'); }
      } else if(cd.dbl&&cd.was&&cd.was!==cd.c) R(cd.was==='ط'&&cd.c==='ت'?'idghamN':'idghamT');
      if(cd.was==='ط'&&cd.c==='ت'){ cd.c='ط'; cd.noq=true; }
    }
    if(u.idg&&u.idg!==u.c&&i>0){ const q=S[i-1]; if(q.rules){ if(u.idg==='ن'){ const r='ينمو'.includes(u.c)?'idghamG':'idghamL'; if(!q.rules.includes(r)) q.rules.push(r); } else if(!q.rules.includes('idghamT')) q.rules.push('idghamT'); } }
    else if(u.idg&&i>0&&u.idg===u.c&&u.c==='م'&&S[i-1].rules&&!S[i-1].rules.includes('idghamM')) S[i-1].rules.push('idghamM');
    if(cd&&cd.dbl&&(cd.c==='ن'||cd.c==='م')&&!s.rules.some(r=>/^idgham|iqlab/.test(r))) R('ghunnah');
    // qalqalah
    const lastC=s.coda2||cd;
    if(cd&&QALQ.includes(cd.c)&&!cd.noq&&(!cd.dbl||(end&&!n))) { cd.q=true; R('qalqalah'); }
    if(s.coda2&&QALQ.includes(s.coda2.c)){ s.coda2.q=true; R('qalqalah'); }
    // mad
    if(s.long){
      const nextHamza=nc==='ء'&&!cd;
      if(cd&&!(cd.u.waqf&&!cd.dbl)&&!cd.tan){ s.long=6; R('lazim'); }
      else if(cd&&cd.u.waqf&&!cd.dbl){ if(cd.c==='ء'){ s.long=4; R('wajib'); } else R('arid'); }
      else if(cd&&cd.dbl){ s.long=6; R('lazim'); }
      else if(nextHamza){ s.long=4; const ctx=n.w===s.on.w?'wajib':'jaiz'; R(u.madda===1?'jaiz':u.madda===2?'wajib':ctx); s.madMark=u.madda||0; }
      else if(u.iwad) R('iwad');
      else if(u.sila) R('sila');
      else if(u.c==='ء'&&!u.begin) R('badal');
      else R('mad');
    } else if(cd&&cd.u.waqf&&!cd.dbl){ /* tiada */ }
    if(s.coda2&&cd&&s.coda2.u.waqf&&s.v==='a'&&(cd.c==='و'||cd.c==='ي')) R('lin');
    if(u.imala){ s.imala=true; R('imalah'); }
    if(u.ishmam){ R('isymam'); }
    if(u.tashil) R('tashil');
    if(ws[u.w].sakt&&(!n||n.w!==u.w)) { R('saktah'); s.sakt=true; }
  });
  // lam pada lafaz Allah
  S.forEach((s,i)=>{ if(s.muq) return; const w=ws[s.on.w]; if(s.c==='ل'&&s.v==='a'&&s.on.sh&&/(?:^|[اوفتبلكء\u064e\u0650\u06e4\u0670])ل?لّ?[\u064e\u0651]*[\u0670\u0651]*ه/.test(w.raw)&&/ل[\u0651]?[\u0670\u064e\u0651]*ه(?:[\u064e\u064f\u0650\u0652]?$|ُمَّ)/.test(w.raw)){
      const p=S[i-1]; if(p&&!p.muq){ s.rules.push(p.v==='i'?'lamN':'lamT'); s.allah=true; } } });
  S.forEach(render);
  return S;
}

const VMARK={a:FATHA,i:KASRA,u:DAMMA};
function render(s,i,S){
  if(s.muq) return;
  const u=s.on, c=s.c, v=s.v;
  const wordStart=u.first&&u.c==='ء'&&(u.alif||u.begin||u.w0);
  s.hz=wordStart; const alifH=u.c==='ء'&&u.alif;
  let ar=(c==='ء'&&(wordStart||(alifH&&!s.long))?'ا':c)+(s.long&&v==='a'&&wordStart?'':VMARK[v]);
  const madda=s.long>=6||(s.rules.includes('wajib'))?M2:s.long===4?M1:'';
  if(s.long){ ar+= v==='a'?(wordStart?DAG:'ا'):v==='i'?'يْ':'وْ'; ar+=madda; }
  const coda=x=>x?(x.c==='ء'?(s.long?'ء':v==='a'?'أ':v==='i'?'ئ':'ؤ'):x.c)+SUKUN:'';
  ar+=coda(s.coda)+coda(s.coda2);
  if(s.imala) ar=c+IMALA+'ىٰ';
  s.ar=ar;
  const V=(s.imala?'e':v).repeat(s.long||1);
  const dip=s.coda&&!s.long&&v==='a'&&(s.coda.c==='و'||s.coda.c==='ي')&&!s.coda.dbl&&!(S[i+1]&&S[i+1].c===s.coda.c)?(s.coda.c==='و'?'u':'i'):null;
  const q=x=>x&&x.q?'*':'';
  s.la=(c==='ء'?(wordStart?'':"'"):RUMI[c])+V+(s.coda?(dip||RUMI[s.coda.c]):'')+(s.coda2?RUMI[s.coda2.c]:'')+(q(s.coda)||q(s.coda2));
  s.tr=(c==='ء'?(wordStart?'':"'"):LATIN[c])+(s.imala?'ê':s.long?LONGV[v]:v)+(s.coda?(dip||LATIN[s.coda.c]):'')+(s.coda2?LATIN[s.coda2.c]:'')+(s.coda&&s.coda.dbl&&s.coda.u.waqf&&!s.coda.u.v?LATIN[s.coda.c]:'');
}

/* API: analyse(teks, {stops:true|false, muq:true}) -> {words:[{raw,sign,syl:[...] ,tr, link}], issues} */
function analyse(text,opt){
  opt=Object.assign({stops:true},opt||{});
  const issues=[], ws=words(text);
  if(ws[0]&&opt.muq) ws[0].muq=true;
  const all=units(ws,issues);
  // sempadan nafas
  const cuts=ws.map((w,i)=>{ if(i===ws.length-1) return true; if(!opt.stops) return false;
    const sg=w.sign||''; if(opt.stopAt) return opt.stopAt.has(i); if([...sg].some(c=>STOP[c])) return true;
    if(sg.includes('\u06db')){ const earlier=ws.slice(Math.max(0,i-8),i).some(x=>(x.sign||'').includes('\u06db')&&!x.used); if(earlier) return true; }
    if(w.punct) return true;
    return false; });
  let start=0; const S=[];
  ws.forEach((w,i)=>{ if(!cuts[i]) return;
    const seg=all.filter(u=>u.w>=start&&u.w<=i); start=i+1;
    if(seg.length) S.push(...breath(seg,ws,issues,true)); w.stop=true; });
  const out=ws.map((w,i)=>({raw:w.raw,sign:w.sign||'',punct:w.punct||'',stop:!!w.stop,sajda:!!w.sajda,sakt:!!w.sakt,syl:[]}));
  S.forEach(s=>{ const w=s.muq?s.w:s.on.w; (out[w]||{syl:[]}).syl.push(s); });
  // baris merah: gabung dan sambung
  const res=[]; out.forEach((w,i)=>{ if(!w.syl.length&&res.length){ const p=res[res.length-1]; p.raw+=' '+w.raw; p.sign+=w.sign; p.punct=w.punct||p.punct; p.stop=p.stop||w.stop; return; } res.push(w); });
  res.forEach((w,i)=>{ const last=w.syl[w.syl.length-1], n=res[i+1];
    w.tr=w.syl.map((s,k)=>s.tr+(w.syl[0].muq?' ':(k<w.syl.length-1&&s.coda&&s.coda.u.w===i0(s)&&(s.coda.u.art||s.coda.u.syams)?'-':''))).join('').trim().replace(/^a lif/,'alif').replace(/^'/,'');
    if(last&&!last.muq&&n&&!w.stop){ const cw=last.coda&&last.coda.u.w; const nw=n.syl[0]&&!n.syl[0].muq?n.syl[0].on:null;
      if(nw&&(/^ا(?![\u064e\u064f\u0650\u0670\u0653])/.test(n.raw)||(/^اَل/.test(n.raw)&&!nw.first))) w.link=true; }
    if(w.stop&&last&&!last.muq){ const z=(last.coda2||last.coda||{}).u||last.on; const b=z.waqf&&z.wv?z.wv:last.on.waqfYa?last.on.wv:null;
      if(b) w.paus=(z.c==='ه'&&z.tm?'t':'')+(z.sila?LONGV[b]:b)+(z.wt?'n':''); else if(z.iwad) w.paus='n'; } });
  return {words:res,issues};
}
const i0=s=>s.on.w;
root.Tajwid={analyse,_words:words,RUMI,LATIN};
if(typeof module!=='undefined') module.exports=root.Tajwid;
})(typeof window!=='undefined'?window:globalThis);
