# Banding teks Arab Kemenag dgn teks Uthmani Tanzil: konsonan + baris
import json,re,sys,difflib,os
fx=json.load(open('tools/fixes.json')) if os.path.exists('tools/fixes.json') else {}
U={}
for l in open('/home/user/src-data/ref/uthmani.txt',encoding='utf8'):
    p=l.rstrip('\n').split('|')
    if len(p)==3: U[p[0]+':'+p[1]]=p[2]
B='بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ '
def n(t):
    t=re.sub('[\u06d6-\u06dc\u06d4\u06d5\u06de\u06e9\u08d6\u06df\u06e0\u06e2\u06e3\u06ea-\u06ed\u0653\u06e4\u0640\u0652\u08f0-\u08f2 \u00a0]','',t)
    t=t.replace('\u06e8','ن')
    t=t.replace('\u0657','\u064f').replace('\u0656','\u0650').replace('ى\u0655','ء').replace('ى\u0654','ء').replace('ٔ','ء').replace('\u0655','ء')
    t=re.sub('[أإؤئ]','ء',t).replace('آ','ءَ')
    t=re.sub('ا(?=[\u064b-\u0650\u0670])','ء',t)
    t=re.sub('[\u06e5\u06e6\u06e7ٱ]','',t)
    t=t.replace('\u0670','\u064e').replace('\u064e\u064e','\u064e')
    t=re.sub('\u0651([\u064b-\u0650])',r'\1'+'\u0651',t)
    t=re.sub('(?<![\u064b-\u0650])\u0651','\u0651',t)
    t=re.sub('[اويى](?![\u064b-\u0651])','',t)
    t=re.sub('ى','ي',t)
    return t
bad=0
def shad(t): # buang tasydid awal kalimah (luluh) - dibanding tanpa tasydid pada ayat gagal
    return t.replace('\u0651','')
for k,u in U.items():
    s,a=map(int,k.split(':'))
    if a==1 and s not in(1,9): u=u[len(B):] if u.startswith(B) else re.sub('^.*?ٱلرَّحِيمِ ','',u)
    v=K=json.load(open(f'/home/user/src-data/equran/{s}.json'))['data']['ayat'][a-1]['teksArab'] if False else None
    U[k]=u
Q={}
for s in range(1,115):
    for x in json.load(open(f'/home/user/src-data/equran/{s}.json'))['data']['ayat']:
        k=f"{s}:{x['nomorAyat']}"; t=x['teksArab']
        for p,q in fx.get(k,[]): t=t.replace(p,q)
        Q[k]=t
import collections
D=collections.defaultdict(list)
for k in Q:
    a,b=n(Q[k]),n(U[k])
    if a!=b:
        bad+=1
        for op in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
            if op[0]!='equal': D[(a[op[1]:op[2]],b[op[3]:op[4]])].append((k,a[max(0,op[1]-5):op[2]+4],b[max(0,op[3]-5):op[4]+4]))
print('berbeza',bad,'jenis',len(D))
for (x,y),v in sorted(D.items(),key=lambda z:-len(z[1])): print(len(v),[ '%04x'%ord(c) for c in x],[ '%04x'%ord(c) for c in y],v[:3] if len(v)>8 else v)
