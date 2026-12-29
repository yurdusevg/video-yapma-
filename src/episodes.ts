export type EpisodeCaption = {
  startFrame: number;
  endFrame: number;
  text: string;
  tone?: "bordo" | "gold" | "neutral";
};

export type EpisodeBeat = {
  id: string;
  title: string;
  startFrame: number;
  durationInFrames: number;
  location: string;
  cameraNote: string;
  visualFocus: string;
};

export type EpisodeSpec = {
  episode: number;
  code: string;
  title: string;
  durationInFrames: number; // 3600 frames = 120s @ 30fps
  hasDecision: false; // İlk 10 bölümde karar yok
  cliffhanger: string;
  beats: EpisodeBeat[];
  captions: EpisodeCaption[];
};

export const EPISODES: EpisodeSpec[] = [
  {
    episode: 1,
    code: "EP01",
    title: "Eşik ve Bordo Ceket",
    durationInFrames: 3600,
    hasDecision: false,
    cliffhanger: "Erdem üç saati gösterip gülümser; tavan kirişi tam o an gıcırdar.",
    beats: [
      {
        id: "ep01-b1",
        title: "Dayı Evinin Eşiği",
        startFrame: 0,
        durationInFrames: 900,
        location: "Dayı Evi - Giriş Holü",
        cameraNote: "Yavaş dikey tilt (ayakkabı izlerinden bordo yakaya)",
        visualFocus: "Mehmet bordo ceketi ve not defteriyle eşikten içeri adım atar",
      },
      {
        id: "ep01-b2",
        title: "Erdem'in Zaman Makinesi",
        startFrame: 900,
        durationInFrames: 900,
        location: "Dayı Evi - Salon",
        cameraNote: "Orta plan, üç farklı duvar/masa saati arası kesme",
        visualFocus: "Erdem üç farklı saati 'zaman makinesi' diye abartarak tanıtır",
      },
      {
        id: "ep01-b3",
        title: "Not Defterinde İlk Şaka",
        startFrame: 1800,
        durationInFrames: 900,
        location: "Dayı Evi - Oturma Odası",
        cameraNote: "İkili kadraj, meraklı ve sıcak ışık",
        visualFocus: "Mehmet gülerek Gün 01 sayfasına saat farklarını yazar",
      },
      {
        id: "ep01-b4",
        title: "Gizemli Gıcırtı",
        startFrame: 2700,
        durationInFrames: 900,
        location: "Dayı Evi - Hol / Tavan",
        cameraNote: "Yukarı açı, ikisinin aynı anda başını kaldırması",
        visualFocus: "Kedi mi, rüzgar mı? İkisi gizlice tahmin yürütür",
      },
    ],
    captions: [
      { startFrame: 45, endFrame: 240, text: "Mehmet bordo ceketiyle Dayı evinin eşiğinden içeri girdi.", tone: "bordo" },
      { startFrame: 280, endFrame: 480, text: "Burası sessiz olmalıydı ama Erdem çoktan plan yapmıştı.", tone: "neutral" },
      { startFrame: 960, endFrame: 1220, text: "Erdem: 'Bak bu üç saat zaman makinesi, hangisine bakarsan ona gidersin.'", tone: "gold" },
      { startFrame: 1880, endFrame: 2150, text: "Mehmet not defterini açıp güldü: 'Gün 01, evin fiziği bozuk.'", tone: "bordo" },
      { startFrame: 2820, endFrame: 3150, text: "Tam o an tavan gıcırdadı; ikisi de nefesini tutup yukarı baktı.", tone: "gold" },
      { startFrame: 3220, endFrame: 3520, text: "Şaka mıydı, yoksa içeride başka bir şey mi uyanıyordu?", tone: "neutral" },
    ],
  },
  {
    episode: 2,
    code: "EP02",
    title: "Saat Oyunu",
    durationInFrames: 3600,
    hasDecision: false,
    cliffhanger: "Tavan kirişi bir kez daha esner; bu kez ritimli bir vuruş gibidir.",
    beats: [
      { id: "ep02-b1", title: "Üç Saatin Yarışı", startFrame: 0, durationInFrames: 1200, location: "Salon", cameraNote: "Kadranlar arası hızlı kesme", visualFocus: "Erdem kronometre tutar, Mehmet farkları hesaplar" },
      { id: "ep02-b2", title: "Kedi mi, Hayalet mi?", startFrame: 1200, durationInFrames: 1200, location: "Merdiven Altı", cameraNote: "İkili yakın plan", visualFocus: "İkisi tavan gıcırtısının kaynağı üzerine iddiaya girer" },
      { id: "ep02-b3", title: "Ritimli Gıcırtı", startFrame: 2400, durationInFrames: 1200, location: "Üst Hol", cameraNote: "Yavaş yukarı tilt", visualFocus: "Sesin rastgele değil, düzenli geldiğini fark ederler" },
    ],
    captions: [
      { startFrame: 60, endFrame: 320, text: "Erdem'e göre salon saati hep on dakika geride yaşıyordu.", tone: "gold" },
      { startFrame: 1320, endFrame: 1620, text: "Mehmet: 'Bence kedi.' Erdem: 'Kedi değilse iddiayı kaybedersin.'", tone: "bordo" },
      { startFrame: 2650, endFrame: 3450, text: "Tahta bir kez daha esnedi; ama bu kez iki vuruş arası eşitti.", tone: "neutral" },
    ],
  },
  {
    episode: 3,
    code: "EP03",
    title: "Kroki ve Hazine Haritası",
    durationInFrames: 3600,
    hasDecision: false,
    cliffhanger: "Haritadaki eksik köşe doğrudan akşam avlusunu işaret eder.",
    beats: [
      { id: "ep03-b1", title: "Mutfaktaki Yarım Harita", startFrame: 0, durationInFrames: 1800, location: "Mutfak", cameraNote: "Üstten masa çekimi", visualFocus: "Yırtık mutfak krokisini hazine haritasına çevirirler" },
      { id: "ep03-b2", title: "Çay Kokusu ve Gizli Çizgi", startFrame: 1800, durationInFrames: 1800, location: "Mutfak Masası", cameraNote: "Omuz üstü kadraj", visualFocus: "Erdem kırmızı kalemle sahte bir X işareti ekler" },
    ],
    captions: [
      { startFrame: 90, endFrame: 380, text: "Mutfak çekmecesinden çıkan yarım kroki ikisini bir anda kaptan yaptı.", tone: "gold" },
      { startFrame: 2100, endFrame: 3400, text: "Çizginin bittiği yer bahçedeki eski avluya çıkıyordu.", tone: "bordo" },
    ],
  },
  {
    episode: 4,
    code: "EP04",
    title: "Avlu Keşfi",
    durationInFrames: 3600,
    hasDecision: false,
    cliffhanger: "Çamur izi avludan eve doğru değil, kilerin yan duvarına gider.",
    beats: [
      { id: "ep04-b1", title: "Akşam Avlusu", startFrame: 0, durationInFrames: 1800, location: "Arka Avlu", cameraNote: "Geniş açı, alçak el feneri ışığı", visualFocus: "Erdem'in eski el feneriyle taş yolu tararlar" },
      { id: "ep04-b2", title: "Çamur Espirisi ve Kapışma", startFrame: 1800, durationInFrames: 1800, location: "Avlu Çamuru", cameraNote: "Hareketli ikili kadraj", visualFocus: "Biri çamura basar, Erdem'in esprisiyle şakacı bir kapışma çıkar" },
    ],
    captions: [
      { startFrame: 80, endFrame: 350, text: "Ayakkabı çamura gömülünce Erdem kahkahayı patlattı.", tone: "gold" },
      { startFrame: 2050, endFrame: 3400, text: "Şaka bittiğinde ikisi de fenerin gösterdiği o garip ize baktı.", tone: "bordo" },
    ],
  },
  {
    episode: 5,
    code: "EP05",
    title: "Kiler Baskını",
    durationInFrames: 3600,
    hasDecision: false,
    cliffhanger: "Etiketsiz kutulardan birinin dibinde tarih atılmamış bir çizim bulurlar.",
    beats: [
      { id: "ep05-b1", title: "Etiketsiz Kutular", startFrame: 0, durationInFrames: 1800, location: "Kiler", cameraNote: "Fener ışığında tarama", visualFocus: "Eski şapkalar, şallar ve anahtar kutuları arasında keşif" },
      { id: "ep05-b2", title: "Gölge Tiyatrosu", startFrame: 1800, durationInFrames: 1800, location: "Kiler Duvarı", cameraNote: "Duvara yansıyan büyük gölgeler", visualFocus: "Kılık değiştirip el feneriyle gölge tiyatrosu yaparlar" },
    ],
    captions: [
      { startFrame: 90, endFrame: 380, text: "Kilerdeki etiketsiz kutular bir anda sahne kostümüne döndü.", tone: "neutral" },
      { startFrame: 2100, endFrame: 3400, text: "Fenerin ışığında duvardaki gölgeler büyüdü; ikisi de gülmeyi bıraktı.", tone: "gold" },
    ],
  },
  {
    episode: 6,
    code: "EP06",
    title: "Gece Nöbeti",
    durationInFrames: 3600,
    hasDecision: false,
    cliffhanger: "Camdaki ince çizgi silinir; içeriden tek bir fısıltı duyulur.",
    beats: [
      { id: "ep06-b1", title: "Nöbet Planı", startFrame: 0, durationInFrames: 1800, location: "Pencere Önü", cameraNote: "Sabit orta plan, mavi gece tonu", visualFocus: "Erdem pillerini kontrol eder, Mehmet not defterini hazırlar" },
      { id: "ep06-b2", title: "Camdaki Çizgi", startFrame: 1800, durationInFrames: 1800, location: "Salondaki Pencere", cameraNote: "Yavaş yakınlaşma", visualFocus: "Gece camındaki çizgiyi görünce şaka biter, fısıltı başlar" },
    ],
    captions: [
      { startFrame: 90, endFrame: 380, text: "İlk kez ikisi de aynı anda sustu.", tone: "neutral" },
      { startFrame: 2100, endFrame: 3400, text: "Camdaki ince çizgi parladı; ardından hafif bir fısıltı geldi.", tone: "bordo" },
    ],
  },
  {
    episode: 7,
    code: "EP07",
    title: "Atölye Dedektifleri",
    durationInFrames: 3600,
    hasDecision: false,
    cliffhanger: "Eksik aletin yerinde sadece pirinç bir düğme ve yağ izi kalmıştır.",
    beats: [
      { id: "ep07-b1", title: "Eksik Alet", startFrame: 0, durationInFrames: 1800, location: "Atölye", cameraNote: "Raf ve tezgah taraması", visualFocus: "İkisi dedektif gibi eksik aletin yerini arar" },
      { id: "ep07-b2", title: "Tezgahın Altındaki İz", startFrame: 1800, durationInFrames: 1800, location: "Atölye Zemini", cameraNote: "Alçak açı yakın plan", visualFocus: "Tozun üzerinde taze bir iz ve küçük bir not bulurlar" },
    ],
    captions: [
      { startFrame: 90, endFrame: 380, text: "Mehmet ve Erdem atölyeyi bir dedektif bürosuna çevirdi.", tone: "gold" },
      { startFrame: 2100, endFrame: 3400, text: "Alet yoktu ama tozun üzerinde biri onu az önce almış gibi iz vardı.", tone: "bordo" },
    ],
  },
  {
    episode: 8,
    code: "EP08",
    title: "Radyo Avı",
    durationInFrames: 3600,
    hasDecision: false,
    cliffhanger: "Parazitin içinden net tek bir kelime yankılanır ve radyo susar.",
    beats: [
      { id: "ep08-b1", title: "Kayan Frekans", startFrame: 0, durationInFrames: 1800, location: "Oturma Odası", cameraNote: "Radyo düğmesi yakın plan", visualFocus: "Sinyali 'uzay ya da eski istasyon' sanıp kurcalarlar" },
      { id: "ep08-b2", title: "Tek Kelimelik Yankı", startFrame: 1800, durationInFrames: 1800, location: "Oturma Odası", cameraNote: "İkili sabit kadraj", visualFocus: "Yankı ikisini de bir anda susturur" },
    ],
    captions: [
      { startFrame: 90, endFrame: 380, text: "Erdem: 'Uzaylılar mı, eski bir istasyon mu? Biraz daha çevir!'", tone: "gold" },
      { startFrame: 2100, endFrame: 3400, text: "Parazitin içinden tek bir kelime yankılandı; ikisi de dondu kaldı.", tone: "bordo" },
    ],
  },
  {
    episode: 9,
    code: "EP09",
    title: "Defter ve Şifreler",
    durationInFrames: 3600,
    hasDecision: false,
    cliffhanger: "Defterdeki yirminci gün çiziklerinin altı kurşun kalemle zaten çizilmiştir.",
    beats: [
      { id: "ep09-b1", title: "Yirminci Gün Çizikleri", startFrame: 0, durationInFrames: 1800, location: "Pencere Önü", cameraNote: "Defter sayfası yakın plan", visualFocus: "Mehmet'in not defterine kendi ufak şifrelerini eklerler" },
      { id: "ep09-b2", title: "Eski Mürekkep", startFrame: 1800, durationInFrames: 1800, location: "Masa Lambası", cameraNote: "Işık altında sayfa", visualFocus: "Yenge'nin eski defterindeki aynı çizgiyi hatırlarlar" },
    ],
    captions: [
      { startFrame: 90, endFrame: 380, text: "Kendi ufak şifrelerini eklerken defterin büyüsü daha da derinleşti.", tone: "gold" },
      { startFrame: 2100, endFrame: 3400, text: "Ama yirminci gün çiziklerini onlardan önce bir başkası atmıştı.", tone: "bordo" },
    ],
  },
  {
    episode: 10,
    code: "EP10",
    title: "İki Kapı",
    durationInFrames: 3600,
    hasDecision: false,
    cliffhanger: "Yenge'nin çayı ve Dayı'nın sessiz bakışı arasında büyük kırılma 11. bölüme kalır.",
    beats: [
      { id: "ep10-b1", title: "Yenge'nin Çayı", startFrame: 0, durationInFrames: 1200, location: "Oturma Odası", cameraNote: "Çay bardağı buharı ve gözlemci bakış", visualFocus: "Yenge mürdüm hırkası ve eski defteriyle çayı bırakır" },
      { id: "ep10-b2", title: "Dayı'nın Sessiz Bakışı", startFrame: 1200, durationInFrames: 1200, location: "Üst Koridor", cameraNote: "Fener ve anahtarlık yakın plan", visualFocus: "Dayı kemerindeki eski anahtarlara dokunmadan iki kapıya bakar" },
      { id: "ep10-b3", title: "11. Bölüme Kalan Kırılma", startFrame: 2400, durationInFrames: 1200, location: "İki Kapının Arası", cameraNote: "Yavaş geri çekilme", visualFocus: "Mehmet ve Erdem yan yana durur; büyük kırılma 11. bölüme kalır" },
    ],
    captions: [
      { startFrame: 80, endFrame: 380, text: "Yenge sıcak çayı bıraktı; gözleri her şeyi biliyor gibiydi.", tone: "neutral" },
      { startFrame: 1320, endFrame: 1700, text: "Dayı tek kelime etmedi; elindeki anahtarlık bir kez şıngırdadı.", tone: "gold" },
      { startFrame: 2550, endFrame: 3450, text: "İki kapı önlerindeydi… Büyük kırılma 11. bölüme kaldı.", tone: "bordo" },
    ],
  },
];
