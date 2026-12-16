import type { UsUi } from '../types';
import { ordinal } from '@/i18n/tr/format';

const ui: UsUi = {
  site: {
    name: 'ABD yol atlası',
    footer:
      'Nüfus: 2020 ABD nüfus sayımı. Yüzölçümü: ABD Nüfus Sayım Bürosu, su alanları dahil. Seçici oyları: 2024 ve 2028 seçimleri için. Sonuçların yalnızca bu tarayıcıda saklanır.',
  },
  pages: {
    map: {
      nav: 'Canlı harita',
      title: 'ABD haritası: 50 eyalet, başkentler ve yerel saat',
      description:
        'Türkçe etkileşimli ABD haritası: eyaletler, başkentler, saat dilimleri, nüfus ve birliğe katılma tarihi.',
    },
    places: {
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
  },
  district: {
    notPlace: 'Washington, D.C. başkenttir, eyalet değildir.',
    name: 'Kolumbiya Bölgesi',
    hook: 'Ülkenin başkentidir ama eyalet değildir.',
    text: 'Beyaz Saray, Kongre Binası ve Yüksek Mahkeme buradadır. Nüfusu 689.545 (2020), başkanlık seçiminde 3 seçici oyu var. Maryland ile Virginia arasında yer alır.',
  },
  atlas: {
    heading: 'ABD’nin canlı haritası',
    layers: {
      history: 'Nasıl büyüdü',
    },
    placeCount: (n) => `${n} eyalet`,
    regionsHint: 'Bir eyalete dokun, kartı açılsın. Harfler eyaletin resmi posta kodudur.',
    populationBins: ['1,5 mn’ye kadar', '1,5–4', '4–7,5', '7,5–15', '15 mn üzeri'],
    populationHint: 'Ülke nüfusunun üçte biri dört eyalette yaşar: Kaliforniya, Teksas, Florida ve New York.',
    play: '1787’den oynat',
    historyText: ({ count, joined }) =>
      `${count} eyalet. ${joined.length ? `Bu yıl katılan: ${joined.join(', ')}.` : 'Bu yıl yeni eyalet yok.'} Sınırlar bugünkü haliyle çizildi.`,
    allViews: 'Tüm ABD',
    search: 'Eyalet, başkent veya şehir ara',
    searchHint: 'Örneğin: Texas, Albany',
    sightPlace: 'Eyalet',
  },
  place: {
    title: (name, local) => `${name}${local ? ` (${local})` : ''} eyaleti: başkenti, haritası ve ipuçları`,
    description: (name, capital, hook) => `${name} eyaletinin başkenti ${capital}. ${hook}`,
    splitZone: 'Eyaletin bir bölümü komşu saat diliminde.',
    noNeighbors: 'Hiçbir eyaletle sınırı yok.',
    fullPage: 'Eyaletin tam sayfası',
    all: 'Tüm eyaletler',
    location: (name) => `ABD haritasında ${name}`,
  },
  own: {
    facts: {
      admitted: 'Birliğe katılışı',
      admittedValue: (year, order) => `${year}, ${ordinal(order)} eyalet`,
      electoralVotes: 'Seçici oyu',
      code: 'Posta kodu',
      nickname: 'Lakabı',
    },
    frontPlate: 'Önde de plaka var',
    noFrontPlate: 'Önde plaka yok',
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
  },
  streetCard: {
    marker: 'Yol levhası',
    markerAlt: (name) => `${name} eyaletinin yol levhası`,
  },
  route: {
    heading: '50 eyalet, 9 durak',
    lead: 'Her durakta 4–6 komşu eyalet var. Önce kartlara bak, sonra testi çöz. Yüzde 80 ve üzeri doğru cevapla durak tamamlanır.',
    next: 'Sonraki eyalet',
  },
  games: {
    pageTitle: (game) => `ABD haritası oyunu: ${game}`,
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
    setup: {
      pool: 'Hangi eyaletler',
      all: '50 eyaletin tamamı',
    },
    play: {
      findHint: (local) => `${local ? `${local}. ` : ''}Haritada bu eyalete dokun.`,
      nameQuestion: 'Bu hangi eyalet?',
      nameHint: 'Sarı eyaletin adını seç.',
      capitalQuestion: (name) => `${name} eyaletinin başkenti neresi?`,
      shapeQuestion: 'Bu siluet hangi eyaletin?',
      shapeAlt: 'Eyalet silueti',
      wrongPlace: (name) => `Burası ${name}.`,
    },
    street: {
      question: {
        photo: 'Bu yol hangi eyalette?',
        marker: 'Bu yol levhası hangi eyaletin?',
        clue: 'Bunu nerede görürsün?',
      },
      hint: 'Haritada eyalete dokun. Doğru eyalet 100, komşusu 50, iki eyalet uzağı 20 puan.',
      markerAlt: 'Eyalet yol levhası',
      far: (borders) => `${borders} eyalet uzaktasın.`,
      marker: (text) => `Levhası: ${text}.`,
    },
    route: {
      start: 'Başlangıca komşu olan bir eyalete dokun.',
      now: (name, local) => `Şimdi ${name} eyaletindesin${local ? ` (${local})` : ''}.`,
    },
    sprint: {
      hint: 'Eyaletin adını yaz, doğru olunca kendiliğinden kabul edilir.',
      input: 'Eyalet adı',
      perfect: 'Elli eyaletin ellisi! Harika bir sonuç.',
    },
  },
  street: {
    lead: 'OpenGuesser veya GeoGuessr’da ABD çıkınca gördüğün ayrıntıları seç, uymayan eyaletler solar. Bunlar tipik işaretlerdir, istisnalar olur, bu yüzden en az iki ayrıntı yakala.',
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
    lookalikes: 'Benzer eyaletleri ayırt et',
    markers: '50 eyaletin yol levhası',
    markersLead: 'Bir levhaya dokun, o eyaletin tüm yol ipuçları açılsın.',
  },
  about: {
    flag: {
      alt: 'ABD bayrağı',
      heading: 'Bayrağı oku: 13 koloni, 50 eyalet',
    },
    notCapital: {
      heading: (n) => `${n} eyalette başkent en büyük şehir değil`,
      lead: 'En ünlü 10 tuzak:',
    },
    history: '400 yıldan uzun tarih, 13 dönüm noktası',
    records: {
      population: 'Nüfus, milyon (2020)',
    },
    holidays: {
      heading: 'Federal tatiller',
      next: (days) => `Sıradaki federal tatile ${days} gün kaldı`,
      today: (name) => `Bugün tatil: ${name}`,
    },
    play: 'ABD bilgi yarışmasına başla',
  },
  plates: {
    lead: 'Amerika’da çocuklar yolda farklı eyaletlerin plakalarını arar. Burada plakayı bilerek kazanırsın: oyunda eyaletin yerini ve başkentini ilk denemede bul. Yanlış yaparsan o işaret silinir. Plakadaki sayı eyaletin birliğe katıldığı yıldır.',
    note: 'Bu plakalar hayal ürünüdür. Gerçek plakaların renkleri her eyaletin kendi sayfasındadır.',
  },
  sources: {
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
  },
};

export default ui;
