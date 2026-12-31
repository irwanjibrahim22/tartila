{
const $=(s,r=document)=>r.querySelector(s), app=$('#app'), pemain=$('#main'), panel=$('#panel');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const simpan=(k,v)=>{try{localStorage.setItem('tartila-'+k,JSON.stringify(v))}catch{}};
const ambil=(k,d)=>{try{return JSON.parse(localStorage.getItem('tartila-'+k))??d}catch{return d}};
document.documentElement.style.setProperty('--bingkai',Ornamen.bingkai);document.documentElement.style.setProperty('--jalur',Ornamen.jalur);

/* ---------- tetapan ---------- */
const TET=[['ska','Suku kata Arab',1],['skr','Suku kata rumi',1],['tr','Transliterasi (baris merah)',1],['ms','Terjemahan Melayu',1],['warna','Warna tajwid',1],['sambung','Susun bersambung seperti mushaf',0]];
const tet=Object.assign(Object.fromEntries(TET.map(t=>[t[0],!!t[2]])),{uk:1},ambil('tetapan',{}));
const pakai=()=>{const c=document.body.classList;for(const k of['ska','skr','tr','ms','warna'])c.toggle('tanpa-'+k,!tet[k]);document.documentElement.style.setProperty('--uk',tet.uk)};
pakai();
let tanda=ambil('tanda',[]), akhir=ambil('akhir',null);

/* ---------- hukum tajwid ---------- */
const HUKUM={
wajib:['Mad wajib muttasil','Panjang 4 atau 5 harakat. Huruf mad bertemu hamzah dalam satu perkataan.','جَاۤءَ'],
jaiz:['Mad jaiz munfasil','Panjang 4 atau 5 harakat. Huruf mad di hujung perkataan bertemu hamzah di awal perkataan berikutnya.','اِنَّآ اَعْطَيْنٰكَ'],
lazim:['Mad lazim','Panjang 6 harakat. Huruf mad bertemu huruf mati atau bertasydid.','وَلَا الضَّاۤلِّيْنَ'],
ghunnah:['Ghunnah','Nun atau mim bertasydid, dengung 2 harakat.','اِنَّ'],
idghamG:['Idgham bighunnah','Nun mati atau tanwin masuk ke dalam ي ن م و, dengung 2 harakat.','مَنْ يَّقُوْلُ'],
idghamM:['Idgham mimi','Mim mati bertemu mim, dengung 2 harakat.','لَكُمْ مَّا'],
iqlab:['Iqlab','Nun mati atau tanwin bertukar menjadi mim sebelum ب, dengung 2 harakat.','مِنْۢ بَعْدِ'],
ikhfa:['Ikhfa’ hakiki','Nun mati atau tanwin disamarkan sebelum 15 huruf ikhfa’, dengung 2 harakat.','اَنْتَ'],
ikhfaS:['Ikhfa’ syafawi','Mim mati bertemu ب, disamarkan dengan dengung 2 harakat.','تَرْمِيْهِمْ بِحِجَارَةٍ'],
qalqalah:['Qalqalah (tanda *)','Huruf ق ط ب ج د yang mati dilantunkan.','اَحَدْ'],
arid:['Mad ‘aridh lissukun','Berhenti selepas huruf mad: panjang 2, 4 atau 6 harakat.','الْعٰلَمِيْنْ'],
lin:['Mad lin','Berhenti selepas و atau ي mati yang didahului baris atas: 2, 4 atau 6 harakat.','قُرَيْشْ'],
idghamL:['Idgham bila ghunnah','Nun mati atau tanwin masuk ke dalam ل atau ر tanpa dengung.','مِنْ رَّبِّهِمْ'],
idghamT:['Idgham','Huruf mati masuk sepenuhnya ke dalam huruf berikutnya yang sama, serupa atau hampir makhrajnya.','قَدْ تَّبَيَّنَ'],
idghamN:['Idgham naqis','ط mati masuk ke dalam ت tetapi sifat tebal ط dikekalkan, tanpa qalqalah.','بَسَطْتَّ'],
izhar:['Izhar halqi','Nun mati atau tanwin dibaca jelas sebelum ء ه ع ح غ خ.'],
mad:['Mad asli','Panjang 2 harakat.'],badal:['Mad badal','Panjang 2 harakat.'],iwad:['Mad ‘iwadh','Tanwin baris atas ketika berhenti, panjang 2 harakat.'],sila:['Mad silah qasirah','Ha’ dhamir dibaca panjang 2 harakat.'],
lamT:['Lam Allah tebal','Didahului baris atas atau baris depan, lam dibaca tebal.'],lamN:['Lam Allah nipis','Didahului baris bawah, lam dibaca nipis.'],
imalah:['Imalah','Bunyi antara “a” dan “i”, dibaca “ree”.'],isymam:['Isymam','Muncungkan dua bibir ketika mendengungkan nun, tanpa bunyi.'],tashil:['Tashil','Hamzah kedua dibaca antara hamzah dan alif.'],saktah:['Saktah','Berhenti sejenak kira-kira 2 harakat tanpa mengambil nafas.']};
const UTAMA=['lazim','wajib','jaiz','iqlab','idghamG','idghamM','ghunnah','ikhfa','ikhfaS','idghamN','idghamT','idghamL','qalqalah','arid','lin'];
const WAQAF=[['ۘ','Waqaf lazim: mesti berhenti'],['ۗ','Lebih baik berhenti'],['ۚ','Harus berhenti atau sambung'],['ۖ','Lebih baik sambung'],['ۙ','Jangan berhenti'],['ۛ ۛ','Berhenti pada salah satu sahaja'],['ۜ','Saktah: berhenti sejenak tanpa bernafas']];

/* ---------- data ---------- */
const cache={};
const muat=u=>cache[u]||(cache[u]=fetch(u).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).catch(e=>{delete cache[u];throw e}));
let IDX,mula=[0];
const quran=s=>muat('data/quran.json').then(q=>q[s-1]);
let Q=null;
const tafsir=s=>{let i=0;IDX.tafsir.forEach((m,j)=>{if(m<=s)i=j});return muat(`data/tafsir${String(i).padStart(2,'0')}.json`).then(t=>t.find(x=>x[0]===s)[1])};
const juzBagi=(s,a)=>{let j=0;IDX.juz.forEach(([x,y],i)=>{if(x<s||(x===s&&y<=a))j=i+1});return j};
const nama=s=>IDX.surah[s-1][1];

/* ---------- kata -> HTML ---------- */
const potong=(raw,warna)=>{ // warna: [[mula,tamat,kelas]]
  if(!warna.length) return esc(raw);
  const c=Array(raw.length).fill('');warna.forEach(([a,b,k])=>{if(a>0&&raw[a]==='ا'){let j=a-1;while(j>0&&/[\u064b-\u0652]/.test(raw[j]))j--;if(raw[j]==='ل')a=j}for(let i=a;i<b&&i<c.length;i++)c[i]=c[i]||k});
  let h='',i=0;while(i<raw.length){let j=i;while(j<raw.length&&c[j]===c[i])j++;const t=esc(raw.slice(i,j));h+=c[i]?`<span class="${c[i]}">${t}</span>`:t;i=j}return h};
const DENGUNG=['iqlab','idghamG','idghamM','ghunnah','ikhfa','ikhfaS','idghamN','idghamT','idghamL','qalqalah'],MAD=['lazim','wajib','jaiz','arid'];
const olah=(teks,o)=>{const r=Tajwid.analyse(teks,o),peta=new Map(r.words.map(w=>[w,[]]));
  const milik=[];r.words.forEach(w=>w.syl.forEach(s=>{if(!s.muq)milik[s.on.w]=w}));
  r.words.forEach(w=>w.syl.forEach(s=>{if(s.muq){if(s.rule==='lazim')peta.get(w).push([0,w.raw.length,'lazim']);return}
    const m=MAD.find(k=>s.rules.includes(k)),d=DENGUNG.find(k=>s.rules.includes(k)),q=s.coda2?.q?s.coda2:s.coda;
    if(d&&q){const t=milik[q.u.w];if(t)peta.get(t).push([q.u.s,q.u.e,d])}
    if(m){const u=s.on;peta.get(w).push(u.ls!=null?[u.ls,u.le,m]:[u.s,u.e,m])}}));
  return r.words.map(w=>({w,html:potong(w.raw,peta.get(w))}))};
const kelas=s=>s.muq?(s.rule==='lazim'?'lazim':''):(UTAMA.find(k=>s.rules.includes(k))||'');
const kataHTML=(teks,o,kunci)=>olah(teks,o).map(({w,html},i)=>`<button class="w${w.stop?' henti':''}" data-k="${kunci}" data-i="${i}"><span class="ar" lang="ar">${html}${w.sign}${w.sajda?'۩':''}</span><span class="sk">${w.syl.map(s=>`<span class="y ${kelas(s)}"><b lang="ar">${esc(s.ar)}</b><span>${esc(s.la)}</span></span>`).join('')}</span><span class="tr">${esc(w.tr)}${w.paus?'('+esc(w.paus)+')':w.link?'-':''}</span></button>`).join('');
const TEKS={}; // kunci -> {t,o,aud,tajuk}

const muqat=(s,a)=>a===1||(s===42&&a===2);
const ekor=h=>{const i=h.lastIndexOf('<button class="w');return h.slice(0,i)+'<span class="ekor">'+h.slice(i)}; // penanda ayat melekat pada perkataan akhir
/* satu ayat Quran */
const ayatHTML=(s,a,t,ms,x={})=>{const k=x.k||`${s}-${a}`,penuh=!x.petik;TEKS[k]={t,o:{muq:muqat(s,a)&&penuh},aud:penuh?`${s}:${a}`:null,s,a};
  const on=tanda.includes(`${s}:${a}`);
  return `<article class="ayat" id="${x.id||'a'+k}" data-aud="${penuh?s+':'+a:''}">${x.h?'':''}<div class="kata">${ekor(kataHTML(t,TEKS[k].o,k))}<button class="no" data-main="${penuh?s+':'+a:''}" aria-label="${penuh?'Dengar ':''}ayat ${a}">${Ornamen.ayat(a)}</button></span></div>${tet.sambung&&!x.doa?'':`
  <p class="ms">${esc(ms)}${/۩/.test(t)?' <span class="sajda">Ayat sajdah</span>':''}</p>${x.nota?`<p class="nota">${esc(x.nota)}</p>`:''}
  <div class="alat">${x.n?kiraHTML(x.n):''}${penuh?`<button data-main="${s}:${a}">Dengar</button>`:''}<button data-tafsir="${s}:${a}">Tafsir</button>${x.doa?'':`<button data-tanda="${s}:${a}" class="${on?'on':''}" aria-pressed="${on}">${on?'Ditanda':'Tanda'}</button>`}</div>`}</article>`};
const kiraHTML=n=>`<button class="kira" data-n="${n}" data-c="0">0 / ${n} kali</button>`;

/* ---------- indeks ---------- */
const WEBSITE=document.documentElement.dataset.web==='ya';
const PASANG=`<h2 style="font-size:32px" id="pasang">Pasang di telefon</h2><div class="pasang"><section><h3>Android</h3><p>Muat turun fail, buka fail itu, kemudian tekan Pasang. Jika diminta, benarkan pemasangan daripada pelayar anda. Android 8 ke atas.</p><a class="btn" href="Tartila.apk" download>Muat turun Tartila.apk</a></section><section><h3>iPhone</h3><p>Buka laman ini dalam Safari. Tekan butang Kongsi, pilih “Tambah ke Skrin Utama”, kemudian tekan Tambah.</p></section></div>`;
let tabKini='surah';
const pautan=(h,n,a,b,c)=>`<li><a href="#${h}">${Ornamen.bintang(n)}<span><strong>${esc(a)}</strong><small>${esc(b)}</small></span><span class="ar" lang="ar">${esc(c)}</span></a></li>`;
const barisSurah=s=>{const x=IDX.surah[s-1];return pautan('surah-'+s,s,x[1],`${x[2]} · ${x[3]} ayat`,x[0])};
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f'’‘`\-\s]/g,'').toLowerCase().replace(/kh/g,'h').replace(/(.)\1/g,'$1');
function senarai(){const q=($('#cari')?.value||'').trim(),L=$('#senarai');if(!L)return;let h='';
  const m=q.match(/^(\d{1,3})\s*[:.\s]\s*(\d{1,3})$/);
  if(m&&IDX.surah[m[1]-1]&&+m[2]>=1&&+m[2]<=IDX.surah[m[1]-1][3]) h=pautan(`surah-${+m[1]}-${+m[2]}`,+m[1],`${nama(+m[1])} ayat ${+m[2]}`,'Buka terus ayat ini',IDX.surah[m[1]-1][0]);
  else if(q){const n=norm(q);IDX.surah.forEach((x,i)=>{if(String(i+1)===q||norm(x[1]).includes(n)||norm(x[2]).includes(n)||x[0].includes(q))h+=barisSurah(i+1)});
    BACAAN.forEach(k=>k.item.forEach((it,i)=>{if(norm(it.t).includes(n)||norm(k.nama).includes(n))h+=pautan('doa-'+it.id,i+1,it.t,k.nama,'')}))}
  if(q&&!m&&Q&&q.length>2){const n=q.toLowerCase(),R=[];Q.some((D,i)=>D.some((v,a)=>{if(v[1].toLowerCase().includes(n))R.push([i+1,a+1,v[1]]);return R.length>=60}));
    if(R.length)h+=`<li class="kosong" style="grid-column:1/-1;padding:16px 0 4px"><strong style="display:inline">${R.length>=60?'60 ayat pertama':R.length+' ayat'}</strong> dengan “${esc(q)}” dalam terjemahan</li>`+R.map(([s,a,x])=>{const i=x.toLowerCase().indexOf(n),p=Math.max(0,i-36);return pautan(`surah-${s}-${a}`,s,`${nama(s)} ayat ${a}`,(p?'…':'')+x.slice(p,i+60)+'…','')}).join('')}
  if(q);
  else if(tabKini==='surah') h=IDX.surah.map((_,i)=>barisSurah(i+1)).join('');
  else if(tabKini==='juzuk') h=IDX.juz.map(([s,a],i)=>pautan(`surah-${s}-${a}`,i+1,`Juzuk ${i+1}`,`${nama(s)} ayat ${a}`,IDX.surah[s-1][0])).join('');
  else h=tanda.map(t=>{const[s,a]=t.split(':');return pautan(`surah-${s}-${a}`,+s,`${nama(+s)} ayat ${a}`,'Penanda',IDX.surah[s-1][0])}).join('');
  L.innerHTML=h||`<li class="kosong">${q?'Tiada padanan. Cuba nama surah, maksud, atau 2:255.':'Belum ada penanda. Tekan “Tanda” di bawah mana-mana ayat.'}</li>`;
  document.querySelectorAll('.tab button').forEach(b=>b.setAttribute('aria-selected',!q&&b.dataset.tab===tabKini));}
function halIndeks(){
  document.title='Tartila';
  const rak=[['surah-36','Yasin','Surah penuh, 83 ayat','يٰسۤ'],...BACAAN.map(k=>['bacaan-'+k.id,k.nama,k.ket,k.arab]),['surah-67','Al-Mulk','Amalan sebelum tidur','الْمُلْك'],['surah-18','Al-Kahfi','Amalan hari Jumaat','الْكَهْف']];
  app.innerHTML=`<section class="kulit">${Ornamen.mandala()}<div><p class="ar" lang="ar">وَرَتِّلِ الْقُرْاٰنَ تَرْتِيْلًا</p><h1>Tartila</h1><p>Al-Quran, tahlil dan doa</p><nav>${akhir?`<a class="btn" href="#surah-${akhir[0]}-${akhir[1]}">Sambung ${esc(nama(akhir[0]))}, ayat ${akhir[1]}</a><a class="btn b2" href="#surah-36">Baca Yasin</a>`:'<a class="btn" href="#surah-36">Baca Yasin</a><a class="btn b2" href="#surah-1">Mula Al-Fatihah</a>'}${WEBSITE?'<a class="btn b2" href="Tartila.apk" download>Muat turun APK Android</a>':''}</nav></div></section>
  <div class="lembar"><h2 style="font-size:32px">Bacaan pilihan</h2><div class="rak">${rak.map(r=>`<a href="#${r[0]}"><span><strong>${esc(r[1])}</strong><small>${esc(r[2])}</small></span><span class="ar" lang="ar">${r[3]}</span></a>`).join('')}</div>${WEBSITE?PASANG:''}
  <div class="cari"><h2>Isi kandungan</h2><input id="cari" type="search" placeholder="Surah, doa, 2:255 atau perkataan" aria-label="Cari surah, doa atau nombor ayat"></div>
  <div class="tab" role="tablist">${[['surah','Surah'],['juzuk','Juzuk'],['tanda','Penanda']].map(t=>`<button role="tab" data-tab="${t[0]}">${t[1]}</button>`).join('')}</div><ol class="senarai" id="senarai"></ol>
  <p class="nota" style="margin-top:28px">Teks Arab dan tafsir: Kementerian Agama RI melalui equran.id; tafsir disesuaikan ke bahasa Melayu. Terjemahan Melayu: Abdullah Muhammad Basmeih melalui tanzil.net. Audio: Syeikh Mishary Rashid Alafasy melalui everyayah.com. Rumi hanyalah panduan; sebutan yang tepat dipelajari secara talaqqi dengan guru.</p></div>`;
  senarai();}

/* ---------- pembaca ---------- */
const bar=(t,pilih='')=>`<div class="bar"><a href="#indeks" aria-label="Kembali ke isi kandungan">Indeks</a><h1>${esc(t)}</h1>${pilih}<button id="btetapan" aria-label="Paparan dan panduan tajwid">Paparan</button></div>`;
const kepalaHTML=(ar,rumi,ki,ka)=>`<div class="kepala">${Ornamen.kepala()}<div><span class="ar" lang="ar">${esc(ar)}</span><small>${esc(rumi)}</small></div><i><b>${ki[0]}</b>${ki[1]}</i><i><b>${ka[0]}</b>${ka[1]}</i></div>`;
let lihat,versi=0;
async function halSurah(s,a){
  const v=++versi,x=IDX.surah[s-1],n=x[3];document.title=`${x[1]} · Tartila`;
  app.innerHTML=bar(x[1],`<select id="keayat" aria-label="Pergi ke ayat"><option value="">Ayat</option>${Array.from({length:n},(_,i)=>`<option>${i+1}</option>`).join('')}</select>`)+'<div id="kitab"><div class="muka"><p class="intro" style="padding:80px 0">Membuka surah…</p></div></div>';
  let D;try{D=await quran(s)}catch{if(v===versi)$('#kitab').innerHTML='<div class="muka"><p class="intro" style="padding:60px 0">Surah tidak dapat dimuatkan. Semak sambungan internet, kemudian <a href="#indeks">kembali ke indeks</a> dan cuba lagi.</p></div>';return}
  if(v!==versi)return;
  const br=[[1,x[5]],...x[6]],muka=br.map(([m,p],i)=>({m,p,t:i+1<br.length?br[i+1][0]-1:n}));
  const lp=s>1?s-1:0,ln=s<114?s+1:0;
  $('#kitab').className=tet.sambung?'sambung':'';
  $('#kitab').innerHTML=muka.map((m,i)=>`<section class="muka" data-m="${i}"><header><span>Juzuk ${juzBagi(s,m.m)}</span><span>${esc(x[1])}</span></header><div class="isi">${i?'':kepalaHTML('سُوْرَةُ '+x[0],`${x[1]} · ${x[2]}`,[s,'surah'],[n,'ayat'])}<div class="aliran" style="min-height:${Math.round(D.slice(m.m-1,m.t).reduce((z,r)=>z+r[0].length*3.4+110,0))}px"></div></div><footer>${m.p}</footer></section>`).join('')+`<nav class="hala">${lp?`<a class="btn b2" href="#surah-${lp}">Sebelum: ${esc(nama(lp))}</a>`:'<span></span>'}${ln?`<a class="btn" href="#surah-${ln}">Seterusnya: ${esc(nama(ln))}</a>`:''}</nav>`;
  const isi=el=>{const m=muka[el.dataset.m],c=$('.aliran',el);if(c.dataset.ok)return;c.dataset.ok=1;c.style.minHeight='';
    let h='';if(m.m===1&&s!==1&&s!==9){TEKS['b']={t:'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',o:{},aud:null};h=`<div class="ayat"><div class="kata" style="justify-content:center">${kataHTML(TEKS.b.t,{},'b')}</div></div>`}
    for(let i=m.m;i<=m.t;i++)h+=ayatHTML(s,i,D[i-1][0],D[i-1][1]);c.innerHTML=h;tandaMain()};
  const io=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){isi(e.target);io.unobserve(e.target)}}),{rootMargin:'1400px 0px'});
  const kesan=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting&&e.target.dataset.m){const y=[...e.target.querySelectorAll('.ayat[data-aud]')].find(q=>(q.querySelector('.w')||q).getBoundingClientRect().bottom>120&&q.dataset.aud);if(y){akhir=y.dataset.aud.split(':').map(Number);simpan('akhir',akhir)}}}),{threshold:[0,.1,.25,.5,.75,.9]});
  lihat?.();lihat=()=>{io.disconnect();kesan.disconnect()};
  const M=[...document.querySelectorAll('.muka')];
  const pergi=a=>{const i=muka.findIndex(m=>a>=m.m&&a<=m.t);if(i<0)return;isi(M[i]);if(M[i+1])isi(M[i+1]);const f=()=>$(tet.sambung?`#a${s}-${a} .w`:`#a${s}-${a}`)?.scrollIntoView({behavior:'instant',block:'start'});f();requestAnimationFrame(()=>requestAnimationFrame(f))};
  pergiAyat=pergi;akhir=[s,a||1];simpan('akhir',akhir);
  if(a>1)pergi(a);else{scrollTo({top:0,behavior:'instant'});isi(M[0])}
  M.forEach(m=>{io.observe(m);kesan.observe(m)});
  modDoa=false;kiniI=-1;senaraiMain=Array.from({length:n},(_,i)=>`${s}:${i+1}`);
  $('#keayat').onchange=e=>{if(e.target.value)pergi(+e.target.value);e.target.value=''};
}
let pergiAyat=()=>{},senaraiMain=[];

function halSenarai(id){lihat?.();versi++;scrollTo({top:0,behavior:'instant'});
  const k=BACAAN.find(b=>b.id===id);if(!k)return halIndeks();
  if(k.item.length===1)return halDoa(k.item[0].id);
  document.title=k.nama+' · Tartila';
  app.innerHTML=bar(k.nama)+`<div class="lembar"><h2 style="font-size:32px">${esc(k.nama)}</h2><ol class="senarai" style="border-top:3px solid var(--emas);margin-top:14px">${k.item.map((it,i)=>pautan('doa-'+it.id,i+1,it.t,it.sumber||k.ket,'')).join('')}</ol></div>`}

const nfc=s=>s.normalize('NFC');
async function halDoa(id){
  const v=++versi;lihat?.();let K,it;BACAAN.forEach(k=>k.item.forEach(z=>{if(z.id===id){K=k;it=z}}));if(!it)return halIndeks();
  document.title=it.t+' · Tartila';app.innerHTML=bar(it.t)+'<div id="kitab"><div class="muka"><p class="intro" style="padding:80px 0">Membuka…</p></div></div>';scrollTo({top:0,behavior:'instant'});
  const S=[...new Set(it.seg.filter(g=>g.q).map(g=>+g.q.split(':')[0]))];
  try{await Promise.all(S.map(quran))}catch{if(v===versi)$('.intro').textContent='Bacaan tidak dapat dimuatkan. Semak sambungan internet dan cuba lagi.';return}
  let no=0;const main=[],h=[];
  for(const [gi,g] of it.seg.entries()){let b=g.h?`<h3 class="bahagian">${esc(g.h)}</h3>`:'';
    if(g.q){const [s,r]=g.q.split(':'),[a,z]=r.split('-').map(Number),D=await quran(+s);
      for(let i=a;i<=(z||a);i++){let t=D[i-1][0],petik=false;if(g.dari){t=nfc(t);const j=t.indexOf(nfc(g.dari));if(j>0){t=t.slice(j);petik=true}if(g.ganti)t=t.replace(nfc(g.ganti[0]),nfc(g.ganti[1]))}
        if(!petik)main.push(`${s}:${i}`);
        b+=ayatHTML(+s,i,t,g.ms||D[i-1][1],{k:`d${gi}-${i}`,petik,doa:true,n:i===(z||a)?g.n:0,nota:i===(z||a)?g.nota:''})}
      b+=''}
    else{const k='d'+gi;TEKS[k]={t:g.ar,o:{},aud:g.aud};if(g.aud)main.push(g.aud);
      b+=`<article class="ayat" data-aud="${g.aud||''}"><div class="kata">${kataHTML(g.ar,{},k)}</div><p class="ms">${esc(g.ms)}</p>${g.nota?`<p class="nota">${esc(g.nota)}</p>`:''}${g.n||g.aud?`<div class="alat">${g.n?kiraHTML(g.n):''}${g.aud?`<button data-main="${g.aud}">Dengar</button>`:''}</div>`:''}</article>`}
    h.push(b)}
  if(v!==versi)return;
  const L=K.item,i=L.indexOf(it);
  $('#kitab').className='';$('#kitab').innerHTML=`<section class="muka"><header><span>${esc(K.nama)}</span><span>${esc(it.t)}</span></header><div class="isi">${kepalaHTML(K.arab,it.t,['ke-'+(i+1),'bacaan'],[it.seg.length,'bahagian'])}${it.d||it.sumber?`<div class="intro">${it.d?`<p>${esc(it.d)}</p>`:''}${it.sumber?`<p class="nota">Sumber: ${esc(it.sumber)}</p>`:''}</div>`:''}<div class="aliran">${h.join('')}</div></div><footer>${esc(it.t)}</footer></section><nav class="hala">${L[i-1]?`<a class="btn b2" href="#doa-${L[i-1].id}">Sebelum: ${esc(L[i-1].t)}</a>`:'<span></span>'}${L[i+1]?`<a class="btn" href="#doa-${L[i+1].id}">Seterusnya: ${esc(L[i+1].t)}</a>`:''}</nav>`;
  modDoa=true;kiniI=-1;senaraiMain=main;pergiAyat=()=>{};tandaMain();
}

/* ---------- audio: rakaman setiap ayat, dipotong daripada fail pek ---------- */
const bunyi=new Audio();let kini=null,kiniI=-1,modDoa=false,ulang=1,sisa=1,laju=1,urlKini='',nomborMain=0,ralat='';
const pek={};let sedia;
const sediaAudio=()=>sedia||(sedia=muat('audio/indeks.json').then(d=>{const off=[];let p=0,o=0;d.saiz.forEach((z,i)=>{if(d.pecah[p+1]===i){p++;o=0}off.push([p,o,z]);o+=z});return off}));
const global=k=>{const[s,a]=k.split(':').map(Number);return mula[s-1]+a-1};
const ayatBunyi={}; // ambil bahagian ayat sahaja (Range); jika pelayan beri fail penuh, simpan pek itu
const APK=location.hostname==='appassets.androidplatform.net'; // dalam apps Android, audio datang dari storan telefon
const kunci=g=>{let s=1;while(mula[s]<=g)s++;return String(s).padStart(3,'0')+String(g-mula[s-1]+1).padStart(3,'0')};
const WEB=document.documentElement.dataset.web==='ya'; // laman web awam: audio terus daripada everyayah.com
const ambilAyat=async g=>{
  if(WEB)return ayatBunyi[g]||(ayatBunyi[g]=fetch(`https://everyayah.com/data/Alafasy_64kbps/${kunci(g)}.mp3`).then(r=>{if(!r.ok)throw Error('audio');return r.arrayBuffer()}).catch(e=>{delete ayatBunyi[g];throw e}));
  if(APK)return ayatBunyi[g]||(ayatBunyi[g]=fetch(`qari/${kunci(g)}.mp3`).then(r=>{if(!r.ok)throw Error('luar talian');return r.arrayBuffer()}).catch(e=>{delete ayatBunyi[g];throw e}));
  const off=await sediaAudio(),[p,o,z]=off[g];
  if(pek[p]){const b=await pek[p];return b.slice(o,o+z)}
  return ayatBunyi[g]||(ayatBunyi[g]=fetch(`audio/a${String(p).padStart(3,'0')}.mp3`,{headers:{Range:`bytes=${o}-${o+z-1}`}}).then(async r=>{if(!r.ok)throw Error(r.status);const b=await r.arrayBuffer();if(b.byteLength===z)return b;if(b.byteLength>=o+z){const K=Object.keys(pek);if(K.length>4)delete pek[K[0]];pek[p]=Promise.resolve(b);delete ayatBunyi[g];return b.slice(o,o+z)}throw Error('saiz')}).catch(e=>{delete ayatBunyi[g];throw e}))};
async function klip(k){const g=global(k),b=await ambilAyat(g);const K=Object.keys(ayatBunyi);if(K.length>40)delete ayatBunyi[K[0]];const n=senaraiMain[kiniI+1];if(n)ambilAyat(global(n)).catch(()=>{});return new Blob([b],{type:'audio/mpeg'})}
async function dengar(k,ikut=true,i=senaraiMain.indexOf(k)){const n=++nomborMain;sisa=ulang;kini=k;kiniI=i;ralat='';lukisMain(true);tandaMain(ikut);
  try{const b=await klip(k);if(n!==nomborMain)return;if(urlKini)URL.revokeObjectURL(urlKini);bunyi.src=urlKini=URL.createObjectURL(b);bunyi.playbackRate=laju;await bunyi.play();lukisMain()}
  catch(e){if(n!==nomborMain)return;ralat=e.name==='NotAllowedError'?'Tekan ▶ untuk mula':APK?'Perlu internet untuk ayat ini':'Audio tidak dapat dimuatkan. Cuba lagi.';lukisMain()}}
bunyi.onended=()=>{if(--sisa>0||ulang===Infinity){bunyi.currentTime=0;bunyi.play();lukisMain();return}langkah(1)};
bunyi.onplay=bunyi.onpause=()=>lukisMain();
const langkah=d=>{const i=senaraiMain[kiniI]===kini?kiniI:-1,k=senaraiMain[i+d];if(i>=0&&k)dengar(k,true,i+d);else if(d>0){bunyi.pause();lukisMain()}};
const IK={p:'<svg viewBox="0 0 24 24"><path d="M6 3l15 9-15 9z"/></svg>',j:'<svg viewBox="0 0 24 24"><path d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg>',l:'<svg viewBox="0 0 24 24"><path d="M20 3L8 12l12 9zM4 3h3v18H4z"/></svg>',r:'<svg viewBox="0 0 24 24"><path d="M4 3l12 9-12 9zM17 3h3v18h-3z"/></svg>'};
function lukisMain(tunggu){if(!kini){pemain.hidden=true;return}const[s,a]=kini.split(':');pemain.hidden=false;
  pemain.innerHTML=`<p>${esc(nama(+s))}, ayat ${a}<small>${esc(ralat||(tunggu?'Memuatkan audio…':'Mishary Alafasy'))}</small></p><button data-p="l" aria-label="Ayat sebelum">${IK.l}</button><button class="utama" data-p="p" aria-label="${bunyi.paused?'Main':'Jeda'}">${bunyi.paused?IK.p:IK.j}</button><button data-p="r" aria-label="Ayat seterusnya">${IK.r}</button><button data-p="u" class="kecil">Ulang<br>${ulang===Infinity?'∞':ulang+'×'}</button><button data-p="s" class="kecil">Laju<br>${laju}</button><button data-p="x" aria-label="Tutup pemain">✕</button>`}
function tandaMain(ikut){document.querySelectorAll('.ayat.main').forEach(e=>e.classList.remove('main'));if(!kini)return;
  const semua=()=>document.querySelectorAll('.ayat[data-aud]:not([data-aud=""])');let e=modDoa?(senaraiMain[kiniI]===kini?semua()[kiniI]:null):$(`.ayat[data-aud="${kini}"]`);if(!e&&ikut&&!modDoa){pergiAyat(+kini.split(':')[1]);e=$(`.ayat[data-aud="${kini}"]`)}
  if(e){e.classList.add('main');if(ikut){const t=e.querySelector('.w')||e,b=t.getBoundingClientRect();if(b.top<70||b.top>innerHeight*.6)scrollBy({top:b.top-90})}}}
pemain.onclick=e=>{const p=e.target.closest('[data-p]')?.dataset.p;if(!p)return;
  if(p==='p'){if(!bunyi.paused)bunyi.pause();else if(bunyi.src&&!ralat)bunyi.play().catch(()=>{});else dengar(kini)}
  if(p==='l')langkah(-1);if(p==='r')langkah(1);
  if(p==='u'){ulang=({1:3,3:5,5:Infinity})[ulang]||1;sisa=ulang;lukisMain()}
  if(p==='s'){laju=({1:.75,.75:.6,.6:1.25})[laju]||1;bunyi.playbackRate=laju;lukisMain()}
  if(p==='x'){nomborMain++;bunyi.pause();kini=null;lukisMain();tandaMain()}};

/* ---------- panel ---------- */
const buka=(t,h)=>{$('#ptajuk').textContent=t;$('#pisi').innerHTML=h;if(!panel.open)panel.showModal();panel.scrollTop=0};
$('#ptutup').onclick=()=>panel.close();panel.onclick=e=>{if(e.target===panel)panel.close()};
function panelKata(k,i){const T=TEKS[k];if(!T)return;const w=Tajwid.analyse(T.t,T.o).words[i];
  buka('Cara sebut',`<p class="ar" lang="ar" style="font-size:52px;line-height:1.7;margin:0;text-align:center">${esc(w.raw+w.sign)}</p>${w.syl.map(s=>{const r=s.muq?[s.rule==='lazim'?'lazim':'mad',s.extra==='idghamMim'?'idghamM':s.extra==='idgham'?'idghamG':s.extra].filter(x=>HUKUM[x]&&(s.len||x!=='mad')):s.rules;return `<div class="sebut"><b class="${kelas(s)}" lang="ar">${esc(s.ar)}</b><div><strong>${esc(s.la)}</strong>${r.map(x=>HUKUM[x]?`<p><strong style="font-size:16px" class="${x}">${HUKUM[x][0]}.</strong> ${HUKUM[x][1]}</p>`:'').join('')||'<p>Dibaca pendek, 1 harakat.</p>'}</div></div>`}).join('')}
  ${w.stop?'<p class="nota">Suku kata akhir dibaca dalam keadaan berhenti (waqaf).</p>':''}<div class="alat">${T.aud?`<button data-main="${T.aud}">Dengar ayat</button>`:''}${T.s?`<button data-tafsir="${T.s}:${T.a}">Tafsir ayat</button>`:''}${T.aud&&T.s?`<button data-tanda="${T.aud}">Tanda ayat</button>`:''}</div>`)}
async function panelTafsir(k){const[s,a]=k.split(':').map(Number);buka(`${nama(s)}, ayat ${a}`,'<p>Memuatkan tafsir…</p>');const t=$('#ptajuk').textContent;
  try{const[D,F]=await Promise.all([quran(s),tafsir(s)]);if($('#ptajuk').textContent!==t)return;
  $('#pisi').innerHTML=`<div class="tafsir"><p class="ar" lang="ar" style="font-size:32px;line-height:1.95;max-width:none">${esc(D[a-1][0])}</p><h3>Terjemahan (Tafsir Pimpinan Ar-Rahman)</h3><p>${esc(D[a-1][1])}</p><h3>Tafsir</h3><p class="nota">Sumber: Tafsir Kementerian Agama RI, disesuaikan ke bahasa Melayu secara automatik. Untuk rujukan hukum, semak dengan guru atau kitab asal.</p>${F[a-1].split('\n').filter(p=>p.trim()).map(p=>`<p dir="auto"${/^[\s\u0600-\u06ff\u0750-\u08ff()0-9.,:;،]+$/.test(p)?' class="ar" lang="ar"':''}>${esc(p)}</p>`).join('')}</div><div class="alat">${a>1?`<button data-tafsir="${s}:${a-1}">Ayat sebelum</button>`:''}${a<D.length?`<button data-tafsir="${s}:${a+1}">Ayat seterusnya</button>`:''}</div>`}
  catch{$('#pisi').innerHTML='<p>Tafsir tidak dapat dimuatkan. Semak sambungan internet dan cuba lagi.</p>'}}
function panelTetapan(){buka('Paparan dan panduan',`<label class="set"><span>Saiz huruf</span><input type="range" id="t-uk" min=".75" max="1.6" step=".05" value="${tet.uk}"></label>${TET.map(t=>`<label class="set"><span>${t[1]}</span><input type="checkbox" id="t-${t[0]}" ${tet[t[0]]?'checked':''}></label>`).join('')}
  <h3>Warna dan hukum tajwid</h3><p>Tekan mana-mana perkataan untuk melihat hukumnya. Garis emas di hujung perkataan ialah tempat berhenti: bacaan rumi di situ ditulis dalam keadaan waqaf.</p><dl class="hk">${UTAMA.map(k=>`<dt class="${k}"><span class="ar" lang="ar">${HUKUM[k][2]}</span></dt><dd><strong class="${k}">${HUKUM[k][0]}.</strong> ${HUKUM[k][1]}</dd>`).join('')}</dl>
  <h3>Huruf rumi</h3><p>a = 1 harakat, aa = 2, aaaa = 4, aaaaaa = 6. H besar = ه, h = ح, kh = خ, ts = ث, dz = ذ, sy = ش, sh = ص, dh = ض, th = ط, zh = ظ, ‘ = ع, ’ = ء, gh = غ, q = ق.</p>
  <h3>Tanda waqaf</h3><dl class="hk">${WAQAF.map(w=>`<dt class="ar" lang="ar">ـ${w[0]}</dt><dd>${w[1]}</dd>`).join('')}</dl>`)}
panel.addEventListener('input',e=>{const k=e.target.id?.slice(2);if(!e.target.id?.startsWith('t-'))return;tet[k]=k==='uk'?+e.target.value:e.target.checked;simpan('tetapan',tet);pakai();if(k==='sambung')laluan()});

/* ---------- klik ---------- */
document.addEventListener('click',e=>{const t=e.target.closest('button,[data-tab]');if(!t)return;const d=t.dataset;
  if(d.main){if(panel.open)panel.close();const A=t.closest('.ayat'),i=modDoa&&A?[...document.querySelectorAll('.ayat[data-aud]:not([data-aud=""])')].indexOf(A):senaraiMain.indexOf(d.main);dengar(d.main,false,i)}
  else if(d.tafsir)panelTafsir(d.tafsir);
  else if(d.tanda){const on=tanda.includes(d.tanda);tanda=on?tanda.filter(x=>x!==d.tanda):[...tanda,d.tanda];simpan('tanda',tanda);document.querySelectorAll(`[data-tanda="${d.tanda}"]`).forEach(b=>{b.classList.toggle('on',!on);b.setAttribute('aria-pressed',!on);b.textContent=on?'Tanda':'Ditanda'})}
  else if(d.n){const n=+d.n,c=+d.c>=n?0:+d.c+1;d.c=c;t.textContent=c>=n?`Selesai ${n} kali`:`${c} / ${n} kali`;t.classList.toggle('siap',c>=n)}
  else if(d.k)panelKata(d.k,+d.i);
  else if(d.tab){tabKini=d.tab;$('#cari').value='';senarai()}
  else if(t.id==='btetapan')panelTetapan()});
app.addEventListener('input',e=>{if(e.target.id==='cari')senarai()});

/* ---------- laluan ---------- */
function laluan(){const h=decodeURIComponent(location.hash.slice(1));let m;
  if(m=h.match(/^surah-(\d+)(?:-(\d+))?$/)){const s=+m[1];if(IDX.surah[s-1])return halSurah(s,Math.min(+m[2]||1,IDX.surah[s-1][3]))}
  if(m=h.match(/^bacaan-(.+)$/))return halSenarai(m[1]);
  if(m=h.match(/^doa-(.+)$/))return halDoa(BACAAN.some(k=>k.item.some(i=>i.id===m[1]))?m[1]:h);
  lihat?.();versi++;halIndeks();scrollTo({top:0,behavior:'instant'})}
addEventListener('hashchange',laluan);
muat('data/indeks.json').then(d=>{IDX=d;d.surah.forEach((x,i)=>mula[i+1]=mula[i]+x[3]);muat('data/quran.json').then(q=>{Q=q;if($('#cari')?.value)senarai()}).catch(()=>{});laluan()}).catch(()=>{app.innerHTML='<p style="color:#fff3cd;padding:30vh 20px;text-align:center">Data tidak dapat dimuatkan. Semak sambungan internet, kemudian muat semula halaman.</p>'});
}
