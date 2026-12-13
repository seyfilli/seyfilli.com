// Tüm metinler ve projeler burada. Sayfalar bu dosyadan beslenir.
// VARSAYIMLAR (sahibin onaylaması gerekenler, `placeholder: true` ile işaretli):
//  - KAOPİT ekip bilgisi ("iki kişilik ekip") Pit Stop deposundaki notlardan çıkarıldı.
//  - Live Corp'un oyun tanımı ve ekip isimleri henüz yok.
import media from './media.json';

type Dim = [number, number];
const dim = (src: string): Dim => (media as Record<string, Dim>)[src] ?? (media as Record<string, Dim>)[src + '.webp'] ?? [1600, 900];

export type Media =
  | { kind: 'image'; src: string; alt: string; w: number; h: number; caption?: string }
  | { kind: 'video'; src: string; poster: string; alt: string; w: number; h: number; caption?: string }
  | { kind: 'youtube'; id: string; alt: string; w: number; h: number; caption?: string }
  | { kind: 'metric'; big: string; unit: string; caption: string; alt?: string; w?: number; h?: number };

export const img = (src: string, alt: string, caption?: string): Media => {
  const [w, h] = dim(src);
  return { kind: 'image', src, alt, w, h, caption };
};
export const vid = (base: string, alt: string, caption?: string): Media => {
  const [w, h] = dim(base + '.mp4');
  return { kind: 'video', src: base + '.mp4', poster: base + '-poster.jpg', alt, w, h, caption };
};

export type Project = {
  slug: string;
  no: string;
  title: string;
  titleLang?: 'en'; // İngilizce adlar Türkçe büyük harfe (İ) çevrilmesin
  short: string; // index satırında görünen tür
  kind: 'Oyun' | 'Web' | 'Perde' | 'Kurumsal' | 'Yapay zekâ';
  year: string;
  role: string;
  team: string;
  status: string;
  stack: string[];
  summary: string;
  cover: Media;
  thumb: string; // index önizlemesi (webp)
  context: string;
  idea: string;
  craft: Media[];
  notes?: string[]; // perde arkası maddeleri
  outcome: string;
  links?: { label: string; href: string }[];
  cta?: { label: string; href: string };
  featured?: boolean;
  placeholder?: boolean;
};

export const site = {
  name: 'Seyfullah Niyazi Tokmak',
  nick: 'seyfilli',
  role: 'Oyun ve Web Projeleri Geliştiriyorum',
  subrole: 'Yapay zekâ ile ürün geliştiren proje yöneticisi',
  url: 'https://seyfilli.com',
  description:
    'Seyfullah Niyazi Tokmak (seyfilli): perde işletmeleri için ERP, web siteleri ve Unity oyunları geliştiren, yapay zekâ ile ürün çıkaran proje yöneticisi.',
  email: 'seyfullahtokmak9@gmail.com',
  location: 'Çerkezköy, Tekirdağ',
  socials: [
    { label: 'GitHub', href: 'https://github.com/seyfilli' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/seyfullahniyazitokmak/' },
    { label: 'Instagram', href: 'https://www.instagram.com/seyfilli/' },
    { label: 'Kick', href: 'https://kick.com/seyfilli' },
  ],
};

export const about = {
  statement:
    'Babamın perde dükkânında büyüdüm. Ölçü defterini, telefonla verilen siparişleri, akılda tutulan bakiyeleri gördüm. Bugün aynı dükkânın yazılımını yapıyorum, bir yandan da arkadaşlarımla oyun geliştiriyorum.',
  honest:
    'Kodu yapay zekâ araçlarıyla yazıyorum. Fikir, ekran tasarımı, veri yapısı, test ve ürünün kendisi benden. Proje yöneticiliğinde öğrendiğim şey de bu: doğru soruyu sormak, sahaya gitmek, bitene kadar takip etmek.',
};

const yt = (id: string, alt: string, caption?: string): Media => ({ kind: 'youtube', id, alt, w: 1280, h: 720, caption });

export const projects: Project[] = [
  {
    slug: 'perde-erp',
    no: '01',
    title: 'Perde ERP',
    short: 'İşletme yönetim paneli',
    kind: 'Perde',
    year: '2026',
    role: 'Ürün sahibi, ekran tasarımı, yapay zekâ ile geliştirme',
    team: 'Tek kişi',
    status: 'Yayında, dükkânda kullanılıyor',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'MySQL', 'NextAuth', 'Recharts', 'Excel içe aktarma', 'Coolify'],
    summary:
      'Babamın perde dükkânı için yaptığım işletme yönetim paneli. Ölçüden siparişe, stoktan tahsilata kadar bir perdecinin bütün işi tek ekranda.',
    cover: vid('/media/perde-erp/olcu-girisi', 'Perde ERP: bir müşteriye salon ve yatak odası için pencere ölçüleri giriliyor'),
    thumb: '/media/perde-erp/olcu-kart',
    context:
      'Perdecide iş kâğıt kalemle yürür. Ölçü arabada unutulan bir deftere yazılır, sipariş telefonda konuşulur, kalan bakiye akılda tutulur. Sahadaki ustanın en sık sorusu bile bellidir: kâğıt kalem var mı?',
    idea:
      'Ölçü sahada doğrudan müşterinin sayfasına girilsin. Usta pencereyi ölçerken pile oranını ve çatı katı olup olmadığını işaretlesin; kumaş metrajını ve fiyatı sistem hesaplasın. Ürün girerken maliyet yazılınca kâr oranına göre satış fiyatı kendiliğinden çıksın.',
    craft: [
      { kind: 'metric', big: '320 cm × 2,5', unit: '= 8 m tül', caption: 'Usta balkon kapısının enini yazıp pile oranını seçiyor; kumaş metrajını sistem çıkarıyor.' },
      vid('/media/perde-erp/olcu-girisi', 'Mekân, oda ve pencere ölçüsü girişi', 'Sahada: mekân, oda ve pencere ölçüleri tek formda giriliyor.'),
      img('/media/perde-erp/olcu-kart', 'Müşteri kartında Salon ve Yatak Odası için kayıtlı pencere ölçüleri ve pile oranları', 'Kaydedilen ölçüler müşteri kartında kalıyor. Usta da dükkân da aynı listeye bakıyor.'),
      vid('/media/perde-erp/urun-secimi', 'Her pencereye katalogdan ürün seçiliyor', 'Her pencereye katalogdan marka, model ve renk seçiliyor.'),
      img('/media/perde-erp/siparis-ozeti', 'Sipariş özeti: oda, pencere, ürün, renk ve metraj', 'Sipariş özeti kendiliğinden oluşuyor; onaylanınca stok seçilen depodan düşüyor. (Fiyatlar gizlendi.)'),
    ],
    notes: [
      'Sipariş kanbanı ve iş kuyruğu',
      'Perde yıkama takibi',
      'Saha ve montaj takvimi, randevu onayı',
      'Depo bazlı stok, stok hareketleri ve stok tahmini',
      'Tedarikçi carisi, gelir gider, finans ve satış raporları',
      'Excel ile toplu fiyat yükleme',
      'Müşteri portalı, SMS bildirimleri ve dükkân vitrini',
    ],
    outcome:
      'Panel yayında ve dükkânın günlük işini taşıyor. Şimdi başka perdecilerin de kullanabileceği hale getiriyorum. Perde işiniz varsa demo için yazın.',
    cta: { label: 'Firmanız için demo isteyin', href: 'mailto:seyfullahtokmak9@gmail.com?subject=Perde%20ERP%20demo' },
    featured: true,
  },
  {
    slug: 'kaopit',
    no: '02',
    title: 'KAOPİT',
    short: 'Co-op pit stop oyunu',
    kind: 'Oyun',
    year: '2026',
    role: 'Oyun tasarımı, yapay zekâ ile geliştirme, test',
    team: 'İki kişilik ekip',
    status: 'Geliştiriliyor',
    stack: ['Unity 6', 'C#', 'URP', 'Mirror', 'Steamworks', 'Cinemachine', 'Blender'],
    summary:
      'Pit ekibi ve direktör olarak oynanan, kaotik, birinci şahıs bir co-op parti oyunu. Lastik taşı, kriko kaldır, araç pitten çıkmadan işi bitir.',
    cover: img('/media/kaopit/menu', 'KAOPİT ana menüsü: kırmızı tulumlu pit ekibi aracın başında'),
    thumb: '/media/kaopit/pit-2',
    context:
      'Bir pit stop iki saniyede biter ama arkasında koca bir ekip koşturur. KAOPİT o iki saniyeyi arkadaşlarla oynanan bir kaosa çeviriyor: lastikler taşınır, aletler bozulur, direktör pit duvarından bağırır.',
    idea:
      'Her oyuncu bir iş üstlenir. Biri direktördür; lastik ve strateji kararı ondadır, gerekirse pite iner. Garajlar oda oda kurulu, komşu takımın garajına girip parça çalınabilir, yağmur yarışın ortasında bütün planı değiştirir.',
    craft: [
      img('/media/kaopit/pit-1', 'Araç pitte, mekanik botlar lastik söküyor', 'Araç pitte. Üstte pit süresi, sağda iş listesi: kriko, dört lastik, yakıt.'),
      img('/media/kaopit/director', 'Direktör paneli: pist haritası, mod seçimi ve pit çağrısı', 'Direktör paneli: pist, tur süresi, sürüş modu (atak, normal, koruma) ve pit çağrısı.'),
      img('/media/kaopit/press', 'Yarış sonrası basın toplantısı salonu', 'Yarış sonrası basın toplantısı. Verilen cevaplar ekibin motivasyonunu değiştiriyor.'),
      img('/media/kaopit/bench', 'Tamir masasında somun sıkma mini oyunu', 'Tamir masası: bozulan alet, somunlar yeşil bölgede bırakılarak onarılıyor.'),
      img('/media/kaopit/thief', 'Komşu garajdan parça çalan oyuncu kapıdan kaçıyor', 'Komşu garajdan parça çalmak serbest. Yakalanırsan bekçi peşine düşer.'),
    ],
    notes: [
      'Kariyer modu, dört lig ve Ar-Ge ağacı',
      'Yağmur, yağ ve soğutma gibi yarış koşulları',
      'Steam üzerinden arkadaşlarla çevrim içi',
      'Karakterler ve dekor Blender ile koddan üretiliyor',
    ],
    outcome:
      'Kariyer modu, ligler, Ar-Ge ve basın toplantısı oynanabilir durumda. Arkadaşlarla Steam üzerinden test ediliyor; çıkış tarihi henüz yok.',
    featured: true,
    placeholder: true,
  },
  {
    slug: 'ikbal-perde',
    no: '03',
    title: 'İkbal Perde',
    short: 'Yapay zekâ destekli web sitesi',
    kind: 'Web',
    year: '2026',
    role: 'Ürün sahibi, tasarım, yapay zekâ ile geliştirme, tanıtım videoları',
    team: 'İlk kurulum Eren Kılınç ile; bugün tek kişi',
    status: 'Yayında',
    stack: ['Next.js', 'Tailwind CSS', 'MySQL', 'MinIO', 'Google Gemini', 'Docker', 'Coolify', 'Remotion'],
    summary:
      'Aile dükkânımızın sitesi. Ziyaretçi odasının fotoğrafını yüklüyor, seçtiği perdeyi yapay zekâ ile kendi odasında görüyor.',
    cover: vid('/media/ikbal-perde/site', 'ikbalperde.com ana sayfasında aşağı kaydırma'),
    thumb: '/media/ikbal-perde/ai-oda',
    context:
      'Dükkânda en çok duyduğumuz soru hep aynıydı: “Bu perde benim odamda nasıl durur?” Numune kartı ne kadar iyi olursa olsun, müşteri kendi salonunu hayal etmek zorunda kalıyordu.',
    idea:
      'Oda fotoğrafı ile perde görseli Gemini ile birleşiyor ve perde odaya asılmış gibi görünüyor. Siteye randevu alma, hizmetler, blog ve yönetim paneli eklendi; sosyal medya videolarını da kodla üretiyorum.',
    craft: [
      img('/media/ikbal-perde/ai-oda', 'Öncesi ve sonrası: boş salon ve yapay zekâ ile perde eklenmiş hali', 'Öncesi, sonrası: yapay zekâ perdeyi ziyaretçinin odasına yerleştiriyor.'),
      vid('/media/ikbal-perde/tanitim', 'Dikey tanıtım videosu: odalara takılan perdeler', 'Instagram için tanıtım videoları Remotion ile koddan üretiliyor.'),
    ],
    outcome:
      'ikbalperde.com yayında. İlk kurulumu ev arkadaşım Eren Kılınç ile gece gündüz birlikte yaptık; sunucu tarafında çok yardımı dokundu. Bugün geliştirmenin tamamını ben sürdürüyorum.',
    links: [{ label: 'ikbalperde.com', href: 'https://ikbalperde.com/' }],
  },
  {
    slug: 'kick-klip',
    no: '04',
    title: 'Kick Klip Sistemi',
    short: 'Yapay zekâ ile otomatik klip',
    kind: 'Yapay zekâ',
    year: '2026',
    role: 'Fikir, kurgu, yapay zekâ ile geliştirme',
    team: 'Tek kişi',
    status: 'Kendi yayınlarımda çalışıyor',
    stack: ['Python', 'FastAPI', 'faster-whisper', 'Ollama (Llama 3)', 'FFmpeg', 'EasyOCR', 'DeepFace', 'n8n', 'Docker'],
    summary:
      'Saatlerce süren yayın kaydından viral olabilecek anları bulup klip haline getiren, tamamen bilgisayarımda çalışan bir yapay zekâ servisi.',
    cover: vid('/media/kick/ornek-klip', 'Sistemin bir yayından otomatik kestiği oyun klibi'),
    thumb: '/media/kick/kapak',
    context:
      'Kick üzerinde yayın açıyorum: bazen oyun, bazen n8n öğrenirken sohbet. Dört saatlik bir kayıttan klip çıkarmak, yayının kendisinden uzun sürüyordu.',
    idea:
      'Kayıt parça parça indiriliyor, ses yazıya dökülüyor. Yayında “klip al” dediğim an, sesin patladığı yerler ve sohbette KEKW, W yağan saniyeler işaretleniyor. Llama 3 her anı okuyup klibe değer mi diye karar veriyor; FFmpeg kesiyor, altyazıyı basıyor, n8n bitince e-posta atıyor.',
    craft: [
      img('/media/kick/kapak', 'Kick yayınından Instagram’a otomatik klip akışını anlatan görsel', 'Yayından Instagram’a: kayıt, analiz, klip.'),
      vid('/media/kick/ornek-klip', 'Yayıncının “klip al” komutuyla kesilen örnek klip', 'Yayın sırasında verdiğim “klip al” komutuyla kesilen bir an.'),
    ],
    notes: [
      'Yayıncı komutuyla kesim: “klip al”, “bunu kaydet”',
      'Ses patlaması ve sohbet yoğunluğu analizi (OCR)',
      'İsteğe bağlı yüz ifadesi filtresi',
      'Bitince n8n webhook ile e-posta',
    ],
    outcome: 'Tek bir yayın kaydından 166 klip çıkardı. Kod GitHub’da açık.',
    links: [{ label: 'GitHub: seyfilli/kick', href: 'https://github.com/seyfilli/kick' }],
  },
  {
    slug: 'pratik-bilisim',
    no: '05',
    title: 'Pratik Bilişim',
    short: 'Proje yöneticiliği',
    kind: 'Kurumsal',
    year: '2025-2026',
    role: 'Proje yöneticisi',
    team: 'Yazılım ekibiyle birlikte',
    status: '1 yıl 3 ay, Erzurum',
    stack: ['Saha ziyaretleri', 'Test ve sürüm duyuruları', 'Kullanıcı eğitimleri', 'n8n otomasyonları', 'React', 'Vite', 'Tailwind CSS'],
    summary:
      '140 hastanede kurulu IVR, SMS, çağrı merkezi ve kiosk sistemleri geliştiren bir şirkette proje yöneticiliği.',
    cover: vid('/media/pratik/ivr-site', 'Pratik Bilişim’in eski tanıtım sitesinde aşağı kaydırma'),
    thumb: '/media/pratik/kiosk',
    context:
      'Pratik Bilişim hastanelerin hasta iletişimini yönetiyor: randevu hatırlatma, çağrı merkezi, sonuç bildirimi, kiosk. Yazılım ekibi geliştiriyor, hastaneler sahada kullanıyor; arada bir köprü gerekiyordu.',
    idea:
      'Hastanelere saha ziyaretlerine gittim, yazılım ekibinin geliştirdiği yeni özellikleri test edip duyurdum, kullanıcı eğitimlerini verdim. Şirket içi işler için n8n ile otomasyonlar kurdum (içerikleri gizli). Şirketin önceki tanıtım sitesini ben yaptım.',
    craft: [
      vid('/media/pratik/ivr-site', 'Pratik Bilişim tanıtım sitesi', 'Şirketin önceki tanıtım sitesi: React, Vite ve Tailwind CSS.'),
      img('/media/pratik/kiosk', 'Pratik Kiosk ekibi hastanede kiosk cihazının yanında', 'Pratik Kiosk: özel hastanelerde kayıt ve ödeme için geliştirilen kiosk. Ekipteydim.'),
      img('/media/pratik/gitex', 'GITEX Global 2025 Dubai’de Türkiye standında', 'GITEX Global 2025, Dubai. Kiosk cihazları için SUNMI ile anlaşma bu fuarda yapıldı.'),
    ],
    outcome:
      'Kiosk projesi hastanelerde kullanılmaya başladı; GITEX’te SUNMI ile cihaz anlaşmasını görüşüp tamamladık. Ağustos 2025 ile Kasım 2026 arasında çalıştım.',
  },
  {
    slug: 'live-corp',
    no: '06',
    title: 'Live Corp: The Experiment',
    titleLang: 'en',
    short: 'Bootcamp oyunu',
    kind: 'Oyun',
    year: '2023',
    role: 'Geliştirici, ekip üyesi',
    team: 'Beş kişilik ekip',
    status: '168 takım arasında ilk 7',
    stack: ['Unity', 'C#'],
    summary:
      'Google Oyun ve Uygulama Akademisi bootcamp’inde beş kişilik ekiple geliştirdiğimiz, 168 takım arasında ilk yediye giren oyun.',
    cover: yt('sN1gRNlNFZ4', 'Live Corp: The Experiment tanıtım videosu'),
    thumb: '/media/live-corp/kapak',
    context:
      'Google Oyun ve Uygulama Akademisi’nin ikinci döneminde bootcamp sonunda bir oyun teslim etmemiz gerekiyordu. Beş kişiydik ve ilk kez gerçek bir ekip olarak oyun çıkarıyorduk.',
    idea:
      'Geliştirdiğim ilk uzun soluklu oyundu. Ekibin yönlendirmeleriyle geliştirmeye yardım ettim; bir oyunun fikirden teslime nasıl ilerlediğini, ekip içinde nasıl iş bölüşüldüğünü burada öğrendim. Oyunun tanıtımını aşağıdaki videoda izleyebilirsiniz.',
    craft: [yt('sN1gRNlNFZ4', 'Live Corp: The Experiment oynanış videosu', 'Bootcamp teslim videosu.')],
    outcome:
      'Oyun 168 takım arasında ilk yediye girdi; akademiyi dereceyle bitirdim. Aynı yıl Teknofest İzmir’de Oyun Teknolojileri alanında sergiledik.',
    placeholder: true,
  },
];

export const archive = [
  { title: 'AstralEvision', note: 'Unity ile 3D endless runner, tek başıma', year: '2023', href: 'https://github.com/seyfilli/AstralEvision' },
  { title: 'Basketball on the Road', note: 'Bir eğitim kapsamında üç kişiyle', year: '2023', href: 'https://github.com/seyfilli/BasketballOnTheRoad' },
];

export type Step = { year: string; title: string; text: string; photo?: Media; href?: string; placeholder?: boolean };
export const journey: Step[] = [
  { year: '2019', title: 'İlk HTML dersi', text: 'Korona döneminde evde aldığım ilk HTML eğitimi. Küçüklükten gelen merak burada yazılıma döndü.' },
  { year: '2022', title: 'Atatürk Üniversitesi', text: 'Yönetim Bilişim Sistemleri. 2026’da mezun oldum.' },
  { year: '2023', title: 'Google Oyun ve Uygulama Akademisi', text: 'İkinci dönem; dereceyle bitirdim. Live Corp 168 takım arasında ilk yediye girdi.' },
  { year: '2023', title: 'Teknofest İzmir', text: 'Live Corp’u Oyun Teknolojileri alanında sergiledik.' },
  { year: '2023', title: 'MBO Yazılım', text: 'Temmuz ile Eylül arası Unity Developer stajı, Erzurum.' },
  { year: '2024', title: 'JoyGame', text: 'Yaz döneminde yapay zekâ biriminde staj, İstanbul.' },
  {
    year: '2024',
    title: 'Öğrenci toplulukları',
    text: 'GDG on Campus Atatürk Üniversitesi’nde Organizer Lead, kurucusu olduğumuz ATASOFT kulübünde kurucu başkan yardımcısı.',
    photo: img('/media/yolculuk/gdg-ekip', 'GDG on Campus çekirdek ekibi kahvaltıda'),
    href: '/topluluklar/',
  },
  {
    year: '2025',
    title: 'Pratik Bilişim',
    text: 'Ağustos 2025’te proje yöneticisi olarak başladım. Ekimde GITEX Global için Dubai’deydim.',
    photo: img('/media/pratik/gitex', 'GITEX Dubai’de Yıldız Teknopark standında dört kişi'),
  },
  { year: '2026', title: 'Kendi işlerim', text: 'Perde ERP, ikbalperde.com, Kick klip sistemi ve KAOPİT.' },
];

// Öğrenci toplulukları sayfası (/topluluklar/)
export type Community = { name: string; role: string; years: string; text: string; items?: string[]; photos: Media[]; placeholder?: boolean };
export const communities: Community[] = [
  {
    name: 'GDG on Campus Atatürk Üniversitesi',
    role: 'Organizer Lead',
    years: '2024-2025',
    text: 'Google Developer Groups’un kampüs topluluğunu yönettim. Ekiple birlikte etkinlikler planladık, konuşmacılar bulduk, öğrencileri teknolojiyle buluşturduk.',
    items: ['DevFest Erzurum', 'Ata Game Ideathon', 'Kadına Şiddete Dur De', 'Dijital pazarlama eğitimleri'],
    photos: [
      img('/media/yolculuk/gdg-ekip', 'GDG on Campus çekirdek ekibi kahvaltıda', 'Çekirdek ekip, bir dönem sonu kahvaltısında.'),
      img('/media/yolculuk/gdg-sertifika', 'Google’dan GDG on Campus Organizer Lead katılım sertifikası', 'Google’dan 2024-2025 dönemi Organizer Lead sertifikası.'),
    ],
  },
  {
    name: 'ATASOFT',
    role: 'Kurucu başkan yardımcısı',
    years: 'Atatürk Üniversitesi',
    text: 'Üniversitede arkadaşlarımla kurduğumuz yazılım kulübü. Kulübün kuruluşunda yer aldım ve başkan yardımcısı olarak görev yaptım.',
    photos: [],
    placeholder: true,
  },
];
