import json,re,os,xml.etree.ElementTree as X
S='/home/user/src-data/';O='/home/user/tartila/app/data/'  # selepas ini jalankan pack.py
for d in('s','t'): os.makedirs(O+d,exist_ok=True)
fx=json.load(open('/home/user/tartila/tools/fixes.json'))
ms={}
for l in open(S+'ref/ms.basmeih.txt',encoding='utf8'):
    p=l.rstrip('\n').split('|',2)
    if len(p)==3 and p[0].isdigit(): ms[int(p[0]),int(p[1])]=p[2]
R=X.parse(S+'ref/meta.xml').getroot()
g=lambda t:[(int(e.get('sura')),int(e.get('aya'))) for e in R.iter(t)]
pages,juz=g('page'),g('juz')
MS=dict(zip(range(1,115),"Pembukaan|Lembu Betina|Keluarga Imran|Perempuan|Hidangan|Binatang Ternakan|Tempat Tertinggi|Harta Rampasan Perang|Pengampunan|Nabi Yunus|Nabi Hud|Nabi Yusuf|Guruh|Nabi Ibrahim|Al-Hijr|Lebah|Perjalanan Malam|Gua|Maryam|Ta Ha|Nabi-Nabi|Haji|Orang Beriman|Cahaya|Pembeza|Penyair|Semut|Kisah-Kisah|Labah-Labah|Bangsa Rom|Luqman|Sujud|Golongan Bersekutu|Kaum Saba'|Pencipta|Ya Sin|Yang Berbaris|Sad|Rombongan|Yang Mengampuni|Yang Dijelaskan|Mesyuarat|Perhiasan Emas|Kabus|Yang Berlutut|Bukit Pasir|Nabi Muhammad|Kemenangan|Bilik-Bilik|Qaf|Angin Penerbang|Bukit Tursina|Bintang|Bulan|Yang Maha Pemurah|Peristiwa Besar|Besi|Perempuan Yang Membantah|Pengusiran|Perempuan Yang Diuji|Barisan|Hari Jumaat|Orang Munafik|Dedah-Mendedah Kerugian|Talak|Pengharaman|Kerajaan|Pena|Keadaan Sebenar|Tempat Naik|Nabi Nuh|Jin|Yang Berselimut|Yang Berselubung|Hari Kiamat|Manusia|Yang Diutus|Berita Besar|Yang Mencabut|Bermasam Muka|Yang Digulung|Yang Terbelah|Orang Yang Curang|Terbelah|Gugusan Bintang|Pengunjung Malam|Yang Maha Tinggi|Yang Meliputi|Fajar|Negeri|Matahari|Malam|Waktu Dhuha|Kelapangan|Buah Tin|Segumpal Darah|Kemuliaan|Bukti Yang Nyata|Gempa Bumi|Kuda Perang|Hari Yang Menggemparkan|Berlumba Membanyakkan|Masa|Pengumpat|Gajah|Quraisy|Barang Keperluan|Kolam Kauthar|Orang Kafir|Pertolongan|Tali Sabut|Keikhlasan|Waktu Subuh|Manusia".split('|')))
assert len(MS)==114
idx=[]
for s in range(1,115):
    d=json.load(open(f'{S}equran/{s}.json'))['data']; T=json.load(open(f'{S}tafsir/{s}.json'))['data']['tafsir']
    rows=[];tr=[]
    for a in d['ayat']:
        n=a['nomorAyat'];t=a['teksArab']
        for p,q in fx.get(f'{s}:{n}',[]):
            assert p in t,(s,n); t=t.replace(p,q)
        t=re.sub('(?:\u064e([\u0653\u06e4])|([\u0653\u06e4])\u064e)ا',lambda m:'\u064eا'+(m[1] or m[2]),t)     # maddah sebelum alif -> selepas alif
        t=re.sub(r'\s+',' ',t).replace('۔','').strip()
        rows.append([t,ms[s,n]])
    for x in T: 
        k=re.sub(r'<[^>]+>','',x['teks']).replace('\r','').strip(); tr.append(re.sub(r'\n{2,}','\n',k))
    w=lambda p,L:open(p,'w',encoding='utf8').write('[\n'+',\n'.join(json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in L)+'\n]')
    w(f'{O}s/{s}.json',rows); w(f'{O}t/{s}.json',tr)
    pg=[i+1 for i,(ps,pa) in enumerate(pages) if (ps,pa)<=(s,1)][-1]
    br=[[pa,i+1] for i,(ps,pa) in enumerate(pages) if ps==s and pa>1]
    idx.append([d['nama'],d['namaLatin'],MS[s],d['jumlahAyat'],'Makkiyah' if d['tempatTurun'].startswith('Mek') else 'Madaniyah',pg,br])
open(O+'indeks.json','w',encoding='utf8').write('{"surah":[\n'+',\n'.join(json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in idx)+'\n],\n"juz":'+json.dumps(juz,separators=(',',':'))+'}')
