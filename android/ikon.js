const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const s=fs.readFileSync('../app/ikon.svg','utf8');
const g=async(svg,n,f,t)=>{const p=await b.newPage({viewport:{width:n,height:n}});await p.setContent(`<body style="margin:0;background:transparent"><div style="width:${n}px;height:${n}px">${svg.replace('<svg ',`<svg width="${n}" height="${n}" `)}</div>`);await p.screenshot({path:f,omitBackground:t});await p.close()};
await g(s,192,'res/mipmap-xxxhdpi/ikon.png',false);
const d=s.replace(/<rect[^>]*\/>/,'').replace('viewBox="0 0 512 512"','viewBox="-128 -128 768 768"');await g(d,432,'res/drawable-nodpi/ikon_depan.png',true);await b.close()})();
