const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const R=path.join(__dirname,'../app'),M={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.mp3':'audio/mpeg','.woff2':'font/woff2','.svg':'image/svg+xml'};
http.createServer((q,s)=>{const f=path.join(R,decodeURIComponent(q.url.split('?')[0].replace(/\/$/,'/index.html')));fs.readFile(f,(e,b)=>{if(e){s.writeHead(404);s.end()}else{s.writeHead(200,{'content-type':M[path.extname(f)]||'text/plain'});s.end(b)}})}).listen(8123,async()=>{
const b=await chromium.launch();const OUT='/tmp/claude-0/s/586709570727/scratchpad/';
for(const [n,w,h,hash,dark,act] of JSON.parse(process.argv[2])){const c=await b.newContext({viewport:{width:w,height:h},colorScheme:dark?'dark':'light'});const p=await c.newPage();p.on('pageerror',e=>console.log(n,'ERR',e.message));p.on('console',m=>m.type()==='error'&&console.log(n,m.text()));
 await p.goto('http://localhost:8123/#'+hash);await p.waitForTimeout(1500);if(act)console.log(n,await p.evaluate(act));await p.waitForTimeout(900);console.log(n,'lebar',await p.evaluate(()=>document.documentElement.scrollWidth+'/'+innerWidth));await p.screenshot({path:OUT+n+'.png'});await c.close()}
await b.close();process.exit()});
