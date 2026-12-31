#!/bin/bash
# Sediakan laman GitHub Pages dalam repo: docs/ = laman, android/ dan tools/ = sumber (tanpa kunci)
set -e
P=/home/user/tartila; R=${1:-/home/user/tartila-web}; mkdir -p $R/docs
rm -rf $R/docs/* $R/android $R/tools
cp -r $P/android/keluar/assets/www/* $R/docs/; cp $P/Tartila.apk $R/docs/; cp $P/android/sw.js $R/docs/; cp $P/android/ikon/*.png $R/docs/
touch $R/docs/.nojekyll
python3 - $R/docs <<'Q'
import sys,json,hashlib,os
d=sys.argv[1];p=d+'/index.html';t=open(p).read()
t=t.replace('<html lang="ms">','<html lang="ms" data-web="ya">').replace('<link rel="manifest"','<meta name="description" content="Baca Al-Quran, tahlil dan doa dengan suku kata rumi, warna tajwid, audio, terjemahan dan tafsir Melayu.">\n<meta name="theme-color" content="#8d1723">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="Tartila">\n<link rel="apple-touch-icon" href="ikon-180.png">\n<link rel="icon" href="ikon.svg">\n<link rel="manifest"',1)
t=t.replace('</body>',"<script>if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})</script>\n</body>");assert 'data-web' in t and 'sw.js' in t
open(p,'w').write(t)
m=json.load(open(d+'/manifest.webmanifest'));m['icons']=[{"src":f"ikon-{n}.png","sizes":f"{n}x{n}","type":"image/png","purpose":"any maskable"} for n in(192,512)];json.dump(m,open(d+'/manifest.webmanifest','w'),ensure_ascii=False,indent=1)
h=hashlib.sha1()
for f in sorted(os.listdir(d)):
    if os.path.isfile(d+'/'+f) and f!='sw.js': h.update(open(d+'/'+f,'rb').read())
s=open(d+'/sw.js').read().replace('VERSI',h.hexdigest()[:10]);open(d+'/sw.js','w').write(s)
Q
mkdir -p $R/android $R/tools
cp -r $P/android/{AndroidManifest.xml,bina.sh,web.sh,sw.js,ikon.js,uji.js,java,res} $R/android/; cp $P/tools/*.{py,js,json} $R/tools/
printf 'kunci.*\n*.jks\n*.keystore\nkeluar/\nnode_modules/\n__pycache__/\n' > $R/.gitignore
