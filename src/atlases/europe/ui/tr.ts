import type { EuropeUi } from '../types';

const ui: EuropeUi = {
  site: {
    name: 'Avrupa yol atlası',
    footer:
      'Nüfus: Dünya Bankası, 2025. Yüzölçümü: resmi istatistikler, Fransa’da yalnızca Avrupa’daki bölüm. Sınırlar uluslararası hukuka göre çizildi, küçük ülkelerin çizimi sadeleştirildi. Sonuçların yalnızca bu tarayıcıda saklanır.',
  },
  pages: {
    map: {
      nav: 'Canlı harita',
      title: 'Avrupa haritası: 50 ülke, başkentler ve yerel saat',
      description:
        'Türkçe etkileşimli Avrupa haritası: ülkeler, başkentler, saat dilimleri, nüfus ve Avrupa Birliği’nin genişlemesi.',
    },
    places: {
      nav: 'Ülkeler',
      title: 'Avrupa’nın 50 ülkesi: liste, başkentler ve kodlar',
      description: 'Bölgelere göre 50 ülkenin tamamı: adı, başkenti, kodu ve her ülke için ayrı bir sayfa.',
    },
    route: {
      nav: 'Öğrenme yolu',
      title: 'Avrupa ülkelerini 11 durakta öğren',
      description: '50 ülke 11 küçük gruba ayrıldı. Önce kartlara bak, sonra testi çöz.',
    },
    games: {
      nav: 'Oyunlar',
      title: 'Avrupa haritası oyunları: ülkeler ve başkentler',
      description:
        'Ülkeyi bul, başkentler, siluet, rota kur, 10 dakikada 50 ülke ve Avrupa bilgi yarışması. Ücretsiz, üyeliksiz.',
    },
    street: {
      nav: 'Yoldan tanı',
      title: 'GeoGuessr ve OpenGuesser için Avrupa ipuçları',
      description:
        'Sokak görüntüsünde ülke nasıl tanınır: dil ve alfabe, trafik levhaları, plakalar, direkler. Gördüğünü seç, haritada uyan ülkeler kalsın.',
    },
    about: {
      nav: 'Avrupa hakkında',
      title: 'Kısaca Avrupa: bayrak, birlik, tarih',
      description:
        'Avrupa bayrağının anlamı, Avrupa Birliği’nin nasıl işlediği, tarihin dönüm noktaları, milli bayramlar ve ülke kodları.',
    },
    plates: {
      nav: 'Plakalarım',
      title: 'Ülke plakası koleksiyonun',
      description: 'Öğrendiğin her ülke için bir plaka kazan ve 50’sini topla.',
    },
    sources: {
      nav: 'Kaynaklar',
      title: 'Kaynaklar ve fotoğraf sahipleri',
      description: 'Atlastaki bilgilerin, haritanın, sokak ipuçlarının ve fotoğrafların kaynakları.',
    },
  },
  regions: {
    north: 'Kuzey',
    west: 'Batı',
    central: 'Merkez',
    south: 'Güney',
    southeast: 'Balkanlar',
    east: 'Doğu',
    caucasus: 'Kafkasya ve Türkiye',
  },
  zones: {
    iceland: 'İzlanda',
    'west-europe': 'Batı Avrupa',
    'central-europe': 'Orta Avrupa',
    'east-europe': 'Doğu Avrupa',
    moscow: 'Moskova, Minsk, İstanbul',
    caucasus: 'Güney Kafkasya',
  },
  map: {
    label: 'Avrupa ülkeleri haritası',
  },
  atlas: {
    heading: 'Avrupa’nın canlı haritası',
    layers: {
      history: 'AB nasıl büyüdü',
    },
    placeCount: (n) => `${n} ülke`,
    regionsHint:
      'Bir ülkeye dokun, kartı açılsın. Harfler ülkenin uluslararası kodudur, noktalar en küçük ülkelerdir.',
    populationBins: ['1 mn’ye kadar', '1–5', '5–10', '10–40', '40 mn üzeri'],
    populationHint:
      'Altı ülkenin her birinde 50 milyondan fazla insan yaşar: Rusya, Türkiye, Almanya, Birleşik Krallık, Fransa ve İtalya.',
    play: '1958’den oynat',
    historyText: ({ count, joined, left }) =>
      [
        `Avrupa Birliği’nde ${count} ülke.`,
        joined.length && `Bu yıl katılan: ${joined.join(', ')}.`,
        left.length && `Bu yıl ayrılan: ${left.join(', ')}.`,
        'Sınırlar bugünkü haliyle çizildi.',
      ]
        .filter(Boolean)
        .join(' '),
    allViews: 'Tüm Avrupa',
    search: 'Ülke, başkent veya şehir ara',
    searchHint: 'Örneğin: Çekya, Oslo',
    sightPlace: 'Ülke',
  },
  place: {
    title: (name, local) => `${name}${local ? ` (${local})` : ''}: başkenti, haritası ve ipuçları`,
    description: (name, capital, hook) => `${name}, başkenti ${capital}. ${hook}`,
    splitZone: 'Ülkenin bir bölümü başka saat diliminde.',
    noNeighbors: 'Hiçbir ülkeyle kara sınırı yok.',
    fullPage: 'Ülkenin tam sayfası',
    all: 'Tüm ülkeler',
    location: (name) => `Avrupa haritasında ${name}`,
  },
  own: {
    facts: {
      nativeName: 'Kendi dilindeki adı',
      languages: 'Resmi dil',
      currency: 'Para birimi',
      callingCode: 'Telefon kodu',
      domain: 'İnternet alan adı',
      vehicleCode: 'Plaka ülke kodu',
      drives: 'Trafik',
      left: 'soldan',
      right: 'sağdan',
      eu: 'Avrupa Birliği',
      euSince: (year) => `üye (${year})`,
      euUntil: (from, to) => `${from}–${to} arasında üyeydi`,
      euNo: 'üye değil',
      schengen: 'Schengen bölgesi',
      yes: 'dahil',
      no: 'dahil değil',
    },
    plateCode: (code) => `Uluslararası kodu: ${code}`,
    union: {
      heading: 'Avrupa Birliği’ni üç kurum yönetir',
      lead: '27 ülke bazı yasaları birlikte çıkarır. Brüksel ve Strazburg’da kararlar böyle alınır.',
      commission: {
        alt: 'Her ülkeden bir kişi, toplam 27 komiser',
        title: 'Komisyon önerir',
        text: 'Her ülkeden 1 kişi, toplam 27 komiser (5 yıl). Yeni yasaları yalnızca o önerebilir, uygulanmasını da o izler.',
      },
      parliament: {
        alt: 'Parlamento’da 720 sandalyenin 361’i çoğunluktur',
        title: 'Parlamento oylar',
        text: '720 milletvekilini 5 yılda bir doğrudan vatandaşlar seçer. Çoğunluk için 361 oy gerekir. Almanya’nın 96, Malta’nın 6 sandalyesi var.',
        majority: 'çoğunluk',
      },
      council: {
        alt: 'Karar için 27 ülkeden 15’i ve nüfusun yüzde 65’i gerekir',
        title: 'Konsey uzlaşır',
        text: 'Ülkelerin bakanları toplanır. Karar için genellikle 27 ülkeden 15’i, ayrıca nüfusun %65’i gerekir.',
        states: '15 / 27 ülke',
        people: 'nüfusun %65’i',
      },
    },
    finder: {
      heading: 'Bu kod hangi ülkenin?',
      hint: 'Telefon numarasının, sitenin ya da plakanın kodunu yaz.',
      label: 'Kod',
      example: 'Örneğin: +48, .ch, SK',
      none: 'Bu kodla bir Avrupa ülkesi bulunamadı.',
      phone: 'telefon',
      domain: 'alan adı',
      plate: 'plaka',
    },
  },
  streetCard: {
    marker: 'Sokak tabelası',
    markerAlt: (name) => `Sokak tabelası örneği: ${name}`,
  },
  route: {
    heading: '50 ülke, 11 durak',
    lead: 'Her durakta 4–6 komşu ülke var. Önce kartlara bak, sonra testi çöz. Yüzde 80 ve üzeri doğru cevapla durak tamamlanır.',
    next: 'Sonraki ülke',
  },
  games: {
    pageTitle: (game) => `Avrupa haritası oyunu: ${game}`,
    list: {
      find: { title: 'Ülkeyi bul', text: 'Adı söylenir, haritada yerini sen gösterirsin. 3 hakkın var.' },
      street: {
        title: 'Neredeyim?',
        text: 'OpenGuesser gibi: fotoğrafa, sokak tabelasına ya da ayrıntıya bak, ülkeyi haritada bul.',
      },
      name: { title: 'Adını söyle', text: 'Haritada bir ülke yanıyor. Hangisi?' },
      capital: { title: 'Başkentler', text: 'En büyük şehir seni yanıltmasın.' },
      shape: { title: 'Siluet', text: 'Yalnızca şekli görünür. Çizme, altıgen, aslan…' },
      route: { title: 'Rota kur', text: 'Bir ülkeden diğerine en az sınır geçerek ulaş.' },
      sprint: {
        title: '50 ülke, 10 dakika',
        text: 'Aklında kalanların hepsini yaz. Türkçe ya da İngilizce.',
      },
      civics: { title: 'Avrupa bilgi yarışması', text: 'Tarih, doğa, gelenekler ve ünlü yerler.' },
      mixed: { title: 'Karışık', text: 'Yer, ad, başkent ve siluet bir arada. Sınav gibi.' },
    },
    setup: {
      pool: 'Hangi ülkeler',
      all: '50 ülkenin tamamı',
    },
    play: {
      findHint: (local) => `${local ? `${local}. ` : ''}Haritada bu ülkeye dokun.`,
      nameQuestion: 'Bu hangi ülke?',
      nameHint: 'Sarı ülkenin adını seç.',
      capitalQuestion: (name) => `Başkenti neresi: ${name}?`,
      shapeQuestion: 'Bu siluet hangi ülkenin?',
      shapeAlt: 'Ülke silueti',
      wrongPlace: (name) => `Burası ${name}.`,
    },
    street: {
      question: {
        photo: 'Bu yol hangi ülkede?',
        marker: 'Bu sokak tabelası hangi ülkenin?',
        clue: 'Bunu nerede görürsün?',
      },
      hint: 'Haritada ülkeye dokun. Doğru ülke 100, komşusu 50, iki ülke uzağı 20 puan.',
      markerAlt: 'Sokak tabelası',
      far: (borders) => `${borders} ülke uzaktasın.`,
      marker: (text) => `Tabelası: ${text}.`,
    },
    route: {
      start: 'Başlangıca komşu olan bir ülkeye dokun.',
      now: (name, local) => `Şimdi buradasın: ${name}${local ? ` (${local})` : ''}.`,
    },
    sprint: {
      hint: 'Ülkenin adını yaz, doğru olunca kendiliğinden kabul edilir.',
      input: 'Ülke adı',
      perfect: 'Elli ülkenin ellisi! Harika bir sonuç.',
    },
  },
  street: {
    lead: 'OpenGuesser veya GeoGuessr’da Avrupa çıkınca gördüğün ayrıntıları seç, uymayan ülkeler solar. En güçlü ipucu dil ve alfabedir. İstisnalar olur, bu yüzden en az iki ayrıntı yakala.',
    groups: {
      language: 'Dil ve alfabe',
      signs: 'Trafik levhaları',
      road: 'Yol çizgileri',
      poles: 'Direkler',
      plates: 'Plakalar',
      buildings: 'Evler',
      nature: 'Doğa',
      stores: 'Mağazalar',
    },
    empty: 'Listeden yolda gördüğünü seç. Haritada yalnızca uyan ülkeler yanacak.',
    matches: (n) => `${n} ülke uyuyor`,
    noMatch: 'Hepsi birlikte hiçbir ülke için tipik değil',
    lookalikes: 'Benzer ülkeleri ayırt et',
    markers: '50 ülkenin sokak tabelası',
    markersLead:
      'Sokak adının yanındaki kelime ülkeyi ele verir. Bir tabelaya dokun, o ülkenin tüm sokak ipuçları açılsın.',
  },
  about: {
    flag: {
      alt: 'Avrupa bayrağı: mavi zeminde daire biçiminde 12 sarı yıldız',
      heading: 'Bayrağı oku: 12 yıldız, bir daire',
    },
    notCapital: {
      heading: (n) => `${n} ülkede başkent en büyük şehir değil`,
      lead: 'Hepsi burada, aklında tut:',
    },
    history: 'Birleşen ve değişen Avrupa',
    records: {
      population: 'Nüfus, milyon (2025)',
    },
    holidays: {
      heading: 'Milli bayramlar',
      next: (days) => `Sıradaki milli bayrama ${days} gün kaldı`,
      today: (name) => `Bugün bayram: ${name}`,
    },
    play: 'Avrupa bilgi yarışmasına başla',
  },
  plates: {
    lead: 'Avrupa yollarında çocuklar başka ülkelerin plakalarını arar. Burada plakayı bilerek kazanırsın: oyunda ülkenin yerini ve başkentini ilk denemede bul. Yanlış yaparsan o işaret silinir. Plakada ülke kodu, telefon kodu ve ülkenin kendi dilindeki adı yazar.',
    note: 'Bu plakalar hayal ürünüdür. Gerçek plakaların görünüşü her ülkenin kendi sayfasındadır.',
  },
  sources: {
    factsItems: [
      ['Nüfus: Dünya Bankası', 'https://data.worldbank.org/indicator/SP.POP.TOTL'],
      ['Yüzölçümü: BM İstatistik Bölümü', 'https://unstats.un.org/unsd/demographic-social/products/dyb/'],
      [
        'Avrupa Birliği üyeleri: Avrupa Birliği',
        'https://european-union.europa.eu/principles-countries-history/eu-countries_en',
      ],
      ['Harita çizgileri: Natural Earth, world-atlas 2.0.2', 'https://github.com/topojson/world-atlas'],
      ['Sokak ipuçları: Plonk It', 'https://www.plonkit.net/guide'],
      [
        'Plaka tasarımları: Vikipedi (İngilizce)',
        'https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Europe',
      ],
    ],
    drawings:
      'Kırım Ukrayna’nın, Kuzey Kıbrıs Kıbrıs’ın parçası olarak gösterildi. Kosova ayrı çizildi: onu BM üyelerinin bir kısmı tanıyor, bir kısmı tanımıyor. Direk, levha, plaka ve sokak tabelası şemaları yazılı tariflere göre çizildi, renkleri yaklaşıktır.',
  },
};

export default ui;
