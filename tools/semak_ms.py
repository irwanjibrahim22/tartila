import sys,json,re,collections
from melayu import *
T={s:json.load(open(f'../bina/t/{s}.json')) for s in range(1,115)}
cap=collections.Counter();tot=collections.Counter();bad=0;pj=[]
A=lambda x:re.findall(r'[\u0600-\u06ff]+|\d+',x)
sisa=collections.Counter()
P=set("bahwa karena salat surga setan istri bisa kapan butuh saleh tobat niscaya karunia hewan bagian sebagian berbeda paham kabar rahasia rusak sehat uang heran mesjid laki-laki derajat sadar yaitu gaib pikiran harus budak".split())
for s in T:
    for i,x in enumerate(T[s]):
        for w in W.findall(x): tot[w.lower()]+=1; cap[w.lower()]+=w[0].isupper()
        y=melayu(x)
        if A(x)!=A(y) or x.count('\n')!=y.count('\n') or x.count('"')!=y.count('"') or x.count('(')!=y.count('('): bad+=1; print('BEZA',s,i+1)
        if not .85<(len(y)+30)/(len(x)+30)<1.25: pj.append((s,i+1,len(x),len(y)))
        for w in W.findall(y):
            if w.lower() in P: sisa[w.lower()]+=1
        if '  ' in y and '  ' not in x: bad+=1;print('RUANG',s,i+1)
print('ayat bermasalah',bad,'panjang luar biasa',pj[:10],'sisa kata Indonesia',dict(sisa))
print('nama khas berubah:',' '.join(f'{w}>{kecil(w)}({n})' for w,n in tot.most_common() if kecil(w)!=w and cap[w]/n>.75))
