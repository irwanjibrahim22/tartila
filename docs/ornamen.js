/* Corak hiasan mushaf: dilukis sebagai SVG, tiada fail gambar. */
window.Ornamen=(()=>{
const C={biru:'#103a66',biru2:'#1b5a8f',emas:'#d2a740',emas2:'#f1d88a',merah:'#a51f2d',firus:'#2a9d8f',putih:'#fbf3dc',gelap:'#0a2443'};
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const bunga=(x,y,r,n,a,b)=>`<g transform="translate(${x} ${y})">${rep(n,i=>`<path d="M0 0C${r*.42} ${-r*.35} ${r*.36} ${-r*.85} 0 ${-r}C${-r*.36} ${-r*.85} ${-r*.42} ${-r*.35} 0 0Z" fill="${a}" stroke="${C.emas2}" stroke-width="${r*.05}" transform="rotate(${i*360/n})"/>`)}<circle r="${r*.3}" fill="${b}" stroke="${C.emas}" stroke-width="${r*.09}"/><circle r="${r*.1}" fill="${C.putih}"/></g>`;
const daun=(x,y,r,s,f)=>`<path d="M0 0C${7*s} ${-9*s} ${17*s} ${-8*s} ${22*s} 0C${15*s} ${5*s} ${6*s} ${6*s} 0 0Z" fill="${f}" stroke="${C.emas}" stroke-width=".8" transform="translate(${x} ${y}) rotate(${r})"/>`;
/* satu jubin tepi 100x100 yang bersambung kiri-kanan */
const tepi=`<rect width="100" height="100" fill="${C.biru}"/>
<path d="M0 50C12 14 38 14 50 50S88 86 100 50" fill="none" stroke="${C.emas}" stroke-width="3"/><path d="M0 50C12 86 38 86 50 50S88 14 100 50" fill="none" stroke="${C.emas}" stroke-width="3"/>
${daun(20,25,-150,.85,C.firus)}${daun(30,25,-30,.85,C.firus)}${daun(20,75,150,.85,C.firus)}${daun(30,75,30,.85,C.firus)}${daun(70,25,-150,.85,C.firus)}${daun(80,25,-30,.85,C.firus)}${daun(70,75,150,.85,C.firus)}${daun(80,75,30,.85,C.firus)}
${bunga(25,50,12,6,C.putih,C.merah)}${bunga(75,50,12,6,C.putih,C.merah)}${bunga(50,50,19,8,C.merah,C.emas)}${bunga(0,50,19,8,C.biru2,C.emas)}${bunga(100,50,19,8,C.biru2,C.emas)}
<path d="M0 3H100M0 97H100" stroke="${C.emas}" stroke-width="6"/><path d="M0 10H100M0 90H100" stroke="${C.emas2}" stroke-width="1.6"/>`;
const sudut=`<rect width="100" height="100" fill="${C.merah}"/><path d="M50 8 92 50 50 92 8 50Z" fill="${C.biru}" stroke="${C.emas}" stroke-width="3"/>${bunga(50,50,34,8,C.firus,C.merah)}${bunga(50,50,19,8,C.putih,C.emas)}
${[[14,14],[86,14],[14,86],[86,86]].map(p=>bunga(p[0],p[1],8,6,C.emas2,C.biru)).join('')}<path d="M3 3H97V97H3Z" fill="none" stroke="${C.emas}" stroke-width="6"/>`;
const uri=s=>'url("data:image/svg+xml,'+encodeURIComponent(s.replace(/\s+/g,' '))+'")';
const bingkai=uri(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<g transform="translate(100 0)">${tepi}</g><g transform="translate(100 200)">${tepi}</g><g transform="translate(100 100) rotate(90)">${tepi}</g><g transform="translate(300 100) rotate(90)">${tepi}</g>
${[[0,0],[200,0],[0,200],[200,200]].map(p=>`<g transform="translate(${p})">${sudut}</g>`).join('')}</svg>`);
/* kepala surah */
let uid=0;
const kepala=()=>{const id='k'+(++uid);return `<svg viewBox="0 0 480 116" aria-hidden="true"><defs><pattern id="${id}" width="58" height="58" patternUnits="userSpaceOnUse"><g transform="scale(.58)">${tepi.replace(/<path d="M0 3H100[\s\S]*$/,'')}</g></pattern></defs>
<rect x="2" y="2" width="476" height="112" fill="${C.emas}"/><rect x="6" y="6" width="468" height="104" fill="url(#${id})"/><rect x="9" y="9" width="462" height="98" fill="none" stroke="${C.emas2}" stroke-width="1.4"/>
<path d="M84 58C100 48 100 34 112 32C120 30 118 18 132 18H348C362 18 360 30 368 32C380 34 380 48 396 58C380 68 380 82 368 84C360 86 362 98 348 98H132C118 98 120 86 112 84C100 82 100 68 84 58Z" fill="${C.merah}" stroke="${C.emas}" stroke-width="4"/>
<path d="M98 58C110 49 110 40 120 38C128 36 126 25 137 25H343C354 25 352 36 360 38C370 40 370 49 382 58C370 67 370 76 360 78C352 80 354 91 343 91H137C126 91 128 80 120 78C110 76 110 67 98 58Z" fill="none" stroke="${C.emas2}" stroke-width="1.2"/>
${[45,435].map(x=>`<g transform="translate(${x} 58)">${rep(12,i=>`<circle cx="0" cy="-33" r="7" fill="${i%2?C.firus:C.merah}" stroke="${C.emas}" stroke-width="1.6" transform="rotate(${i*30})"/>`)}<circle r="32" fill="${C.gelap}" stroke="${C.emas}" stroke-width="3"/><circle r="27" fill="none" stroke="${C.emas2}" stroke-width="1"/></g>`).join('')}</svg>`};
/* penanda ayat */
const ayat=n=>`<svg viewBox="-24 -24 48 48" aria-hidden="true"><g stroke="${C.emas}" stroke-width="1.6">${rep(8,i=>`<circle cy="-18.5" r="4.6" fill="${i%2?C.merah:C.biru2}" transform="rotate(${i*45})"/>`)}<circle r="17.5" class="mk"/></g><circle r="14.6" fill="none" stroke="${C.emas}" stroke-width=".8"/><text y="1" text-anchor="middle" dominant-baseline="central" font-size="${n>99?14:n>9?17:19}">${String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])}</text></svg>`;
/* bintang nombor dalam indeks */
const bintang=n=>`<svg viewBox="-22 -22 44 44" aria-hidden="true"><path d="M-15-15H15V15H-15Z" class="b"/><path d="M-15-15H15V15H-15Z" class="b" transform="rotate(45)"/><circle r="13" class="c"/><text text-anchor="middle" dominant-baseline="central" font-size="${n>99?12:14}">${n}</text></svg>`;
/* bunga besar pada kulit kitab */
const mandala=()=>{const ring=(n,r,len,w,f,s,o=0)=>rep(n,i=>`<path d="M0 ${-r}C${w} ${-r-len*.3} ${w*.8} ${-r-len*.7} 0 ${-r-len}C${-w*.8} ${-r-len*.7} ${-w} ${-r-len*.3} 0 ${-r}Z" fill="${f}" stroke="${s}" stroke-width="2.2" transform="rotate(${i*360/n+o})"/>`);
const dots=(n,r,k,f)=>rep(n,i=>`<circle cy="${-r}" r="${k}" fill="${f}" transform="rotate(${i*360/n})"/>`);
return `<svg viewBox="-400 -400 800 800" aria-hidden="true">${ring(32,250,140,26,'#7d1420',C.emas,5.6)}${ring(32,250,118,20,C.merah,C.emas2)}${dots(32,378,4,C.emas2)}<circle r="254" fill="${C.gelap}" stroke="${C.emas}" stroke-width="5"/>${ring(24,170,78,20,C.firus,C.emas)}${ring(24,170,56,13,C.putih,C.emas,7.5)}${dots(24,246,3.4,C.emas2)}<circle r="176" fill="${C.merah}" stroke="${C.emas}" stroke-width="5"/>${ring(16,108,60,19,C.biru2,C.emas2)}${ring(16,108,42,12,C.emas,C.emas2,11.25)}<circle r="114" fill="${C.gelap}" stroke="${C.emas}" stroke-width="6"/><circle r="103" fill="none" stroke="${C.emas2}" stroke-width="1.6"/>${dots(40,108.5,1.7,C.putih)}<text y="14" text-anchor="middle" direction="rtl" font-size="64" fill="${C.emas2}" font-family="Amiri,Mushaf,serif" font-weight="700">تَرْتِيلًا</text></svg>`};
return{bingkai,kepala,ayat,bintang,mandala,jalur:uri(`<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">${tepi}</svg>`)};
})();
