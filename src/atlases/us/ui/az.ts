import { ordinal } from '@/i18n/az/format';
import type { YearText } from '@/i18n/types';

const ui = {
  site: {
    name: 'ABŞ yol atlası',
    footer:
      'Əhali: ABŞ siyahıyaalması, 2020. Sahə: ABŞ Siyahıyaalma Bürosu, su sahələri ilə birlikdə. Seçici səsləri: 2024 və 2028-ci il seçkiləri üçün. Nəticələrin yalnız bu brauzerdə saxlanılır.',
  },
  pages: {
    map: {
      nav: 'Canlı xəritə',
      title: 'ABŞ xəritəsi: 50 ştat, paytaxtlar və canlı saat',
      description:
        'ABŞ-ın interaktiv xəritəsi Azərbaycan dilində: ştatlar, paytaxtlar, saat qurşaqları, əhali və birliyə qoşulma tarixi.',
    },
    places: {
      nav: 'Ştatlar',
      title: 'ABŞ-ın 50 ştatı: siyahı, paytaxtlar və kodlar',
      description: '50 ştatın hamısı bölgələr üzrə: adı, paytaxtı, poçt kodu və hər ştat üçün ayrıca səhifə.',
    },
    route: {
      nav: 'Öyrənmə yolu',
      title: 'ABŞ ştatlarını 9 dayanacaqda öyrən',
      description: '50 ştat 9 kiçik qrupa bölünüb. Əvvəl kartlara bax, sonra yoxlamadan keç.',
    },
    games: {
      nav: 'Oyunlar',
      title: 'ABŞ xəritəsi oyunları: ştatlar və paytaxtlar',
      description:
        'Ştatı tap, paytaxtlar, siluet, yol qur, 50 ştat 10 dəqiqədə və ABŞ viktorinası. Pulsuz, qeydiyyatsız.',
    },
    street: {
      nav: 'Küçədə tanı',
      title: 'GeoGuessr və OpenGuesser üçün ABŞ ştat ipucları',
      description:
        'Küçə görüntüsündə ştatı necə tanımaq olar: yol nişanları, nömrələr, dirəklər, torpaq və evlər. Gördüyünü seç, xəritədə uyğun ştatlar qalsın.',
    },
    about: {
      nav: 'ABŞ haqqında',
      title: 'ABŞ haqqında qısa məlumat: bayraq, dövlət, tarix',
      description:
        'Bayrağın mənası, hakimiyyətin üç qolu, tarixin dönüş nöqtələri, federal bayramlar və ölçü vahidləri.',
    },
    plates: {
      nav: 'Nömrələrim',
      title: 'Ştat nömrələri kolleksiyan',
      description: 'Öyrəndiyin hər ştat üçün bir maşın nömrəsi qazan və 50-sini topla.',
    },
    sources: {
      nav: 'Mənbələr',
      title: 'Mənbələr və şəkil müəllifləri',
      description: 'Atlasdakı məlumatların, xəritənin, yol nişanlarının və şəkillərin mənbələri.',
    },
  },
  regions: { west: 'Qərb', midwest: 'Orta Qərb', south: 'Cənub', northeast: 'Şimal-Şərq' },
  zones: {
    eastern: 'Şərq',
    central: 'Mərkəzi',
    mountain: 'Dağ',
    arizona: 'Arizona',
    pacific: 'Sakit okean',
    alaska: 'Alyaska',
    hawaii: 'Havay',
  },
  map: {
    label: 'ABŞ ştatlarının xəritəsi',
  },
  district: {
    notPlace: 'Washington, D.C. paytaxt şəhərdir, ştat deyil.',
    name: 'Kolumbiya dairəsi',
    hook: 'Ölkənin paytaxtıdır, amma ştat deyil.',
    text: 'Ağ Ev, Kapitoli və Ali Məhkəmə buradadır. Əhalisi 689 545 nəfərdir (2020), prezident seçkisində 3 seçici səsi var. Merilendlə Virciniyanın arasında yerləşir.',
  },
  atlas: {
    heading: 'ABŞ-ın canlı xəritəsi',
    layers: {
      history: 'Necə böyüyüb',
    },
    placeCount: (n: number) => `${n} ştat`,
    regionsHint: 'Ştata toxun, kartı açılsın. Hərflər ştatın rəsmi poçt kodudur.',
    populationBins: ['1,5 mln-dək', '1,5–4', '4–7,5', '7,5–15', '15 mln-dan çox'],
    populationHint: 'Dörd ştatda (Kaliforniya, Texas, Florida, Nyu-York) ölkə əhalisinin üçdə biri yaşayır.',
    play: '1787-dən oynat',
    historyText: ({ count, joined }: YearText) =>
      `${count} ştat. ${joined.length ? `Bu il qoşulan: ${joined.join(', ')}.` : 'Bu il yeni ştat yoxdur.'} Sərhədlər bugünkü kimi çəkilib.`,
    allViews: 'Bütün ABŞ',
    search: 'Ştat, paytaxt və ya şəhər axtar',
    searchHint: 'Məsələn: Texas, Albany',
    sightPlace: 'Ştat',
  },
  place: {
    title: (name: string, local?: string) =>
      `${name}${local ? ` (${local})` : ''} ştatı: paytaxtı, xəritəsi və əlamətləri`,
    description: (name: string, capital: string, hook: string) =>
      `${name} ştatının paytaxtı ${capital}. ${hook}`,
    splitZone: 'Ştatın bir hissəsi qonşu saat qurşağındadır.',
    noNeighbors: 'Heç bir ştatla həmsərhəd deyil.',
    fullPage: 'Ştatın tam səhifəsi',
    all: 'Bütün ştatlar',
    location: (name: string) => `${name} ABŞ xəritəsində`,
  },
  own: {
    facts: {
      admitted: 'Birliyə qoşulub',
      admittedValue: (year: number, order: number) => `${year}, ${ordinal(order)} ştat`,
      electoralVotes: 'Seçici səsi',
      code: 'Poçt kodu',
      nickname: 'Ləqəb',
    },
    frontPlate: 'Öndə də nömrə var',
    noFrontPlate: 'Öndə nömrə yoxdur',
    power: {
      heading: 'Hakimiyyət üç yerə bölünüb',
      lead: 'Heç bir qol təkbaşına hər şeyə qərar verə bilməsin deyə, hər biri o biri ikisini yoxlayır.',
      majority: 'qələbə xətti',
      congress: {
        alt: '100 senator və 435 nümayəndə',
        title: 'Konqres qanun yazır',
        text: 'Senatda hər ştatdan 2 nəfər, cəmi 100 (6 il). Nümayəndələr palatasında əhaliyə görə 435 nəfər (2 il).',
      },
      president: {
        alt: '538 seçici səsindən 270-i lazımdır',
        title: 'Prezident icra edir',
        text: '4 il müddətinə, ən çoxu iki dəfə seçilir. Qalib 538 seçici səsindən ən azı 270-ni toplamalıdır. Ağ Evdə yaşayır.',
      },
      court: {
        alt: 'Ali Məhkəmənin 9 hakimi',
        title: 'Ali Məhkəmə yoxlayır',
        text: '9 hakim qanunların Konstitusiyaya uyğunluğuna baxır. Onları prezident seçir, Senat təsdiqləyir, vəzifə ömürlükdür.',
      },
    },
    units: {
      heading: 'Amerikan ölçülərini çevir',
      fahrenheit: '°F',
      celsius: '°C',
      mile: 'mil',
      km: 'km',
      pound: 'funt (lb)',
      kg: 'kq',
      gallon: 'qallon',
      litre: 'litr',
    },
  },
  streetCard: {
    marker: 'Yol nişanı',
    markerAlt: (name: string) => `${name} ştatının yol nişanı`,
  },
  route: {
    heading: '50 ştat, 9 dayanacaq',
    lead: 'Hər dayanacaqda 4–6 qonşu ştat var. Əvvəl kartlara bax, sonra yoxlamadan keç. 80% və daha çox düzgün cavabla dayanacaq bağlanır.',
    next: 'Növbəti ştat',
  },
  games: {
    pageTitle: (game: string) => `ABŞ xəritəsi oyunu: ${game}`,
    list: {
      find: { title: 'Ştatı tap', text: 'Ad deyilir, sən xəritədə yerini göstər. 3 cəhdin var.' },
      street: {
        title: 'Haradayam?',
        text: 'OpenGuesser kimi: şəklə, yol nişanına və ya detala bax, ştatı xəritədə tap.',
      },
      name: { title: 'Adını de', text: 'Xəritədə bir ştat yanır. Hansıdır?' },
      capital: { title: 'Paytaxtlar', text: 'Ən böyük şəhər səni aldatmasın.' },
      shape: { title: 'Siluet', text: 'Yalnız forması görünür. Çəkmə, əlcək, tava…' },
      route: { title: 'Yol qur', text: 'Bir ştatdan o birinə ən az sərhəd keçərək çat.' },
      sprint: {
        title: '50 ştat, 10 dəqiqə',
        text: 'Yadında qalanların hamısını yaz. İngiliscə və ya azərbaycanca.',
      },
      civics: { title: 'ABŞ viktorinası', text: 'Dövlət, tarix, bayramlar və gündəlik həyat.' },
      mixed: { title: 'Qarışıq', text: 'Yer, ad, paytaxt və siluet bir yerdə. İmtahan kimi.' },
    },
    setup: {
      pool: 'Hansı ştatlar',
      all: 'Bütün 50 ştat',
    },
    play: {
      findHint: (local?: string) => `${local ? `${local}. ` : ''}Xəritədə bu ştata toxun.`,
      nameQuestion: 'Bu hansı ştatdır?',
      nameHint: 'Sarı ştatın adını seç.',
      capitalQuestion: (name: string) => `${name} ştatının paytaxtı hansıdır?`,
      shapeQuestion: 'Bu siluet hansı ştatındır?',
      shapeAlt: 'Ştatın silueti',
      wrongPlace: (name: string) => `Bu, ${name} ştatıdır.`,
    },
    street: {
      question: {
        photo: 'Bu yol hansı ştatdadır?',
        marker: 'Bu yol nişanı hansı ştatındır?',
        clue: 'Bunu harada görərsən?',
      },
      hint: 'Xəritədə ştata toxun. Düz ştat 100, qonşusu 50, iki ştat aralı 20 xal.',
      markerAlt: 'Ştat yol nişanı',
      far: (borders: number) => `${borders} ştat aralıdasan.`,
      marker: (text: string) => `Nişanı: ${text}.`,
    },
    route: {
      start: 'Başlanğıca qonşu olan ştata toxun.',
      now: (name: string, local?: string) => `İndi ${name} ştatındasan${local ? ` (${local})` : ''}.`,
    },
    sprint: {
      hint: 'Ştatın adını yaz, düz olanda özü qəbul olunur.',
      input: 'Ştatın adı',
      perfect: 'Əlli ştatın əllisi! Əla nəticədir.',
    },
  },
  street: {
    lead: 'OpenGuesser və ya GeoGuessr-də ABŞ düşəndə gördüyün detalları seç, uyğun gəlməyən ştatlar sönəcək. Bunlar tipik əlamətlərdir, istisnalar olur, ona görə ən azı iki detal tut.',
    groups: {
      nature: 'Təbiət',
      road: 'Yol',
      signs: 'Dirək və nişanlar',
      buildings: 'Evlər',
      plates: 'Maşın nömrəsi',
      stores: 'Mağazalar',
    },
    empty: 'Siyahıdan küçədə gördüyünü seç. Xəritədə yalnız uyğun ştatlar yanacaq.',
    matches: (n: number) => `${n} ştat uyğundur`,
    noMatch: 'Hamısı birlikdə heç bir ştat üçün tipik deyil',
    lookalikes: 'Oxşar ştatları ayır',
    markers: '50 ştatın yol nişanı',
    markersLead: 'Nişana toxun, həmin ştatın bütün küçə əlamətləri açılsın.',
  },
  about: {
    flag: {
      alt: 'ABŞ bayrağı',
      heading: 'Bayrağı oxu: 13 koloniya, 50 ştat',
    },
    notCapital: {
      heading: (n: number) => `${n} ştatda paytaxt ən böyük şəhər deyil`,
      lead: 'Ən məşhur 10 tələ:',
    },
    history: '400 ildən çox tarix, 13 dönüş nöqtəsi',
    records: {
      population: 'Əhali, milyon (2020)',
    },
    holidays: {
      heading: 'Federal bayramlar',
      next: (days: number) => `Növbəti federal bayrama ${days} gün qalıb`,
      today: (name: string) => `Bu gün bayramdır: ${name}`,
    },
    play: 'ABŞ viktorinasına başla',
  },
  plates: {
    lead: 'Amerikada uşaqlar yolda müxtəlif ştatların maşın nömrələrini axtarır. Burada nömrəni bilməklə qazanırsan: oyunda ştatın yerini və paytaxtını ilk cəhddən tap. Səhv etsən, həmin nişan silinir. Nömrədəki rəqəm ştatın birliyə qoşulduğu ildir.',
    note: 'Bu nömrələr təxəyyül məhsuludur. Real nömrələrin rəngi hər ştatın öz səhifəsindədir.',
  },
  sources: {
    factsItems: [
      ['Əhali, sahə və sərhədlər: ABŞ Siyahıyaalma Bürosu', 'https://www.census.gov/'],
      ['Xəritə cizgiləri: us-atlas 3.0.1 (ISC lisenziyası)', 'https://github.com/topojson/us-atlas'],
      ['Küçə ipucları: Plonk It, ABŞ bələdçisi', 'https://www.plonkit.net/united-states'],
      [
        'Küçə ipucları: icmanın ştat cədvəli',
        'https://docs.google.com/spreadsheets/d/1P7LRYb13phYIYWlu4KSXxTosMGV44tHFU_EgqQvEXVQ/edit',
      ],
      [
        'Nömrə dizaynları: Vikipediya',
        'https://en.wikipedia.org/wiki/United_States_license_plate_designs_and_serial_formats',
      ],
    ] as [string, string][],
    drawings:
      'Dirək, nişan və yol cizgisi sxemləri yazılı təsvirlər əsasında çəkilib. Nömrələrin rəngi təxminidir. Yol nişanlarının şəkilləri Wikimedia Commons-dandır və ictimai mülkiyyətdir.',
  },
};

export default ui;
