import type { UiTexts } from '../types';

const digits = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
const decimal = (n: number, places = 1) => String(+n.toFixed(places)).replace('.', ',');
const ordinal = (n: number) => `${n}.`;
const MONTHS = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
const TURKEY_KM2 = 783_562;

const ui: UiTexts = {
  format: {
    digits,
    decimal,
    ordinal,
    date: (day, month) => `${day} ${MONTHS[month]}`,
    area: (km2) => `${digits(km2)} km²`,
  },

  site: {
    name: 'ABD yol atlası',
    tagline: '50 eyaleti haritada öğren, oyunla sına, yoldan tanı.',
    skip: 'Ana içeriğe geç',
    nav: 'Bölümler',
    language: 'Dil',
    alsoHere: 'Bu sayfanın Türkçesi de var',
    close: 'Kapat',
    plates: 'plaka',
    footer:
      'Nüfus: 2020 ABD nüfus sayımı. Yüzölçümü: ABD Nüfus Sayım Bürosu, su alanları dahil. Seçici oyları: 2024 ve 2028 seçimleri için. Sonuçların yalnızca bu tarayıcıda saklanır.',
    disclaimer: 'Bağımsız bir eğitim projesidir, GeoGuessr ve OpenGuesser ile bağlantısı yoktur.',
    support: 'Projeye destek ol',
    ad: 'Reklam',
    notFound: 'Bu yol hiçbir yere çıkmıyor',
    notFoundText: 'Aradığın sayfa yok ya da adresi değişmiş.',
    toMap: 'Haritaya dön',
    noScript:
      'Harita ve oyunlar için tarayıcında JavaScript açık olmalı. Eyalet sayfaları JavaScript olmadan da okunur.',
  },

  pages: {
    home: {
      nav: 'Canlı harita',
      title: 'ABD haritası: 50 eyalet, başkentler ve yerel saat',
      description:
        'Türkçe etkileşimli ABD haritası: eyaletler, başkentler, saat dilimleri, nüfus ve birliğe katılma tarihi.',
    },
    states: {
      nav: 'Eyaletler',
      title: 'ABD’nin 50 eyaleti: liste, başkentler ve kısaltmalar',
      description:
        'Bölgelere göre 50 eyaletin tamamı: adı, başkenti, posta kodu ve her eyalet için ayrı bir sayfa.',
    },
    route: {
      nav: 'Öğrenme yolu',
      title: 'ABD eyaletlerini 9 durakta öğren',
      description: '50 eyalet 9 küçük gruba ayrıldı. Önce kartlara bak, sonra testi çöz.',
    },
    games: {
      nav: 'Oyunlar',
      title: 'ABD haritası oyunları: eyaletler ve başkentler',
      description:
        'Eyaleti bul, başkentler, siluet, rota kur, 10 dakikada 50 eyalet ve ABD bilgi yarışması. Ücretsiz, üyeliksiz.',
    },
    street: {
      nav: 'Yoldan tanı',
      title: 'GeoGuessr ve OpenGuesser için ABD eyalet ipuçları',
      description:
        'Sokak görüntüsünde eyalet nasıl tanınır: yol levhaları, plakalar, direkler, toprak ve evler. Gördüğünü seç, haritada uyan eyaletler kalsın.',
    },
    about: {
      nav: 'ABD hakkında',
      title: 'Kısaca ABD: bayrak, devlet, tarih',
      description:
        'Bayrağın anlamı, yönetimin üç kolu, tarihin dönüm noktaları, federal tatiller ve ölçü birimleri.',
    },
    plates: {
      nav: 'Plakalarım',
      title: 'Eyalet plakası koleksiyonun',
      description: 'Öğrendiğin her eyalet için bir plaka kazan ve 50’sini topla.',
    },
    sources: {
      nav: 'Kaynaklar',
      title: 'Kaynaklar ve fotoğraf sahipleri',
      description: 'Atlastaki bilgilerin, haritanın, yol levhalarının ve fotoğrafların kaynakları.',
    },
    privacy: {
      nav: 'Gizlilik',
      title: 'Gizlilik',
      description: 'Sitenin hangi bilgiyi sakladığı ve neyi saklamadığı.',
    },
  },

  regions: { west: 'Batı', midwest: 'Orta Batı', south: 'Güney', northeast: 'Kuzeydoğu' },
  zones: {
    eastern: 'Doğu',
    central: 'Merkez',
    mountain: 'Dağ',
    arizona: 'Arizona',
    pacific: 'Pasifik',
    alaska: 'Alaska',
    hawaii: 'Hawaii',
  },

  map: {
    label: 'ABD eyaletleri haritası',
    zoomIn: 'Yakınlaştır',
    zoomOut: 'Uzaklaştır',
    reset: 'Tüm harita',
    dcNotState: 'Washington, D.C. başkenttir, eyalet değildir.',
  },

  atlas: {
    heading: 'ABD’nin canlı haritası',
    layers: {
      regions: 'Bölgeler',
      time: 'Şu an saat',
      population: 'Nüfus',
      history: 'Nasıl büyüdü',
      sights: 'Gezilecek yerler',
    },
    layersLabel: 'Harita katmanı',
    stateCount: (n) => `${n} eyalet`,
    regionsHint: 'Bir eyalete dokun, kartı açılsın. Harfler eyaletin resmi posta kodudur.',
    yourTime: 'Sende',
    populationBins: ['1,5 mn’ye kadar', '1,5–4', '4–7,5', '7,5–15', '15 mn üzeri'],
    populationHint: 'Ülke nüfusunun üçte biri dört eyalette yaşar: Kaliforniya, Teksas, Florida ve New York.',
    year: 'Yıl',
    play: '1787’den oynat',
    stop: 'Durdur',
    historyText: (count, joined) =>
      `${count} eyalet. ${joined.length ? `Bu yıl katılan: ${joined.join(', ')}.` : 'Bu yıl yeni eyalet yok.'} Sınırlar bugünkü haliyle çizildi.`,
    views: 'Haritayı yakınlaştır',
    allViews: 'Tüm ABD',
    search: 'Eyalet, başkent veya şehir ara',
    searchHint: 'Örneğin: Texas, Albany',
    briefCapital: (capital) => `başkenti ${capital}`,
    toCard: 'Karta bak',
    readMore: 'Hakkında oku',
    sightState: 'Eyalet',
    openCard: (name) => `${name} kartını aç`,
    dc: {
      name: 'Kolumbiya Bölgesi',
      hook: 'Ülkenin başkentidir ama eyalet değildir.',
      text: 'Beyaz Saray, Kongre Binası ve Yüksek Mahkeme buradadır. Nüfusu 689.545 (2020), başkanlık seçiminde 3 seçici oyu var. Maryland ile Virginia arasında yer alır.',
    },
  },

  state: {
    title: (name, local) => `${name}${local ? ` (${local})` : ''} eyaleti: başkenti, haritası ve ipuçları`,
    description: (name, capital, hook) => `${name} eyaletinin başkenti ${capital}. ${hook}`,
    listen: 'Adını İngilizce dinle',
    capital: 'Başkent',
    largestCity: 'En büyük şehir',
    population: 'Nüfus',
    area: 'Yüzölçümü',
    admitted: 'Birliğe katılışı',
    admittedValue: (year, order) => `${year}, ${ordinal(order)} eyalet`,
    electoralVotes: 'Seçici oyu',
    localTime: 'Orada saat',
    timeZone: 'Saat dilimi',
    region: 'Bölge',
    code: 'Posta kodu',
    nickname: 'Lakabı',
    splitZone: 'Eyaletin bir bölümü komşu saat diliminde.',
    neighbors: (n) => `Komşuları (${n})`,
    noNeighbors: 'Hiçbir eyaletle sınırı yok.',
    fullPage: 'Eyaletin tam sayfası',
    all: 'Tüm eyaletler',
    location: (name) => `ABD haritasında ${name}`,
    remember: 'Aklında tut',
    practice: 'Şimdi kendini sına',
    previous: 'Önceki',
    next: 'Sonraki',
    compareArea: (km2) => {
      const ratio = km2 / TURKEY_KM2;
      if (ratio >= 1.15) return `Türkiye’nin ${decimal(ratio)} katı büyüklüğünde.`;
      if (ratio > 0.87) return 'Neredeyse Türkiye büyüklüğünde.';
      return `Türkiye bunun ${decimal(1 / ratio)} katı büyüklüğünde.`;
    },
  },

  streetCard: {
    heading: 'Yoldan nasıl tanırım?',
    marker: 'Yol levhası',
    markerAlt: (name) => `${name} eyaletinin yol levhası`,
    frontPlate: 'Önde de plaka var',
    noFrontPlate: 'Önde plaka yok',
    plate: 'Plakası',
    strength: { unique: 'Yalnızca burada', strong: 'Güçlü', typical: '', sometimes: 'Bazen' },
    photoBy: 'Fotoğraf',
  },

  route: {
    heading: '50 eyalet, 9 durak',
    lead: 'Her durakta 4–6 komşu eyalet var. Önce kartlara bak, sonra testi çöz. Yüzde 80 ve üzeri doğru cevapla durak tamamlanır.',
    card: (i, n) => `Kart ${i} / ${n}`,
    previous: 'Önceki',
    next: 'Sonraki eyalet',
    test: 'Durağın testini çöz',
    skipToTest: 'Doğrudan teste geç',
    done: 'tamamlandı',
  },

  games: {
    heading: 'Ne oynuyoruz?',
    pageTitle: (game) => `ABD haritası oyunu: ${game}`,
    back: 'Tüm oyunlar',
    list: {
      find: { title: 'Eyaleti bul', text: 'Adı söylenir, haritada yerini sen gösterirsin. 3 hakkın var.' },
      street: {
        title: 'Neredeyim?',
        text: 'OpenGuesser gibi: fotoğrafa, yol levhasına ya da ayrıntıya bak, eyaleti haritada bul.',
      },
      name: { title: 'Adını söyle', text: 'Haritada bir eyalet yanıyor. Hangisi?' },
      capital: { title: 'Başkentler', text: 'En büyük şehir seni yanıltmasın.' },
      shape: { title: 'Siluet', text: 'Yalnızca şekli görünür. Çizme, eldiven, tava…' },
      route: { title: 'Rota kur', text: 'Bir eyaletten diğerine en az sınır geçerek ulaş.' },
      sprint: {
        title: '50 eyalet, 10 dakika',
        text: 'Aklında kalanların hepsini yaz. İngilizce ya da Türkçe.',
      },
      civics: { title: 'ABD bilgi yarışması', text: 'Devlet, tarih, tatiller ve günlük hayat.' },
      mixed: { title: 'Karışık', text: 'Yer, ad, başkent ve siluet bir arada. Sınav gibi.' },
    },
    best: {
      percent: (n) => `En iyi: %${n}`,
      routes: (n) => `En kısa rota: ${n} kez`,
      sprint: (n) => `Rekor: ${n} / 50`,
    },
    setup: {
      pool: 'Hangi eyaletler',
      all: '50 eyaletin tamamı',
      weak: 'Henüz bilmediklerim',
      region: 'Bölge',
      stop: 'Durak',
      count: 'Soru sayısı',
      everything: 'Hepsi',
      start: 'Başla',
    },
    play: {
      quit: 'Oyunu bitir',
      progress: (i, n) => `${i} / ${n}`,
      correct: (n) => `Doğru: ${n}`,
      points: (n) => `Puan: ${n}`,
      streak: (n) => `Üst üste: ${n}`,
      next: 'Sonraki soru',
      results: 'Sonuca bak',
      findHint: (local) => `${local ? `${local}. ` : ''}Haritada bu eyalete dokun.`,
      nameQuestion: 'Bu hangi eyalet?',
      nameHint: 'Sarı eyaletin adını seç.',
      capitalQuestion: (name) => `${name} eyaletinin başkenti neresi?`,
      shapeQuestion: 'Bu siluet hangi eyaletin?',
      shapeHint: 'Boyuta değil, şekle bak.',
      shapeAlt: 'Eyalet silueti',
      right: 'Doğru!',
      rightFirst: 'Doğru, hem de ilk denemede!',
      rightLater: 'Buldun!',
      wrong: (answer) => `Doğru cevap: ${answer}.`,
      wrongState: (name) => `Burası ${name}.`,
      triesLeft: (n) => `Tekrar dene, ${n} hakkın kaldı.`,
      hereItIs: (name) => `İşte ${name} burada.`,
      won: 'Yeni bir plaka kazandın',
    },
    street: {
      question: {
        photo: 'Bu yol hangi eyalette?',
        marker: 'Bu yol levhası hangi eyaletin?',
        clue: 'Bunu nerede görürsün?',
      },
      hint: 'Haritada eyalete dokun. Doğru eyalet 100, komşusu 50, iki eyalet uzağı 20 puan.',
      photoAlt: 'Yol manzarası',
      markerAlt: 'Eyalet yol levhası',
      exact: 'Doğru, +100 puan!',
      answer: (names) => `Cevap: ${names.join(', ')}.`,
      close: (points) => `Yaklaştın, +${points} puan.`,
      far: (borders) => `${borders} eyalet uzaktasın.`,
      noLand: 'Çok uzaktasın.',
      marker: (text) => `Levhası: ${text}.`,
      more: (clues) => `Diğer ipuçları: ${clues.join('; ')}.`,
    },
    result: {
      perfect: 'Hepsi doğru!',
      good: 'Çok iyi',
      retry: 'Yanlışların üzerinden bir daha geç, aklında kalır',
      stopDone: (name) => `“${name}” durağı tamamlandı`,
      stopFailed: 'Bu durak için %80 gerekiyor',
      time: (min, sec) => `Süre: ${min} dk ${sec} sn.`,
      won: 'Kazandığın plakalar',
      missed: 'Tekrar edeceklerin',
      missedCapital: (name, capital) => `${name}: başkenti ${capital}`,
      redo: 'Yanlışları tekrarla',
      again: 'Yeniden oyna',
      toRoute: 'Yola devam et',
    },
    route: {
      start: 'Başlangıca komşu olan bir eyalete dokun.',
      steps: (n, best) => `Geçtiğin sınır: ${n}. En kısa rota: ${best}.`,
      back: 'Bir adım geri',
      wentBack: 'Bir adım geri döndün.',
      codes: 'Kodları göster',
      another: 'Başka rota',
      fresh: 'Yeni rota',
      notNeighbors: (a, b) => `${a} ile ${b} sınır komşusu değil.`,
      now: (name, local) => `Şimdi ${name} eyaletindesin${local ? ` (${local})` : ''}.`,
      shortest: 'Vardın, hem de en kısa yoldan!',
      arrived: (path) => `Vardın! Daha kısa yol: ${path.join(' → ')}.`,
    },
    sprint: {
      hint: 'Eyaletin adını yaz, doğru olunca kendiliğinden kabul edilir.',
      input: 'Eyalet adı',
      already: (name) => `${name} zaten yazıldı.`,
      added: (name, capital) => `${name}, başkenti ${capital}`,
      timeLeft: (time) => `Kalan süre: ${time}`,
      giveUp: 'Bitir ve kalanları göster',
      forgot: 'Aklına gelmeyenler',
      perfect: 'Elli eyaletin ellisi! Harika bir sonuç.',
    },
  },

  street: {
    heading: 'Yolda ne görüyorsun?',
    lead: 'OpenGuesser veya GeoGuessr’da ABD çıkınca gördüğün ayrıntıları seç, uymayan eyaletler solar. Bunlar tipik işaretlerdir, istisnalar olur, bu yüzden en az iki ayrıntı yakala.',
    groupsLabel: 'İpucu grubu',
    groups: {
      nature: 'Doğa',
      road: 'Yol',
      signs: 'Direk ve levhalar',
      buildings: 'Evler',
      plates: 'Plakalar',
      stores: 'Mağazalar',
    },
    empty: 'Listeden yolda gördüğünü seç. Haritada yalnızca uyan eyaletler yanacak.',
    matches: (n) => `${n} eyalet uyuyor`,
    noMatch: 'Hepsi birlikte hiçbir eyalet için tipik değil',
    closest: (hits, all) => `, en yakınları (${hits} / ${all}):`,
    pale: 'Soluk renk: bazen görülür.',
    more: (n) => `ve ${n} tane daha`,
    remove: (title) => `Kaldır: ${title}`,
    clear: 'Hepsini temizle',
    orderHeading: 'Oyun sırasında bu sırayla bak',
    lookalikes: 'Benzer eyaletleri ayırt et',
    markers: '50 eyaletin yol levhası',
    markersLead: 'Bir levhaya dokun, o eyaletin tüm yol ipuçları açılsın.',
    play: '“Neredeyim?” oyununa başla',
  },

  about: {
    flag: {
      alt: 'ABD bayrağı',
      heading: 'Bayrağı oku: 13 koloni, 50 eyalet',
    },
    power: {
      heading: 'Yönetim üçe bölünmüştür',
      lead: 'Hiçbir kol tek başına her şeye karar veremesin diye her biri diğer ikisini denetler.',
      majority: 'kazanma sınırı',
      congress: {
        alt: '100 senatör ve 435 temsilci',
        title: 'Kongre yasa yapar',
        text: 'Senato’da her eyaletten 2 kişi, toplam 100 üye var (6 yıl). Temsilciler Meclisi’nde nüfusa göre 435 üye var (2 yıl).',
      },
      president: {
        alt: '538 seçici oyunun 270’i gerekir',
        title: 'Başkan yürütür',
        text: '4 yıllığına, en fazla iki kez seçilir. Kazanan 538 seçici oyundan en az 270’ini almalıdır. Beyaz Saray’da yaşar.',
      },
      court: {
        alt: 'Yüksek Mahkeme’nin 9 yargıcı',
        title: 'Yüksek Mahkeme denetler',
        text: '9 yargıç yasaların Anayasa’ya uygunluğuna bakar. Onları başkan aday gösterir, Senato onaylar, görev ömür boyudur.',
      },
    },
    history: '400 yıldan uzun tarih, 13 dönüm noktası',
    records: {
      heading: 'En büyükler ve en küçükler',
      population: 'Nüfus, milyon (2020)',
      area: 'Yüzölçümü, bin km²',
    },
    holidays: {
      heading: 'Federal tatiller',
      next: (days) => `Sıradaki federal tatile ${days} gün kaldı`,
      today: (name) => `Bugün tatil: ${name}`,
    },
    units: {
      heading: 'Amerikan ölçülerini çevir',
      fahrenheit: '°F',
      celsius: '°C',
      mile: 'mil',
      km: 'km',
      pound: 'pound (lb)',
      kg: 'kg',
      gallon: 'galon',
      litre: 'litre',
    },
    daily: {
      heading: 'Günlük hayat',
    },
    mixups: 'Bunları karıştırma',
    notCapital: {
      heading: (n) => `${n} eyalette başkent en büyük şehir değil`,
      lead: 'En ünlü 10 tuzak:',
    },
    play: 'ABD bilgi yarışmasına başla',
  },

  plates: {
    heading: (n) =>
      n === 50
        ? 'Koleksiyon tamam: 50 plaka'
        : n
          ? `${n} plakan var, ${50 - n} tane kaldı`
          : 'İlk plakanı kazan',
    lead: 'Amerika’da çocuklar yolda farklı eyaletlerin plakalarını arar. Burada plakayı bilerek kazanırsın: oyunda eyaletin yerini ve başkentini ilk denemede bul. Yanlış yaparsan o işaret silinir. Plakadaki sayı eyaletin birliğe katıldığı yıldır.',
    note: 'Bu plakalar hayal ürünüdür. Gerçek plakaların renkleri her eyaletin kendi sayfasındadır.',
    place: 'Yeri',
    capital: 'Başkenti',
    known: 'biliyorsun',
    unknown: 'henüz değil',
    practice: 'Eksikleri çalış',
    reset: 'Sonuçları sıfırla',
    confirm: 'Emin misin? Bir daha bas, hepsi silinecek',
  },

  sources: {
    facts: 'Bilgiler',
    factsItems: [
      ['Nüfus, yüzölçümü ve sınırlar: ABD Nüfus Sayım Bürosu', 'https://www.census.gov/'],
      ['Harita çizgileri: us-atlas 3.0.1 (ISC lisansı)', 'https://github.com/topojson/us-atlas'],
      ['Yol ipuçları: Plonk It, ABD rehberi', 'https://www.plonkit.net/united-states'],
      [
        'Yol ipuçları: topluluğun eyalet tablosu',
        'https://docs.google.com/spreadsheets/d/1P7LRYb13phYIYWlu4KSXxTosMGV44tHFU_EgqQvEXVQ/edit',
      ],
      [
        'Plaka tasarımları: Vikipedi (İngilizce)',
        'https://en.wikipedia.org/wiki/United_States_license_plate_designs_and_serial_formats',
      ],
    ],
    drawings:
      'Direk, levha ve yol çizgisi şemaları yazılı tariflere göre çizildi. Plaka renkleri yaklaşıktır. Yol levhası görselleri Wikimedia Commons’tandır ve kamu malıdır.',
    photos: 'Fotoğraflar',
    photosLead: 'Fotoğraflar Wikimedia Commons’tandır. Boyutları küçültüldü ve kenarları kırpıldı.',
  },

  privacy: {
    sections: [
      {
        title: 'Ne saklanıyor',
        text: 'Oyun sonuçların, tamamladığın duraklar, kazandığın plakalar ve seçtiğin dil yalnızca senin tarayıcında (localStorage) kalır. Hiçbir sunucuya gönderilmez. Sonuçlarını “Plakalarım” sayfasından silebilirsin.',
      },
      {
        title: 'Ne saklanmıyor',
        text: 'Üyelik yok. Site ad, e-posta veya başka kişisel bilgi istemez, izleme ve istatistik kodu kullanmaz.',
      },
      {
        title: 'Barındırma',
        text: 'Siteyi barındıran şirket, güvenlik için IP adresi gibi teknik bilgileri kısa süre saklayabilir.',
      },
    ],
    contact: 'İletişim',
  },
};

export default ui;
