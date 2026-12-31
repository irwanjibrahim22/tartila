#!/bin/bash
# Bina APK Tartila tanpa Gradle. Perlu: SDK (build-tools 35 + platform 35), JDK, node+playwright, fonttools.
set -eo pipefail
UJI=; [ "$1" = uji ] && UJI=--debug-mode
P=/home/user/tartila; S=/home/user/src-data/sdk; BT=$S/android-15; J=$S/android-35/android.jar; O=$P/android/keluar; HASIL=$P/Tartila.apk; [ -n "$UJI" ] && HASIL=$P/android/uji.apk
rm -rf $O; mkdir -p $O/{assets/www,kelas,dex,gen}
cd $P/app; cp -r app.js bacaan.js gaya.css ikon.svg index.html manifest.webmanifest ornamen.js tajwid.js data font $O/assets/www/
cp $S/gf/*.woff2 $O/assets/www/font/; cp $S/gf/fon.css $O/assets/www/fon.css
python3 - $O/assets/www/index.html <<'P'
import sys,re
p=sys.argv[1];t=open(p).read()
t,n=re.subn(r'<link rel="stylesheet" href="https://fonts.googleapis.com[^>]*>','<link rel="stylesheet" href="fon.css">',t);assert n==1
t,n=re.subn(r'<link rel="preconnect"[^>]*>\n','',t);assert n==1
open(p,'w').write(t)
P
cd $P/android
$BT/aapt2 compile --dir res -o $O/res.zip
$BT/aapt2 link -o $O/a.apk -I $J --manifest AndroidManifest.xml -A $O/assets --java $O/gen $O/res.zip --auto-add-overlay $UJI
javac -Xlint:-options -source 11 -target 11 -classpath $J -d $O/kelas $O/gen/my/tartila/app/R.java java/my/tartila/app/*.java 2>&1 | grep -v Picked || true
$BT/d8 --release --min-api 26 --lib $J --output $O/dex $(find $O/kelas -name '*.class') 2>&1 | grep -v Picked || true
(cd $O/dex && zip -q ../a.apk classes.dex)
$BT/zipalign -f -p 4 $O/a.apk $O/b.apk
[ -f kunci.jks ] || keytool -genkeypair -keystore kunci.jks -alias tartila -keyalg RSA -keysize 3072 -validity 12000 -storepass "$(cat kunci.txt)" -keypass "$(cat kunci.txt)" -dname "CN=Tartila" 2>/dev/null
$BT/apksigner sign --ks kunci.jks --ks-pass file:kunci.txt --out $HASIL $O/b.apk 2>&1 | grep -v Picked || true
ls -l $HASIL
