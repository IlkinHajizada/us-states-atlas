import type { YearText } from '@/i18n/types';

const ui = {
  site: {
    name: 'Avropa yol atlası',
    footer:
      'Əhali: Dünya Bankı, 2025. Sahə: rəsmi statistika, Fransada yalnız Avropadakı hissə. Sərhədlər beynəlxalq hüquqa görə çəkilib, kiçik ölkələrin cizgisi sadələşdirilib. Nəticələrin yalnız bu brauzerdə saxlanılır.',
  },
  pages: {
    map: {
      nav: 'Canlı xəritə',
      title: 'Avropa xəritəsi: 50 ölkə, paytaxtlar və canlı saat',
      description:
        'Avropanın interaktiv xəritəsi Azərbaycan dilində: ölkələr, paytaxtlar, saat qurşaqları, əhali və Avropa İttifaqının genişlənməsi.',
    },
    places: {
      nav: 'Ölkələr',
      title: 'Avropanın 50 ölkəsi: siyahı, paytaxtlar və kodlar',
      description: '50 ölkənin hamısı bölgələr üzrə: adı, paytaxtı, kodu və hər ölkə üçün ayrıca səhifə.',
    },
    route: {
      nav: 'Öyrənmə yolu',
      title: 'Avropa ölkələrini 11 dayanacaqda öyrən',
      description: '50 ölkə 11 kiçik qrupa bölünüb. Əvvəl kartlara bax, sonra yoxlamadan keç.',
    },
    games: {
      nav: 'Oyunlar',
      title: 'Avropa xəritəsi oyunları: ölkələr və paytaxtlar',
      description:
        'Ölkəni tap, paytaxtlar, siluet, yol qur, 50 ölkə 10 dəqiqədə və Avropa viktorinası. Pulsuz, qeydiyyatsız.',
    },
    street: {
      nav: 'Küçədə tanı',
      title: 'GeoGuessr və OpenGuesser üçün Avropa ipucları',
      description:
        'Küçə görüntüsündə ölkəni necə tanımaq olar: dil və əlifba, yol nişanları, nömrələr, dirəklər. Gördüyünü seç, xəritədə uyğun ölkələr qalsın.',
    },
    about: {
      nav: 'Avropa haqqında',
      title: 'Avropa haqqında qısa məlumat: bayraq, birlik, tarix',
      description:
        'Avropa bayrağının mənası, Avropa İttifaqının necə işləməsi, tarixin dönüş nöqtələri, milli bayramlar və ölkə kodları.',
    },
    plates: {
      nav: 'Nömrələrim',
      title: 'Ölkə nömrələri kolleksiyan',
      description: 'Öyrəndiyin hər ölkə üçün bir maşın nömrəsi qazan və 50-sini topla.',
    },
    sources: {
      nav: 'Mənbələr',
      title: 'Mənbələr və şəkil müəllifləri',
      description: 'Atlasdakı məlumatların, xəritənin, küçə ipuclarının və şəkillərin mənbələri.',
    },
  },
  regions: {
    north: 'Şimal',
    west: 'Qərb',
    central: 'Mərkəz',
    south: 'Cənub',
    southeast: 'Balkan',
    east: 'Şərq',
    caucasus: 'Qafqaz və Türkiyə',
  },
  zones: {
    iceland: 'İslandiya',
    'west-europe': 'Qərbi Avropa',
    'central-europe': 'Mərkəzi Avropa',
    'east-europe': 'Şərqi Avropa',
    moscow: 'Moskva, Minsk, İstanbul',
    caucasus: 'Cənubi Qafqaz',
  },
  map: {
    label: 'Avropa ölkələrinin xəritəsi',
  },
  atlas: {
    heading: 'Avropanın canlı xəritəsi',
    layers: {
      history: 'Aİ necə böyüyüb',
    },
    placeCount: (n: number) => `${n} ölkə`,
    regionsHint:
      'Ölkəyə toxun, kartı açılsın. Hərflər ölkənin beynəlxalq kodudur, nöqtələr ən kiçik ölkələrdir.',
    populationBins: ['1 mln-dək', '1–5', '5–10', '10–40', '40 mln-dan çox'],
    populationHint:
      'Altı ölkənin hər birində 50 milyondan çox adam yaşayır: Rusiya, Türkiyə, Almaniya, Britaniya, Fransa və İtaliya.',
    play: '1958-dən oynat',
    historyText: ({ count, joined, left }: YearText) =>
      [
        `Avropa İttifaqında ${count} ölkə.`,
        joined.length && `Bu il qoşulan: ${joined.join(', ')}.`,
        left.length && `Bu il çıxan: ${left.join(', ')}.`,
        'Sərhədlər bugünkü kimi çəkilib.',
      ]
        .filter(Boolean)
        .join(' '),
    allViews: 'Bütün Avropa',
    search: 'Ölkə, paytaxt və ya şəhər axtar',
    searchHint: 'Məsələn: Çexiya, Oslo',
    sightPlace: 'Ölkə',
  },
  place: {
    title: (name: string, local?: string) =>
      `${name}${local ? ` (${local})` : ''}: paytaxtı, xəritəsi və əlamətləri`,
    description: (name: string, capital: string, hook: string) => `${name}, paytaxtı ${capital}. ${hook}`,
    splitZone: 'Ölkənin bir hissəsi başqa saat qurşağındadır.',
    noNeighbors: 'Heç bir ölkə ilə quru sərhədi yoxdur.',
    fullPage: 'Ölkənin tam səhifəsi',
    all: 'Bütün ölkələr',
    location: (name: string) => `${name} Avropa xəritəsində`,
  },
  own: {
    facts: {
      nativeName: 'Özü özünü belə adlandırır',
      languages: 'Rəsmi dil',
      currency: 'Pul vahidi',
      callingCode: 'Telefon kodu',
      domain: 'İnternet domeni',
      vehicleCode: 'Maşın kodu',
      drives: 'Hərəkət',
      left: 'sol tərəflə',
      right: 'sağ tərəflə',
      eu: 'Avropa İttifaqı',
      euSince: (year: number) => `üzvdür (${year})`,
      euUntil: (from: number, to: number) => `${from}–${to} illərdə üzv olub`,
      euNo: 'üzv deyil',
      schengen: 'Şengen zonası',
      yes: 'daxildir',
      no: 'daxil deyil',
    },
    plateCode: (code: string) => `Beynəlxalq kodu: ${code}`,
    union: {
      heading: 'Avropa İttifaqını üç qurum idarə edir',
      lead: '27 ölkə bir sıra qanunları birlikdə qəbul edir. Brüssel və Strasburqda qərarlar belə yaranır.',
      commission: {
        alt: 'Hər ölkədən bir nəfər, cəmi 27 komissar',
        title: 'Komissiya təklif edir',
        text: 'Hər ölkədən 1 nəfər, cəmi 27 komissar (5 il). Yeni qanunları yalnız o təklif edə bilir və icrasına baxır.',
      },
      parliament: {
        alt: 'Parlamentdə 720 yerdən 361-i çoxluqdur',
        title: 'Parlament səs verir',
        text: '720 deputatı vətəndaşlar 5 ildən bir birbaşa seçir. Çoxluq üçün 361 səs lazımdır. Almaniyanın 96, Maltanın 6 yeri var.',
        majority: 'çoxluq',
      },
      council: {
        alt: 'Qərar üçün 27 ölkədən 15-i, əhalinin isə 65 faizi lazımdır',
        title: 'Şura razılaşır',
        text: 'Ölkələrin nazirləri toplaşır. Adətən qərar üçün 27 ölkədən 15-i, həm də əhalinin 65%-i lazımdır.',
        states: '15 / 27 ölkə',
        people: 'əhalinin 65%-i',
      },
    },
    finder: {
      heading: 'Bu kod hansı ölkənindir?',
      hint: 'Telefon nömrəsinin, saytın və ya maşın nömrəsinin kodunu yaz.',
      label: 'Kod',
      example: 'Məsələn: +48, .ch, SK',
      none: 'Bu kodla Avropa ölkəsi tapılmadı.',
      phone: 'telefon',
      domain: 'domen',
      plate: 'maşın',
    },
  },
  streetCard: {
    marker: 'Küçə lövhəsi',
    markerAlt: (name: string) => `Küçə adı lövhəsi nümunəsi: ${name}`,
  },
  route: {
    heading: '50 ölkə, 11 dayanacaq',
    lead: 'Hər dayanacaqda 4–6 qonşu ölkə var. Əvvəl kartlara bax, sonra yoxlamadan keç. 80% və daha çox düzgün cavabla dayanacaq bağlanır.',
    next: 'Növbəti ölkə',
  },
  games: {
    pageTitle: (game: string) => `Avropa xəritəsi oyunu: ${game}`,
    list: {
      find: { title: 'Ölkəni tap', text: 'Ad deyilir, sən xəritədə yerini göstər. 3 cəhdin var.' },
      street: {
        title: 'Haradayam?',
        text: 'OpenGuesser kimi: şəklə, küçə lövhəsinə və ya detala bax, ölkəni xəritədə tap.',
      },
      name: { title: 'Adını de', text: 'Xəritədə bir ölkə yanır. Hansıdır?' },
      capital: { title: 'Paytaxtlar', text: 'Ən böyük şəhər səni aldatmasın.' },
      shape: { title: 'Siluet', text: 'Yalnız forması görünür. Çəkmə, altıbucaqlı, şir…' },
      route: { title: 'Yol qur', text: 'Bir ölkədən o birinə ən az sərhəd keçərək çat.' },
      sprint: {
        title: '50 ölkə, 10 dəqiqə',
        text: 'Yadında qalanların hamısını yaz. Azərbaycanca və ya ingiliscə.',
      },
      civics: { title: 'Avropa viktorinası', text: 'Tarix, təbiət, adət və məşhur yerlər.' },
      mixed: { title: 'Qarışıq', text: 'Yer, ad, paytaxt və siluet bir yerdə. İmtahan kimi.' },
    },
    setup: {
      pool: 'Hansı ölkələr',
      all: 'Bütün 50 ölkə',
    },
    play: {
      findHint: (local?: string) => `${local ? `${local}. ` : ''}Xəritədə bu ölkəyə toxun.`,
      nameQuestion: 'Bu hansı ölkədir?',
      nameHint: 'Sarı ölkənin adını seç.',
      capitalQuestion: (name: string) => `Paytaxtı hansıdır: ${name}?`,
      shapeQuestion: 'Bu siluet hansı ölkənindir?',
      shapeAlt: 'Ölkənin silueti',
      wrongPlace: (name: string) => `Toxunduğun ölkə: ${name}.`,
    },
    street: {
      question: {
        photo: 'Bu yol hansı ölkədədir?',
        marker: 'Bu küçə lövhəsi hansı ölkənindir?',
        clue: 'Bunu harada görərsən?',
      },
      hint: 'Xəritədə ölkəyə toxun. Düz ölkə 100, qonşusu 50, iki ölkə aralı 20 xal.',
      markerAlt: 'Küçə adı lövhəsi',
      far: (borders: number) => `${borders} ölkə aralıdasan.`,
      marker: (text: string) => `Lövhəsi: ${text}.`,
    },
    route: {
      start: 'Başlanğıca qonşu olan ölkəyə toxun.',
      now: (name: string, local?: string) => `İndi buradasan: ${name}${local ? ` (${local})` : ''}.`,
    },
    sprint: {
      hint: 'Ölkənin adını yaz, düz olanda özü qəbul olunur.',
      input: 'Ölkənin adı',
      perfect: 'Əlli ölkənin əllisi! Əla nəticədir.',
    },
  },
  street: {
    lead: 'OpenGuesser və ya GeoGuessr-də Avropa düşəndə gördüyün detalları seç, uyğun gəlməyən ölkələr sönəcək. Dil və əlifba ən güclü ipucudur. İstisnalar olur, ona görə ən azı iki detal tut.',
    groups: {
      language: 'Dil və əlifba',
      signs: 'Yol nişanları',
      road: 'Yol cizgiləri',
      poles: 'Dirəklər',
      plates: 'Maşın nömrəsi',
      buildings: 'Evlər',
      nature: 'Təbiət',
      stores: 'Mağazalar',
    },
    empty: 'Siyahıdan küçədə gördüyünü seç. Xəritədə yalnız uyğun ölkələr yanacaq.',
    matches: (n: number) => `${n} ölkə uyğundur`,
    noMatch: 'Hamısı birlikdə heç bir ölkə üçün tipik deyil',
    lookalikes: 'Oxşar ölkələri ayır',
    markers: '50 ölkənin küçə lövhəsi',
    markersLead:
      'Küçə adının yanındakı söz ölkəni deyir. Lövhəyə toxun, həmin ölkənin bütün küçə əlamətləri açılsın.',
  },
  about: {
    flag: {
      alt: 'Avropa bayrağı: göy fonda dairəvi 12 sarı ulduz',
      heading: 'Bayrağı oxu: 12 ulduz, bir dairə',
    },
    notCapital: {
      heading: (n: number) => `${n} ölkədə paytaxt ən böyük şəhər deyil`,
      lead: 'Hamısı buradadır, yadda saxla:',
    },
    history: 'Birləşən və dəyişən Avropa',
    records: {
      population: 'Əhali, milyon (2025)',
    },
    holidays: {
      heading: 'Milli bayramlar',
      next: (days: number) => `Növbəti milli bayrama ${days} gün qalıb`,
      today: (name: string) => `Bu gün bayramdır: ${name}`,
    },
    play: 'Avropa viktorinasına başla',
  },
  plates: {
    lead: 'Avropa yollarında uşaqlar başqa ölkələrin nömrələrini axtarır. Burada nömrəni bilməklə qazanırsan: oyunda ölkənin yerini və paytaxtını ilk cəhddən tap. Səhv etsən, həmin nişan silinir. Nömrədə ölkənin maşın kodu, telefon kodu və öz dilindəki adı yazılıb.',
    note: 'Bu nömrələr təxəyyül məhsuludur. Real nömrələrin görünüşü hər ölkənin öz səhifəsindədir.',
  },
  sources: {
    factsItems: [
      ['Əhali: Dünya Bankı', 'https://data.worldbank.org/indicator/SP.POP.TOTL'],
      ['Sahə: BMT Statistika Şöbəsi', 'https://unstats.un.org/unsd/demographic-social/products/dyb/'],
      [
        'Avropa İttifaqının üzvləri: Avropa İttifaqı',
        'https://european-union.europa.eu/principles-countries-history/eu-countries_en',
      ],
      ['Xəritə cizgiləri: Natural Earth, world-atlas 2.0.2', 'https://github.com/topojson/world-atlas'],
      ['Küçə ipucları: Plonk It', 'https://www.plonkit.net/guide'],
      ['Nömrə dizaynları: Vikipediya', 'https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Europe'],
    ] as [string, string][],
    drawings:
      'Krım Ukraynanın, Şimali Kipr Kiprin tərkibində göstərilib. Kosovo ayrıca çəkilib: onu BMT üzvlərinin bir hissəsi tanıyır, Azərbaycan tanımır. Dirək, nişan, nömrə və küçə lövhəsi sxemləri yazılı təsvirlər əsasında çəkilib, rəngləri təxminidir.',
  },
};

export default ui;
