/* Tahlil, doa kenduri, zikir dan doa harian.
   Ejaan Arab ikut gaya Kemenag supaya enjin tajwid membacanya dengan tepat:
   mad diberi sukun (ـُوْ ـِيْ), dhamir panjang ـهٗ ـهٖ, mad lazim/wajib bertanda ۤ.
   Koma dalam teks Arab = tempat berhenti (waqaf).
   q:"s:a" atau "s:a-b" = ayat Quran penuh (ada audio); q + dari/hingga = petikan ayat.
   n = bilangan ulangan. */
(function () {
const A='لَآ اِلٰهَ اِلَّا اللّٰهُ وَاللّٰهُ اَكْبَرُ', Ams='Tiada Tuhan yang disembah dengan sebenarnya melainkan Allah, dan Allah Maha Besar.';
const BIS={ar:'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',ms:'Dengan nama Allah, Yang Maha Pemurah, lagi Maha Mengasihani.',aud:'1:1'};
const TAAWUDZ={ar:'اَعُوْذُ بِاللّٰهِ مِنَ الشَّيْطٰنِ الرَّجِيْمِ',ms:'Aku berlindung dengan Allah daripada syaitan yang direjam.'};
const ATINA={q:'2:201',dari:'رَبَّنَآ',ms:'Wahai Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan peliharalah kami daripada azab neraka.'};
const TUTUP={q:'37:180-182'};
const SELAWAT={ar:'اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا مُحَمَّدٍ وَعَلٰى اٰلِ سَيِّدِنَا مُحَمَّدٍ',ms:'Ya Allah, limpahkanlah rahmat ke atas penghulu kami Nabi Muhammad dan ke atas keluarga penghulu kami Nabi Muhammad.'};
const HAMDAN={ar:'اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ، حَمْدًا يُوَافِيْ نِعَمَهٗ وَيُكَافِئُ مَزِيْدَهٗ، يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِيْ لِجَلَالِ وَجْهِكَ وَعَظِيْمِ سُلْطَانِكَ',ms:'Segala puji bagi Allah, Tuhan sekalian alam; pujian yang memadai dengan nikmat-Nya dan menyamai tambahan-Nya. Wahai Tuhan kami, bagi-Mu segala puji sebagaimana yang layak dengan kemuliaan wajah-Mu dan keagungan kekuasaan-Mu.'};
const SALAMAH={ar:'اَللّٰهُمَّ اِنَّا نَسْـَٔلُكَ سَلَامَةً فِى الدِّيْنِ، وَعَافِيَةً فِى الْجَسَدِ، وَزِيَادَةً فِى الْعِلْمِ، وَبَرَكَةً فِى الرِّزْقِ، وَتَوْبَةً قَبْلَ الْمَوْتِ، وَرَحْمَةً عِنْدَ الْمَوْتِ، وَمَغْفِرَةً بَعْدَ الْمَوْتِ',ms:'Ya Allah, kami memohon kepada-Mu keselamatan dalam agama, kesihatan tubuh badan, tambahan ilmu, keberkatan rezeki, taubat sebelum mati, rahmat ketika mati dan keampunan selepas mati.'};
const HAWWIN={ar:'اَللّٰهُمَّ هَوِّنْ عَلَيْنَا فِيْ سَكَرَاتِ الْمَوْتِ، وَالنَّجَاةَ مِنَ النَّارِ، وَالْعَفْوَ عِنْدَ الْحِسَابِ',ms:'Ya Allah, permudahkanlah kami ketika sakaratul maut, kurniakanlah kelepasan daripada neraka dan kemaafan ketika dihisab.'};

window.BACAAN=[
{id:'lazim',nama:'Ayat lazim',ket:'Amalan dan pelindung diri',arab:'آيَاتٌ مُخْتَارَةٌ',item:[
 {id:'ayat-lazim',t:'Ayat-ayat lazim',d:'Himpunan ayat yang biasa diamalkan sebagai pendinding dan dalam rawatan Islam. Tiada satu senarai rasmi: julat ayat dan susunan berbeza sedikit mengikut guru atau pusat rawatan.',sumber:'Julat ayat dihimpun daripada beberapa senarai ayat ruqyah yang diamalkan di Malaysia',seg:[
  {h:'Al-Fatihah',q:'1:1-7'},
  {h:'Al-Baqarah 1-5',q:'2:1-5'},{h:'Al-Baqarah 102',q:'2:102'},{h:'Al-Baqarah 163-164',q:'2:163-164'},{h:'Ayat Kursi, Al-Baqarah 255-257',q:'2:255-257'},{h:'Al-Baqarah 284-286',q:'2:284-286'},
  {h:'Ali ‘Imran 18-19',q:'3:18-19'},{h:'Al-A‘raf 54-56',q:'7:54-56'},{h:'Al-A‘raf 117-122',q:'7:117-122'},{h:'Yunus 81-82',q:'10:81-82'},{h:'Taha 69',q:'20:69'},
  {h:'Al-Mu’minun 115-118',q:'23:115-118'},{h:'Yasin 1-9',q:'36:1-9'},{h:'As-Saffat 1-10',q:'37:1-10'},{h:'Al-Ahqaf 29-32',q:'46:29-32'},{h:'Ar-Rahman 33-36',q:'55:33-36'},{h:'Al-Hasyr 21-24',q:'59:21-24'},{h:'Al-Jinn 1-9',q:'72:1-9'},
  {h:'Al-Ikhlas',q:'112:1-4'},{h:'Al-Falaq',q:'113:1-5'},{h:'An-Nas',q:'114:1-6'}]}
]},
{id:'tahlil',nama:'Tahlil',ket:'Kenduri arwah',arab:'تَهْلِيْل',item:[
 {id:'tahlil',t:'Tahlil lengkap',d:'Susunan majlis tahlil, dari hadiah Al-Fatihah hingga penutup. Susunan boleh berbeza sedikit mengikut tempat.',sumber:'Susunan NU Online (Majmu‘ Syarif); ayat Quran daripada mushaf Kemenag',seg:[
  {h:'Hadiah Al-Fatihah',ar:'اِلٰى حَضْرَةِ النَّبِيِّ الْمُصْطَفٰى مُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ، وَاٰلِهٖ وَاَزْوَاجِهٖ وَاَوْلَادِهٖ وَذُرِّيَّاتِهٖ، اَلْفَاتِحَةُ',ms:'Dihadiahkan ke hadrat Nabi pilihan, Muhammad s.a.w., keluarga, isteri-isteri, anak-anak dan zuriat baginda. Al-Fatihah.'},
  {ar:'ثُمَّ اِلٰى جَمِيْعِ اَهْلِ الْقُبُوْرِ مِنَ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ، وَالْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ، خُصُوْصًا اِلٰٓى اٰبَاۤئِنَا وَاُمَّهَاتِنَا وَاَجْدَادِنَا وَجَدَّاتِنَا وَمَشَايِخِنَا، اَلْفَاتِحَةُ',ms:'Kemudian kepada seluruh ahli kubur muslimin dan muslimat, mukminin dan mukminat; khususnya kepada bapa, ibu, datuk, nenek dan guru-guru kami. Al-Fatihah.',nota:'Sebut nama arwah di sini sebelum membaca Al-Fatihah.'},
  {h:'Al-Fatihah',q:'1:1-7'},
  {h:'Al-Ikhlas, 3 kali',...BIS},{q:'112:1-4',n:3},{ar:A,ms:Ams},
  {h:'Al-Falaq',...BIS},{q:'113:1-5'},{ar:A,ms:Ams},
  {h:'An-Nas',...BIS},{q:'114:1-6'},{ar:A,ms:Ams},
  {h:'Al-Fatihah',q:'1:1-7'},
  {h:'Awal Al-Baqarah',...BIS},{q:'2:1-5'},{q:'2:163'},
  {h:'Ayat Kursi',q:'2:255'},
  {h:'Akhir Al-Baqarah',q:'2:284-286'},
  {ar:'اِرْحَمْنَا يَآ اَرْحَمَ الرَّاحِمِيْنَ',ms:'Rahmatilah kami, wahai Tuhan Yang Maha Mengasihani daripada segala yang mengasihani.',n:7,nota:'Ada susunan yang membacanya 3 kali.'},
  {q:'11:73',dari:'رَحْمَتُ',ms:'(Memang telah menjadi) rahmat Allah dan berkat-Nya melimpah-limpah kepada kamu, wahai ahli rumah ini. Sesungguhnya Allah Maha Terpuji, lagi Maha Melimpah kebaikan dan kemurahan-Nya.'},
  {q:'33:33',dari:'اِنَّمَا',ms:'Sesungguhnya Allah hendak menghapuskan perkara yang mencemarkan diri kamu, wahai Ahlul Bait, dan hendak membersihkan kamu sebersih-bersihnya.'},
  {q:'33:56'},
  {h:'Selawat',ar:'اَللّٰهُمَّ صَلِّ اَفْضَلَ صَلَاةٍ عَلٰٓى اَسْعَدِ مَخْلُوْقَاتِكَ، سَيِّدِنَا مُحَمَّدٍ وَعَلٰٓى اٰلِهٖ وَصَحْبِهٖ وَسَلِّمْ، عَدَدَ مَعْلُوْمَاتِكَ وَمِدَادَ كَلِمَاتِكَ، كُلَّمَا ذَكَرَكَ الذَّاكِرُوْنَ وَغَفَلَ عَنْ ذِكْرِكَ الْغَافِلُوْنَ',ms:'Ya Allah, limpahkanlah sebaik-baik rahmat dan salam ke atas makhluk-Mu yang paling bahagia, penghulu kami Muhammad, keluarga dan sahabat baginda; sebanyak bilangan yang Engkau ketahui dan sebanyak tinta kalimah-Mu, setiap kali orang yang ingat menyebut-Mu dan orang yang lalai lupa menyebut-Mu.',n:3},
  {ar:'وَسَلِّمْ وَرَضِيَ اللّٰهُ تَعَالٰى عَنْ اَصْحَابِ سَيِّدِنَا رَسُوْلِ اللّٰهِ اَجْمَعِيْنَ',ms:'Dan sejahterakanlah; semoga Allah Taala meredai seluruh sahabat penghulu kami Rasulullah.'},
  {ar:'حَسْبُنَا اللّٰهُ وَنِعْمَ الْوَكِيْلُ، نِعْمَ الْمَوْلٰى وَنِعْمَ النَّصِيْرُ',ms:'Cukuplah Allah bagi kami dan Dialah sebaik-baik tempat berserah; sebaik-baik Pelindung dan sebaik-baik Penolong.'},
  {ar:'وَلَا حَوْلَ وَلَا قُوَّةَ اِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيْمِ',ms:'Tiada daya dan tiada kekuatan melainkan dengan pertolongan Allah Yang Maha Tinggi lagi Maha Agung.'},
  {h:'Istighfar',ar:'اَسْتَغْفِرُ اللّٰهَ الْعَظِيْمَ',ms:'Aku memohon keampunan Allah Yang Maha Agung.',n:3},
  {h:'Zikir tahlil',ar:'اَفْضَلُ الذِّكْرِ فَاعْلَمْ اَنَّهٗ، لَآ اِلٰهَ اِلَّا اللّٰهُ، حَيٌّ مَوْجُوْدٌ',ms:'Zikir yang paling utama, ketahuilah: tiada Tuhan melainkan Allah, Yang Hidup lagi Wujud.'},
  {ar:'لَآ اِلٰهَ اِلَّا اللّٰهُ، حَيٌّ مَعْبُوْدٌ',ms:'Tiada Tuhan melainkan Allah, Yang Hidup lagi Disembah.'},
  {ar:'لَآ اِلٰهَ اِلَّا اللّٰهُ، حَيٌّ بَاقٍ',ms:'Tiada Tuhan melainkan Allah, Yang Hidup lagi Kekal.'},
  {ar:'لَآ اِلٰهَ اِلَّا اللّٰهُ',ms:'Tiada Tuhan yang disembah dengan sebenarnya melainkan Allah.',n:100,nota:'Lazimnya 33 atau 100 kali, ikut imam.'},
  {ar:'لَآ اِلٰهَ اِلَّا اللّٰهُ، مُحَمَّدٌ رَّسُوْلُ اللّٰهِ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ',ms:'Tiada Tuhan melainkan Allah, Muhammad ialah utusan Allah, selawat dan salam ke atasnya.'},
  {h:'Selawat dan tasbih',ar:'اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا مُحَمَّدٍ، اَللّٰهُمَّ صَلِّ عَلَيْهِ وَسَلِّمْ',ms:'Ya Allah, rahmatilah penghulu kami Muhammad. Ya Allah, rahmati dan sejahterakanlah baginda.',n:2},
  {ar:'سُبْحَانَ اللّٰهِ وَبِحَمْدِهٖ، سُبْحَانَ اللّٰهِ الْعَظِيْمِ',ms:'Maha Suci Allah dan segala puji bagi-Nya; Maha Suci Allah Yang Maha Agung.',n:33},
  {ar:'اَللّٰهُمَّ صَلِّ عَلٰى حَبِيْبِكَ سَيِّدِنَا مُحَمَّدٍ، وَعَلٰٓى اٰلِهٖ وَصَحْبِهٖ وَسَلِّمْ',ms:'Ya Allah, limpahkanlah rahmat dan salam ke atas kekasih-Mu, penghulu kami Muhammad, keluarga dan sahabat baginda.',n:2},
  {ar:'اَللّٰهُمَّ صَلِّ عَلٰى حَبِيْبِكَ سَيِّدِنَا مُحَمَّدٍ، وَعَلٰٓى اٰلِهٖ وَصَحْبِهٖ وَبَارِكْ وَسَلِّمْ اَجْمَعِيْنَ',ms:'Ya Allah, limpahkanlah rahmat, berkat dan salam ke atas kekasih-Mu, penghulu kami Muhammad, keluarga dan seluruh sahabat baginda.'},
  {h:'Penutup, Al-Fatihah',q:'1:1-7',nota:'Teruskan dengan Doa arwah.'}]},
 {id:'doa-arwah',t:'Doa arwah',d:'Dibaca selepas tahlil.',sumber:'NU Online',seg:[
  TAAWUDZ,BIS,HAMDAN,SELAWAT,
  {h:'Hadiah pahala bacaan',ar:'اَللّٰهُمَّ تَقَبَّلْ وَاَوْصِلْ ثَوَابَ مَا قَرَأْنَاهُ مِنَ الْقُرْاٰنِ الْعَظِيْمِ، وَمَا هَلَّلْنَا وَمَا سَبَّحْنَا وَمَا اسْتَغْفَرْنَا، وَمَا صَلَّيْنَا عَلٰى سَيِّدِنَا مُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ',ms:'Ya Allah, terimalah dan sampaikanlah pahala ayat Al-Quran yang kami baca, tahlil, tasbih, istighfar serta selawat kami ke atas penghulu kami Muhammad s.a.w.'},
  {ar:'هَدِيَّةً وَّاصِلَةً، وَرَحْمَةً نَازِلَةً، وَبَرَكَةً شَامِلَةً، اِلٰى حَضْرَةِ حَبِيْبِنَا وَشَفِيْعِنَا وَقُرَّةِ اَعْيُنِنَا، سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ',ms:'sebagai hadiah yang sampai, rahmat yang turun dan berkat yang menyeluruh ke hadrat kekasih kami, pemberi syafaat kami, penyejuk mata kami, penghulu kami Muhammad s.a.w.'},
  {ar:'وَاِلٰى جَمِيْعِ اِخْوَانِهٖ مِنَ الْاَنْبِيَاۤءِ وَالْمُرْسَلِيْنَ، وَالْاَوْلِيَاۤءِ وَالشُّهَدَاۤءِ وَالصَّالِحِيْنَ، وَالصَّحَابَةِ وَالتَّابِعِيْنَ، وَالْعُلَمَاۤءِ الْعَامِلِيْنَ، وَالْمَلَاۤئِكَةِ الْمُقَرَّبِيْنَ',ms:'dan kepada saudara-saudara baginda daripada kalangan para nabi dan rasul, para wali, syuhada, orang soleh, sahabat, tabiin, ulama yang beramal dan malaikat yang hampir dengan Allah.'},
  {ar:'ثُمَّ اِلٰٓى اَرْوَاحِ جَمِيْعِ اَهْلِ الْقُبُوْرِ مِنَ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ، وَالْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ، مِنْ مَشَارِقِ الْاَرْضِ وَمَغَارِبِهَا بَرِّهَا وَبَحْرِهَا، خُصُوْصًا اِلٰٓى اٰبَاۤئِنَا وَاُمَّهَاتِنَا وَاَجْدَادِنَا وَجَدَّاتِنَا',ms:'Kemudian kepada roh seluruh ahli kubur muslimin dan muslimat, mukminin dan mukminat, dari timur hingga ke barat bumi, di darat dan di laut; khususnya kepada bapa, ibu, datuk dan nenek kami.',nota:'Sebut nama arwah di sini.'},
  {h:'Keampunan untuk arwah',ar:'اَللّٰهُمَّ اغْفِرْ لَهُمْ وَارْحَمْهُمْ، وَعَافِهِمْ وَاعْفُ عَنْهُمْ',ms:'Ya Allah, ampunilah mereka, rahmatilah mereka, sejahterakanlah mereka dan maafkanlah mereka.'},
  {ar:'اَللّٰهُمَّ اَنْزِلِ الرَّحْمَةَ وَالْمَغْفِرَةَ عَلٰٓى اَهْلِ الْقُبُوْرِ، مِنْ اَهْلِ لَآ اِلٰهَ اِلَّا اللّٰهُ مُحَمَّدٌ رَّسُوْلُ اللّٰهِ',ms:'Ya Allah, turunkanlah rahmat dan keampunan kepada ahli kubur daripada kalangan yang berpegang dengan kalimah lā ilāha illallāh Muhammadur rasūlullāh.'},
  {ar:'اَللّٰهُمَّ اَنْزِلْ فِيْ قَبْرِهِ الرَّحْمَةَ وَالضِّيَاۤءَ وَالنُّوْرَ، وَالْبَهْجَةَ وَالرَّوْحَ وَالرَّيْحَانَ وَالسُّرُوْرَ، مِنْ يَوْمِنَا هٰذَآ اِلٰى يَوْمِ الْبَعْثِ وَالنُّشُوْرِ',ms:'Ya Allah, turunkanlah ke dalam kuburnya rahmat, sinar dan cahaya, keindahan, ketenangan, keharuman dan kegembiraan, dari hari ini hingga hari dibangkitkan.',nota:'Untuk arwah perempuan: قَبْرِهَا (qabrihā).'},
  {ar:'اَللّٰهُمَّ اجْعَلِ الْقُرْاٰنَ الْعَظِيْمَ فِيْ قَبْرِهٖ مُؤْنِسًا، وَفِى الْقِيَامَةِ شَافِعًا، وَعَلَى الصِّرَاطِ نُوْرًا، وَعَنِ النَّارِ سِتْرًا وَّحِجَابًا، وَفِى الْجَنَّةِ رَفِيْقًا',ms:'Ya Allah, jadikanlah Al-Quran yang agung sebagai teman di kuburnya, pemberi syafaat pada hari kiamat, cahaya di atas titian Sirat, pelindung daripada neraka dan sahabat di dalam syurga.'},
  {h:'Penutup',ar:'اَللّٰهُمَّ اَرِنَا الْحَقَّ حَقًّا وَّارْزُقْنَا اتِّبَاعَهٗ، وَاَرِنَا الْبَاطِلَ بَاطِلًا وَّارْزُقْنَا اجْتِنَابَهٗ',ms:'Ya Allah, perlihatkanlah kepada kami yang benar itu benar dan kurniakanlah kami kekuatan mengikutinya; perlihatkanlah yang batil itu batil dan kurniakanlah kami kekuatan menjauhinya.'},
  ATINA,TUTUP]},
 {id:'doa-jenazah',t:'Doa untuk si mati dan ziarah kubur',sumber:'HR Muslim; Ibnu Majah',seg:[
  {h:'Mendengar berita kematian',ar:'اِنَّا لِلّٰهِ وَاِنَّآ اِلَيْهِ رٰجِعُوْنَ',ms:'Sesungguhnya kami kepunyaan Allah dan kepada-Nya jualah kami kembali.'},
  {h:'Doa untuk si mati',ar:'اَللّٰهُمَّ اغْفِرْ لَهٗ وَارْحَمْهُ، وَعَافِهٖ وَاعْفُ عَنْهُ، وَاَكْرِمْ نُزُلَهٗ، وَوَسِّعْ مُدْخَلَهٗ، وَاغْسِلْهُ بِالْمَاۤءِ وَالثَّلْجِ وَالْبَرَدِ، وَنَقِّهٖ مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الْاَبْيَضَ مِنَ الدَّنَسِ',ms:'Ya Allah, ampunilah dia, rahmatilah dia, sejahterakan dan maafkanlah dia, muliakan tempat singgahnya, luaskan tempat masuknya, basuhlah dia dengan air, salji dan air batu, dan bersihkanlah dia daripada kesalahan sebagaimana Engkau membersihkan pakaian putih daripada kekotoran.'},
  {h:'Ziarah kubur',ar:'اَلسَّلَامُ عَلَيْكُمْ اَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِيْنَ وَالْمُسْلِمِيْنَ، وَاِنَّآ اِنْ شَاۤءَ اللّٰهُ بِكُمْ لَاحِقُوْنَ، نَسْـَٔلُ اللّٰهَ لَنَا وَلَكُمُ الْعَافِيَةَ',ms:'Salam sejahtera ke atas kamu, wahai penghuni kubur daripada kalangan mukminin dan muslimin. Kami insya-Allah akan menyusul kamu. Kami memohon kesejahteraan daripada Allah untuk kami dan kamu.'}]}
]},
{id:'kenduri',nama:'Doa kenduri',ket:'Selamat, syukur, kahwin',arab:'دُعَاءُ السَّلَامَةِ',item:[
 {id:'doa-selamat',t:'Doa selamat dan kesyukuran',d:'Untuk kenduri doa selamat, kesyukuran dan majlis umum.',sumber:'NU Online; Al-Quran',seg:[
  TAAWUDZ,BIS,HAMDAN,SELAWAT,
  {h:'Memohon keselamatan',...SALAMAH},HAWWIN,
  {h:'Membuka pintu kebaikan',ar:'اَللّٰهُمَّ افْتَحْ لَنَآ اَبْوَابَ الْخَيْرِ، وَاَبْوَابَ الْبَرَكَةِ، وَاَبْوَابَ النِّعْمَةِ، وَاَبْوَابَ الرِّزْقِ، وَاَبْوَابَ الْقُوَّةِ، وَاَبْوَابَ الصِّحَّةِ، وَاَبْوَابَ السَّلَامَةِ، وَاَبْوَابَ الْعَافِيَةِ، وَاَبْوَابَ الْجَنَّةِ',ms:'Ya Allah, bukakanlah untuk kami pintu kebaikan, keberkatan, nikmat, rezeki, kekuatan, kesihatan, keselamatan, kesejahteraan dan pintu syurga.'},
  {ar:'اَللّٰهُمَّ عَافِنَا مِنْ كُلِّ بَلَاۤءِ الدُّنْيَا وَعَذَابِ الْاٰخِرَةِ',ms:'Ya Allah, selamatkanlah kami daripada segala bala dunia dan azab akhirat.'},
  {h:'Doa daripada Al-Quran',q:'3:8'},
  {q:'46:15',dari:'رَبِّ اَوْزِعْنِيْٓ',ms:'Wahai Tuhanku, ilhamkanlah daku supaya tetap bersyukur akan nikmat-Mu yang Engkau kurniakan kepadaku dan kepada ibu bapaku, dan supaya aku tetap mengerjakan amal soleh yang Engkau redai; dan jadikanlah kebaikan itu meresap ke dalam zuriat keturunanku. Sesungguhnya aku bertaubat kepada-Mu, dan sesungguhnya aku daripada orang Islam.'},
  {q:'25:74',dari:'رَبَّنَا',ms:'Wahai Tuhan kami, berilah kami daripada isteri dan zuriat keturunan kami penyejuk mata, dan jadikanlah kami imam bagi orang yang bertaqwa.'},
  ATINA,TUTUP]},
 {id:'doa-kahwin',t:'Doa kenduri kahwin',seg:[
  BIS,{h:'Ucapan untuk pengantin',ar:'بَارَكَ اللّٰهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِيْ خَيْرٍ',ms:'Semoga Allah memberkatimu, melimpahkan berkat ke atasmu, dan menghimpunkan kamu berdua dalam kebaikan. (HR Abu Dawud)'},
  {ar:'اَللّٰهُمَّ اَلِّفْ بَيْنَهُمَا كَمَآ اَلَّفْتَ بَيْنَ اٰدَمَ وَحَوَّاۤءَ',ms:'Ya Allah, satukanlah hati mereka berdua sebagaimana Engkau menyatukan Adam dan Hawa.'},
  {ar:'وَاَلِّفْ بَيْنَهُمَا كَمَآ اَلَّفْتَ بَيْنَ سَيِّدِنَا مُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ، وَخَدِيْجَةَ الْكُبْرٰى',ms:'Dan satukanlah hati mereka berdua sebagaimana Engkau menyatukan penghulu kami Muhammad s.a.w. dan Khadijah al-Kubra.'},
  {q:'25:74',dari:'رَبَّنَا',ms:'Wahai Tuhan kami, berilah kami daripada isteri dan zuriat keturunan kami penyejuk mata, dan jadikanlah kami imam bagi orang yang bertaqwa.'},ATINA,TUTUP]},
 {id:'doa-makan',t:'Doa makan',seg:[
  {h:'Sebelum makan',ar:'اَللّٰهُمَّ بَارِكْ لَنَا فِيْمَا رَزَقْتَنَا، وَقِنَا عَذَابَ النَّارِ',ms:'Ya Allah, berkatilah rezeki yang Engkau kurniakan kepada kami dan peliharalah kami daripada azab neraka.'},
  {h:'Selepas makan',ar:'اَلْحَمْدُ لِلّٰهِ الَّذِيْٓ اَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِيْنَ',ms:'Segala puji bagi Allah yang memberi kami makan dan minum serta menjadikan kami orang Islam.'},
  {h:'Untuk tuan rumah',ar:'اَللّٰهُمَّ اَطْعِمْ مَنْ اَطْعَمَنِيْ، وَاسْقِ مَنْ سَقَانِيْ',ms:'Ya Allah, berilah makan kepada orang yang memberiku makan dan berilah minum kepada orang yang memberiku minum. (HR Muslim)'}]}
]},
{id:'solat',nama:'Zikir dan doa solat',ket:'Wirid, qunut, istikharah',arab:'أَذْكَارُ الصَّلَاةِ',item:[
 {id:'wirid',t:'Wirid selepas solat',seg:[
  {ar:'اَسْتَغْفِرُ اللّٰهَ الْعَظِيْمَ، الَّذِيْ لَآ اِلٰهَ اِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ وَاَتُوْبُ اِلَيْهِ',ms:'Aku memohon ampun kepada Allah Yang Maha Agung, yang tiada Tuhan melainkan Dia, Yang Tetap Hidup lagi Kekal selama-lamanya, dan aku bertaubat kepada-Nya.',n:3},
  {ar:'اَللّٰهُمَّ اَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْاِكْرَامِ',ms:'Ya Allah, Engkaulah Yang Maha Sejahtera dan daripada-Mu datangnya kesejahteraan. Maha Suci Engkau, wahai Tuhan yang mempunyai keagungan dan kemuliaan.'},
  {q:'2:255'},
  {ar:'سُبْحَانَ اللّٰهِ',ms:'Maha Suci Allah.',n:33},{ar:'اَلْحَمْدُ لِلّٰهِ',ms:'Segala puji bagi Allah.',n:33},{ar:'اَللّٰهُ اَكْبَرُ',ms:'Allah Maha Besar.',n:33},
  {ar:'لَآ اِلٰهَ اِلَّا اللّٰهُ وَحْدَهٗ لَا شَرِيْكَ لَهٗ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ',ms:'Tiada Tuhan melainkan Allah Yang Maha Esa, tiada sekutu bagi-Nya. Bagi-Nya kerajaan dan bagi-Nya segala puji, dan Dia Maha Kuasa atas tiap-tiap sesuatu.'},
  ATINA]},
 {id:'qunut',t:'Doa qunut',d:'Qunut Subuh, mazhab Syafii.',seg:[
  {ar:'اَللّٰهُمَّ اهْدِنِيْ فِيْمَنْ هَدَيْتَ، وَعَافِنِيْ فِيْمَنْ عَافَيْتَ، وَتَوَلَّنِيْ فِيْمَنْ تَوَلَّيْتَ، وَبَارِكْ لِيْ فِيْمَآ اَعْطَيْتَ، وَقِنِيْ شَرَّ مَا قَضَيْتَ',ms:'Ya Allah, berilah aku petunjuk bersama orang yang Engkau beri petunjuk, sejahterakanlah aku bersama orang yang Engkau sejahterakan, peliharalah aku bersama orang yang Engkau pelihara, berkatilah apa yang Engkau kurniakan kepadaku dan lindungilah aku daripada keburukan yang Engkau tetapkan.'},
  {ar:'فَاِنَّكَ تَقْضِيْ وَلَا يُقْضٰى عَلَيْكَ، وَاِنَّهٗ لَا يَذِلُّ مَنْ وَّالَيْتَ، وَلَا يَعِزُّ مَنْ عَادَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ',ms:'Sesungguhnya Engkau yang menghukum dan tiada yang menghukum ke atas-Mu. Tidak akan hina orang yang Engkau pimpin dan tidak akan mulia orang yang Engkau musuhi. Maha Suci Engkau wahai Tuhan kami dan Maha Tinggi Engkau.'},
  {ar:'فَلَكَ الْحَمْدُ عَلٰى مَا قَضَيْتَ، اَسْتَغْفِرُكَ وَاَتُوْبُ اِلَيْكَ',ms:'Bagi-Mu segala puji atas apa yang Engkau tetapkan. Aku memohon ampun dan bertaubat kepada-Mu.'},
  {ar:'وَصَلَّى اللّٰهُ عَلٰى سَيِّدِنَا مُحَمَّدٍ النَّبِيِّ الْاُمِّيِّ، وَعَلٰٓى اٰلِهٖ وَصَحْبِهٖ وَسَلَّمَ',ms:'Dan semoga Allah melimpahkan rahmat dan salam ke atas penghulu kami Muhammad, Nabi yang ummi, keluarga dan sahabat baginda.'}]},
 {id:'istikharah',t:'Doa istikharah',sumber:'HR Bukhari',seg:[
  {ar:'اَللّٰهُمَّ اِنِّيْٓ اَسْتَخِيْرُكَ بِعِلْمِكَ، وَاَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَاَسْـَٔلُكَ مِنْ فَضْلِكَ الْعَظِيْمِ، فَاِنَّكَ تَقْدِرُ وَلَآ اَقْدِرُ، وَتَعْلَمُ وَلَآ اَعْلَمُ، وَاَنْتَ عَلَّامُ الْغُيُوْبِ',ms:'Ya Allah, aku memohon pilihan-Mu dengan ilmu-Mu, memohon kekuatan dengan kudrat-Mu dan memohon kurniaan-Mu yang agung. Engkau berkuasa sedang aku tidak, Engkau mengetahui sedang aku tidak, dan Engkaulah Yang Maha Mengetahui segala yang ghaib.'},
  {ar:'اَللّٰهُمَّ اِنْ كُنْتَ تَعْلَمُ اَنَّ هٰذَا الْاَمْرَ خَيْرٌ لِّيْ، فِيْ دِيْنِيْ وَمَعَاشِيْ وَعَاقِبَةِ اَمْرِيْ، فَاقْدُرْهُ لِيْ وَيَسِّرْهُ لِيْ، ثُمَّ بَارِكْ لِيْ فِيْهِ',ms:'Ya Allah, jika Engkau mengetahui bahawa urusan ini baik bagiku pada agamaku, kehidupanku dan akibat urusanku, maka takdirkanlah ia untukku, permudahkanlah dan berkatilah aku padanya.'},
  {ar:'وَاِنْ كُنْتَ تَعْلَمُ اَنَّ هٰذَا الْاَمْرَ شَرٌّ لِّيْ، فِيْ دِيْنِيْ وَمَعَاشِيْ وَعَاقِبَةِ اَمْرِيْ، فَاصْرِفْهُ عَنِّيْ وَاصْرِفْنِيْ عَنْهُ، وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ، ثُمَّ اَرْضِنِيْ بِهٖ',ms:'Dan jika Engkau mengetahui bahawa urusan ini buruk bagiku pada agamaku, kehidupanku dan akibat urusanku, maka palingkanlah ia daripadaku dan palingkanlah aku daripadanya. Takdirkanlah kebaikan untukku di mana sahaja ia berada, kemudian jadikanlah aku reda dengannya.'}]},
 {id:'azan',t:'Doa selepas azan',sumber:'HR Bukhari',seg:[
  {ar:'اَللّٰهُمَّ رَبَّ هٰذِهِ الدَّعْوَةِ التَّاۤمَّةِ، وَالصَّلَاةِ الْقَاۤئِمَةِ، اٰتِ مُحَمَّدًا الْوَسِيْلَةَ وَالْفَضِيْلَةَ، وَابْعَثْهُ مَقَامًا مَّحْمُوْدًا الَّذِيْ وَعَدْتَّهٗ',ms:'Ya Allah, Tuhan seruan yang sempurna dan solat yang didirikan ini, kurniakanlah kepada Muhammad wasilah dan keutamaan, dan bangkitkanlah baginda di tempat terpuji yang telah Engkau janjikan.'}]},
 {id:'wuduk',t:'Doa selepas wuduk',sumber:'HR Muslim; Tirmizi',seg:[
  {ar:'اَشْهَدُ اَنْ لَّآ اِلٰهَ اِلَّا اللّٰهُ وَحْدَهٗ لَا شَرِيْكَ لَهٗ، وَاَشْهَدُ اَنَّ مُحَمَّدًا عَبْدُهٗ وَرَسُوْلُهٗ',ms:'Aku bersaksi bahawa tiada Tuhan melainkan Allah Yang Maha Esa, tiada sekutu bagi-Nya, dan aku bersaksi bahawa Muhammad ialah hamba dan rasul-Nya.'},
  {ar:'اَللّٰهُمَّ اجْعَلْنِيْ مِنَ التَّوَّابِيْنَ، وَاجْعَلْنِيْ مِنَ الْمُتَطَهِّرِيْنَ',ms:'Ya Allah, jadikanlah aku daripada kalangan orang yang bertaubat dan orang yang menyucikan diri.'}]}
]},
{id:'harian',nama:'Doa harian',ket:'Bangun tidur hingga tidur',arab:'أَدْعِيَةٌ يَوْمِيَّةٌ',item:[
 {id:'bangun-tidur',t:'Bangun tidur',sumber:'HR Bukhari',seg:[{ar:'اَلْحَمْدُ لِلّٰهِ الَّذِيْٓ اَحْيَانَا بَعْدَ مَآ اَمَاتَنَا وَاِلَيْهِ النُّشُوْرُ',ms:'Segala puji bagi Allah yang menghidupkan kami selepas mematikan kami, dan kepada-Nya kami dibangkitkan.'}]},
 {id:'sebelum-tidur',t:'Sebelum tidur',sumber:'HR Bukhari',seg:[{ar:'بِاسْمِكَ اللّٰهُمَّ اَمُوْتُ وَاَحْيَا',ms:'Dengan nama-Mu, ya Allah, aku mati dan aku hidup.'}]},
 {id:'masuk-tandas',t:'Masuk tandas',sumber:'HR Bukhari dan Muslim',seg:[{ar:'اَللّٰهُمَّ اِنِّيْٓ اَعُوْذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَاۤئِثِ',ms:'Ya Allah, aku berlindung dengan-Mu daripada syaitan jantan dan syaitan betina.'}]},
 {id:'keluar-tandas',t:'Keluar tandas',sumber:'HR Abu Dawud; Tirmizi',seg:[{ar:'غُفْرَانَكَ',ms:'Aku memohon keampunan-Mu.'}]},
 {id:'pakaian',t:'Memakai pakaian',sumber:'HR Abu Dawud',seg:[{ar:'اَلْحَمْدُ لِلّٰهِ الَّذِيْ كَسَانِيْ هٰذَا وَرَزَقَنِيْهِ، مِنْ غَيْرِ حَوْلٍ مِّنِّيْ وَلَا قُوَّةٍ',ms:'Segala puji bagi Allah yang memberiku pakaian ini dan mengurniakannya kepadaku tanpa daya dan kekuatan daripadaku.'}]},
 {id:'keluar-rumah',t:'Keluar rumah',sumber:'HR Abu Dawud; Tirmizi',seg:[{ar:'بِسْمِ اللّٰهِ، تَوَكَّلْتُ عَلَى اللّٰهِ، لَا حَوْلَ وَلَا قُوَّةَ اِلَّا بِاللّٰهِ',ms:'Dengan nama Allah, aku bertawakal kepada Allah. Tiada daya dan kekuatan melainkan dengan Allah.'}]},
 {id:'kenderaan',t:'Naik kenderaan',sumber:'Az-Zukhruf 13-14',seg:[{q:'43:13',dari:'سُبْحٰنَ',ms:'Maha Suci Tuhan yang telah memudahkan kenderaan ini untuk kami, sedang kami sebelum itu tidak terdaya menguasainya.'},{q:'43:14'}]},
 {id:'masuk-masjid',t:'Masuk dan keluar masjid',sumber:'HR Muslim',seg:[{h:'Masuk masjid',ar:'اَللّٰهُمَّ افْتَحْ لِيْٓ اَبْوَابَ رَحْمَتِكَ',ms:'Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.'},{h:'Keluar masjid',ar:'اَللّٰهُمَّ اِنِّيْٓ اَسْـَٔلُكَ مِنْ فَضْلِكَ',ms:'Ya Allah, aku memohon kurniaan-Mu.'}]},
 {id:'buka-puasa',t:'Berbuka puasa',sumber:'HR Abu Dawud',seg:[{ar:'اَللّٰهُمَّ لَكَ صُمْتُ، وَعَلٰى رِزْقِكَ اَفْطَرْتُ',ms:'Ya Allah, kerana-Mu aku berpuasa dan dengan rezeki-Mu aku berbuka.'},{ar:'ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوْقُ، وَثَبَتَ الْاَجْرُ اِنْ شَاۤءَ اللّٰهُ',ms:'Hilanglah dahaga, basahlah urat-urat, dan tetaplah pahala, insya-Allah.'}]},
 {id:'lailatulqadar',t:'Malam Lailatulqadar',sumber:'HR Tirmizi; Ibnu Majah',seg:[{ar:'اَللّٰهُمَّ اِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّيْ',ms:'Ya Allah, Engkau Maha Pemaaf dan suka memaafkan, maka maafkanlah aku.'}]},
 {id:'ibu-bapa',t:'Doa untuk ibu bapa',sumber:'Al-Isra’ 24; Ibrahim 41',seg:[{q:'17:24',dari:'رَّبِّ',ganti:['رَّبِّ','رَبِّ'],ms:'Wahai Tuhanku, cucurilah rahmat kepada mereka berdua sebagaimana mereka memelihara dan mendidikku semasa kecil.'},{q:'14:41'}]},
 {id:'terang-hati',t:'Belajar dan terang hati',sumber:'Taha 25-28, 114',seg:[{q:'20:25',dari:'رَبِّ',ms:'Wahai Tuhanku, lapangkanlah bagiku dadaku.'},{q:'20:26-28'},{q:'20:114',dari:'رَّبِّ',ganti:['رَّبِّ','رَبِّ'],ms:'Wahai Tuhanku, tambahilah ilmuku.'}]},
 {id:'sakit',t:'Menziarahi orang sakit',sumber:'HR Bukhari dan Muslim',seg:[{ar:'اَللّٰهُمَّ رَبَّ النَّاسِ، اَذْهِبِ الْبَأْسَ، اِشْفِ اَنْتَ الشَّافِيْ، لَا شِفَاۤءَ اِلَّا شِفَاۤؤُكَ، شِفَاۤءً لَّا يُغَادِرُ سَقَمًا',ms:'Ya Allah, Tuhan sekalian manusia, hilangkanlah penderitaan ini. Sembuhkanlah, Engkaulah Yang Menyembuhkan. Tiada kesembuhan melainkan kesembuhan-Mu, kesembuhan yang tidak meninggalkan sebarang penyakit.'}]},
 {id:'hutang',t:'Bebas hutang',sumber:'HR Tirmizi',seg:[{ar:'اَللّٰهُمَّ اكْفِنِيْ بِحَلَالِكَ عَنْ حَرَامِكَ، وَاَغْنِنِيْ بِفَضْلِكَ عَمَّنْ سِوَاكَ',ms:'Ya Allah, cukupkanlah aku dengan yang halal daripada yang haram, dan kayakanlah aku dengan kurniaan-Mu daripada selain-Mu.'}]},
 {id:'majlis',t:'Penutup majlis',sumber:'HR Tirmizi',seg:[{ar:'سُبْحَانَكَ اللّٰهُمَّ وَبِحَمْدِكَ، اَشْهَدُ اَنْ لَّآ اِلٰهَ اِلَّآ اَنْتَ، اَسْتَغْفِرُكَ وَاَتُوْبُ اِلَيْكَ',ms:'Maha Suci Engkau, ya Allah, dan dengan memuji-Mu. Aku bersaksi bahawa tiada Tuhan melainkan Engkau. Aku memohon ampun dan bertaubat kepada-Mu.'}]}
]}
];
})();
