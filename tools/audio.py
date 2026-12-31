import os,json,glob
E='/home/user/src-data/audio/enc2/';O='/home/user/tartila/app/audio/';os.makedirs(O,exist_ok=True)
for f in glob.glob(O+'*'): os.remove(f)
N=[x[3] for x in json.load(open('/home/user/tartila/app/data/indeks.json'))['surah']]
LIM=3_000_000;sizes=[];br=[0];cur=b'';i=0;c=0
def fl():
    global cur,c
    open(f'{O}a{c:03d}.mp3','wb').write(cur);c+=1;cur=b''
for s,n in enumerate(N,1):
    for a in range(1,n+1):
        b=open(f'{E}{s:03d}{a:03d}.mp3','rb').read(); assert len(b)>300 and b[0]==0xff,(s,a,len(b))
        if cur and len(cur)+len(b)>LIM: fl(); br.append(i)
        cur+=b;sizes.append(len(b));i+=1
fl()
json.dump({'pecah':br,'saiz':sizes},open(O+'indeks.json','w'),separators=(',',':'))
print(i,'ayat',c,'fail',sum(sizes)/1e6,'MB, jam',0)
