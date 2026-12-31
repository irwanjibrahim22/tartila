const {chromium,devices}=require('playwright');const {execSync}=require('child_process');const fs=require('fs');
const D=fs.mkdtempSync('/tmp/claude-0/s/586709570727/scratchpad/apk');execSync(`unzip -q -o ${__dirname}/../Tartila.apk 'assets/*' -d ${D}`);
const M={html:'text/html',js:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',woff2:'font/woff2',webmanifest:'application/json'};
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['Pixel 7']});const sekat=[];let off=false;
await c.route('**/*',async r=>{const u=new URL(r.request().url());if(u.host!=='appassets.androidplatform.net'){sekat.push(u.host);return r.abort()}
 const p=u.pathname;if(p.startsWith('/qari/')){if(off)return r.fulfill({status:504});const f='/home/user/src-data/audio/raw/'+p.slice(6);return r.fulfill({status:200,contentType:'audio/mpeg',body:fs.readFileSync(f)})}
 const f=D+'/assets/www'+p;return fs.existsSync(f)?r.fulfill({status:200,contentType:M[f.split('.').pop()],body:fs.readFileSync(f)}):r.fulfill({status:404})});
const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('https://appassets.androidplatform.net/index.html');await p.waitForTimeout(900);console.log(await p.evaluate(()=>document.querySelectorAll('#senarai li').length+' surah; fon '+[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family).join(',')));
await p.screenshot({path:'/tmp/claude-0/s/586709570727/scratchpad/apk1.png'});
await p.tap('text=Baca Yasin');await p.waitForTimeout(700);await p.evaluate(()=>document.querySelector('#a36-2 .alat [data-main]').click());await p.waitForTimeout(900);
console.log(await p.evaluate(()=>document.querySelector('#main .utama').getAttribute('aria-label')+' '+document.querySelector('#main p').innerText));await p.screenshot({path:'/tmp/claude-0/s/586709570727/scratchpad/apk2.png'});
off=true;await p.evaluate(()=>document.querySelector('#a36-7 .alat [data-main]').click());await p.waitForTimeout(400);console.log('luar talian:',await p.evaluate(()=>document.querySelector('#main p').innerText));
await p.evaluate(()=>document.querySelector('#a36-7 [data-tafsir]').click());await p.waitForTimeout(500);console.log(await p.evaluate(()=>document.querySelector('.tafsir').innerText.length));
await p.evaluate(()=>{location.hash='surah-113-5'});await p.waitForTimeout(400);console.log('sekatan luar:',sekat.length,sekat.slice(0,3));await b.close();fs.rmSync(D,{recursive:true})})();
