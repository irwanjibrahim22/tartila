import sys,json,re,collections
sys.path.insert(0,'.');from melayu import *
T={s:json.load(open(f'../bina/t/{s}.json')) for s in range(1,115)}
if sys.argv[1:]:
    for r in sys.argv[1:]:
        s,a=map(int,r.split(':'));print('\n##',r);print(melayu(T[s][a-1])[:1500])
else:
    C=collections.Counter(w.lower() for t in T.values() for x in t for w in W.findall(x));o=collections.Counter()
    print('jenis berubah',sum(kecil(w)!=w for w in C),'token berubah',sum(n for w,n in C.items() if kecil(w)!=w),'/',sum(C.values()))
    ch=[(w,kecil(w),n) for w,n in C.most_common() if kecil(w)!=w and w not in D]
    print(len(ch));print(' '.join(f'{a}>{b}' for a,b,n in ch))
