# himpunkan data/s dan data/t kepada fail yang lebih sedikit untuk halaman
import json,os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from melayu import melayu
D='/home/user/tartila/app/data/';B='/home/user/tartila/bina/';os.makedirs(B,exist_ok=True)
for d in('s','t'):
    if os.path.isdir(D+d): os.path.isdir(B+d) and __import__('shutil').rmtree(B+d); os.rename(D+d,B+d)
j=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
open(D+'quran.json','w',encoding='utf8').write('[\n'+',\n'.join(j(json.load(open(f'{B}s/{s}.json'))) for s in range(1,115))+'\n]')
g=[];c=[];z=0;pet=[]
for s in range(1,115):
    t=[melayu(x) for x in json.load(open(f'{B}t/{s}.json'))];n=len(j(t).encode())
    if c and z+n>900_000: g.append(c);c=[];z=0
    c.append([s,t]);z+=n
g.append(c)
for i,c in enumerate(g): open(f'{D}tafsir{i:02d}.json','w',encoding='utf8').write('[\n'+',\n'.join(j(x) for x in c)+'\n]')
I=json.load(open(D+'indeks.json'));I['tafsir']=[c[0][0] for c in g]
open(D+'indeks.json','w',encoding='utf8').write('{"surah":[\n'+',\n'.join(map(j,I['surah']))+'\n],\n"juz":'+j(I['juz'])+',\n"tafsir":'+j(I['tafsir'])+'}')
print(len(g),'fail tafsir')
