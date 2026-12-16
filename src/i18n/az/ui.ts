const digits = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
const decimal = (n: number, places = 1) => String(+n.toFixed(places)).replace('.', ',');
const ENDINGS = ['', 'ci', 'ci', 'cü', 'cü', 'ci', 'cı', 'ci', 'ci', 'cu'];
const TENS = ['', 'cu', 'ci', 'cu', 'cı', 'ci'];
const ordinal = (n: number) => `${n}-${n % 10 ? ENDINGS[n % 10] : TENS[n / 10]}`;
const AZERBAIJAN_KM2 = 86_600;

const ui = {
  format: {
    digits,
    decimal,
    ordinal,
    months: ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avq', 'sen', 'okt', 'noy', 'dek'],
  },

  site: {
    name: 'ABŞ yol atlası',
    tagline: '50 ştatı xəritədə öyrən, oyunla yoxla, küçədən tanı.',
    skip: 'Əsas məzmuna keç',
    nav: 'Bölmələr',
    plates: 'nömrə',
    footer:
      'Əhali: ABŞ siyahıyaalması, 2020. Sahə: ABŞ Siyahıyaalma Bürosu, su sahələri ilə birlikdə. Seçici səsləri: 2024 və 2028-ci il seçkiləri üçün. Nəticələrin yalnız bu brauzerdə saxlanılır.',
    disclaimer: 'Müstəqil tədris layihəsidir, GeoGuessr və OpenGuesser ilə əlaqəsi yoxdur.',
    support: 'Layihəyə dəstək ol',
    ad: 'Reklam',
    notFound: 'Bu yol heç yerə çıxmır',
    notFoundText: 'Axtardığın səhifə yoxdur və ya ünvanı dəyişib.',
    toMap: 'Xəritəyə qayıt',
    noScript:
      'Xəritə və oyunlar üçün brauzerdə JavaScript açıq olmalıdır. Ştatlar haqqında səhifələr onsuz da oxunur.',
  },

  pages: {
    home: {
      nav: 'Canlı xəritə',
      title: 'ABŞ xəritəsi: 50 ştat, paytaxtlar və canlı saat',
      description:
        'ABŞ-ın interaktiv xəritəsi Azərbaycan dilində: ştatlar, paytaxtlar, saat qurşaqları, əhali və birliyə qoşulma tarixi.',
    },
    states: {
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
    privacy: {
      nav: 'Məxfilik',
      title: 'Məxfilik',
      description: 'Sayt hansı məlumatı saxlayır və nəyi saxlamır.',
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
    zoomIn: 'Yaxınlaşdır',
    zoomOut: 'Uzaqlaşdır',
    reset: 'Bütün xəritə',
    dcNotState: 'Washington, D.C. paytaxt şəhərdir, ştat deyil.',
  },

  atlas: {
    heading: 'ABŞ-ın canlı xəritəsi',
    layers: {
      regions: 'Bölgələr',
      time: 'Saat indi',
      population: 'Əhali',
      history: 'Necə böyüyüb',
      sights: 'Görməli yerlər',
    },
    layersLabel: 'Xəritə qatı',
    stateCount: (n: number) => `${n} ştat`,
    regionsHint: 'Ştata toxun, kartı açılsın. Hərflər ştatın rəsmi poçt kodudur.',
    yourTime: 'Səndə',
    populationBins: ['1,5 mln-dək', '1,5–4', '4–7,5', '7,5–15', '15 mln-dan çox'],
    populationHint: 'Dörd ştatda (Kaliforniya, Texas, Florida, Nyu-York) ölkə əhalisinin üçdə biri yaşayır.',
    year: 'İl',
    play: '1787-dən oynat',
    stop: 'Dayandır',
    historyText: (count: number, joined: string[]) =>
      `${count} ştat. ${joined.length ? `Bu il qoşulan: ${joined.join(', ')}.` : 'Bu il yeni ştat yoxdur.'} Sərhədlər bugünkü kimi çəkilib.`,
    views: 'Xəritəni yaxınlaşdır',
    allViews: 'Bütün ABŞ',
    search: 'Ştat, paytaxt və ya şəhər axtar',
    searchHint: 'Məsələn: Texas, Albany',
    briefCapital: (capital: string) => `paytaxtı ${capital}`,
    toCard: 'Karta bax',
    readMore: 'Haqqında oxu',
    sightState: 'Ştat',
    openCard: (name: string) => `${name} kartını aç`,
    dc: {
      name: 'Kolumbiya dairəsi',
      hook: 'Ölkənin paytaxtıdır, amma ştat deyil.',
      text: 'Ağ Ev, Kapitoli və Ali Məhkəmə buradadır. Əhalisi 689 545 nəfərdir (2020), prezident seçkisində 3 seçici səsi var. Merilendlə Virciniyanın arasında yerləşir.',
    },
  },

  state: {
    title: (name: string, local?: string) =>
      `${name}${local ? ` (${local})` : ''} ştatı: paytaxtı, xəritəsi və əlamətləri`,
    description: (name: string, capital: string, hook: string) =>
      `${name} ştatının paytaxtı ${capital}. ${hook}`,
    listen: 'Adı ingiliscə dinlə',
    capital: 'Paytaxt',
    largestCity: 'Ən böyük şəhər',
    population: 'Əhali',
    area: 'Sahə',
    admitted: 'Birliyə qoşulub',
    admittedValue: (year: number, order: number) => `${year}, ${ordinal(order)} ştat`,
    electoralVotes: 'Seçici səsi',
    localTime: 'Orada saat',
    timeZone: 'Saat qurşağı',
    region: 'Bölgə',
    code: 'Poçt kodu',
    nickname: 'Ləqəb',
    splitZone: 'Ştatın bir hissəsi qonşu saat qurşağındadır.',
    neighbors: (n: number) => `Qonşuları (${n})`,
    noNeighbors: 'Heç bir ştatla həmsərhəd deyil.',
    fullPage: 'Ştatın tam səhifəsi',
    all: 'Bütün ştatlar',
    location: (name: string) => `${name} ABŞ xəritəsində`,
    remember: 'Yadda saxla',
    practice: 'İndi özünü yoxla',
    previous: 'Əvvəlki',
    next: 'Növbəti',
    compareArea: (km2: number) => {
      const ratio = km2 / AZERBAIJAN_KM2;
      if (ratio >= 1.15) return `Azərbaycandan ${decimal(ratio)} dəfə böyükdür.`;
      if (ratio > 0.87) return 'Azərbaycan boydadır.';
      return `Azərbaycandan ${decimal(1 / ratio)} dəfə kiçikdir.`;
    },
  },

  streetCard: {
    heading: 'Küçədə necə tanıyım?',
    marker: 'Yol nişanı',
    markerAlt: (name: string) => `${name} ştatının yol nişanı`,
    frontPlate: 'Öndə də nömrə var',
    noFrontPlate: 'Öndə nömrə yoxdur',
    plate: 'Nömrəsi',
    strength: { unique: 'Yalnız burada', strong: 'Güclü', typical: '', sometimes: 'Bəzən' },
    photoBy: 'Şəkil',
  },

  route: {
    heading: '50 ştat, 9 dayanacaq',
    lead: 'Hər dayanacaqda 4–6 qonşu ştat var. Əvvəl kartlara bax, sonra yoxlamadan keç. 80% və daha çox düzgün cavabla dayanacaq bağlanır.',
    card: (i: number, n: number) => `Kart ${i} / ${n}`,
    previous: 'Əvvəlki',
    next: 'Növbəti ştat',
    test: 'Dayanacağı yoxla',
    skipToTest: 'Birbaşa yoxlamaya keç',
    done: 'bağlanıb',
  },

  games: {
    heading: 'Nə oynayırıq?',
    pageTitle: (game: string) => `ABŞ xəritəsi oyunu: ${game}`,
    back: 'Bütün oyunlar',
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
    best: {
      percent: (n: number) => `Ən yaxşı: ${n}%`,
      routes: (n: number) => `Tam ən qısa yol: ${n} dəfə`,
      sprint: (n: number) => `Rekord: ${n} / 50`,
    },
    setup: {
      pool: 'Hansı ştatlar',
      all: 'Bütün 50 ştat',
      weak: 'Hələ bilmədiklərim',
      region: 'Bölgə',
      stop: 'Dayanacaq',
      count: 'Sual sayı',
      everything: 'Hamısı',
      start: 'Başla',
    },
    play: {
      quit: 'Oyunu bitir',
      progress: (i: number, n: number) => `${i} / ${n}`,
      correct: (n: number) => `Düzgün: ${n}`,
      points: (n: number) => `Xal: ${n}`,
      streak: (n: number) => `Ardıcıl: ${n}`,
      next: 'Növbəti sual',
      results: 'Nəticəyə bax',
      findHint: (local?: string) => `${local ? `${local}. ` : ''}Xəritədə bu ştata toxun.`,
      nameQuestion: 'Bu hansı ştatdır?',
      nameHint: 'Sarı ştatın adını seç.',
      capitalQuestion: (name: string) => `${name} ştatının paytaxtı hansıdır?`,
      shapeQuestion: 'Bu siluet hansı ştatındır?',
      shapeHint: 'Ölçüyə yox, formaya bax.',
      shapeAlt: 'Ştatın silueti',
      right: 'Düzdür!',
      rightFirst: 'Düzdür, ilk cəhddən!',
      rightLater: 'Tapdın!',
      wrong: (answer: string) => `Düzgün cavab: ${answer}.`,
      wrongState: (name: string) => `Bu, ${name} ştatıdır.`,
      triesLeft: (n: number) => `Yenidən yoxla, ${n} cəhdin qalıb.`,
      hereItIs: (name: string) => `Bax, ${name} buradadır.`,
      won: 'Yeni nömrə qazandın',
    },
    street: {
      question: {
        photo: 'Bu yol hansı ştatdadır?',
        marker: 'Bu yol nişanı hansı ştatındır?',
        clue: 'Bunu harada görərsən?',
      },
      hint: 'Xəritədə ştata toxun. Düz ştat 100, qonşusu 50, iki ştat aralı 20 xal.',
      photoAlt: 'Yol mənzərəsi',
      markerAlt: 'Ştat yol nişanı',
      exact: 'Düzdür, +100 xal!',
      answer: (names: string[]) => `Cavab: ${names.join(', ')}.`,
      close: (points: number) => `Yaxınsan, +${points} xal.`,
      far: (borders: number) => `${borders} ştat aralıdasan.`,
      noLand: 'Çox uzaqdasan.',
      marker: (text: string) => `Nişanı: ${text}.`,
      more: (clues: string[]) => `Başqa əlamətləri: ${clues.join('; ')}.`,
    },
    result: {
      perfect: 'Hamısı düz!',
      good: 'Çox yaxşı',
      retry: 'Səhvləri bir də keç, yadda qalacaq',
      stopDone: (name: string) => `«${name}» dayanacağı bağlandı`,
      stopFailed: 'Bu dayanacaq üçün 80% lazımdır',
      time: (min: number, sec: number) => `Vaxt: ${min} dəq ${sec} san.`,
      won: 'Qazandığın nömrələr',
      missed: 'Təkrar edəcəklərin',
      missedCapital: (name: string, capital: string) => `${name}: paytaxt ${capital}`,
      redo: 'Səhvləri təkrarla',
      again: 'Yenidən oyna',
      toRoute: 'Yola davam et',
    },
    route: {
      start: 'Başlanğıca qonşu olan ştata toxun.',
      steps: (n: number, best: number) => `Keçdiyin sərhəd: ${n}. Ən qısa yol: ${best}.`,
      back: 'Bir addım geri',
      wentBack: 'Bir addım geri qayıtdın.',
      codes: 'Kodları göstər',
      another: 'Başqa marşrut',
      fresh: 'Yeni marşrut',
      notNeighbors: (a: string, b: string) => `${a} ilə ${b} həmsərhəd deyil.`,
      now: (name: string, local: string) => `İndi ${name} ştatındasan (${local}).`,
      shortest: 'Çatdın, həm də ən qısa yolla!',
      arrived: (path: string[]) => `Çatdın! Daha qısa yol: ${path.join(' → ')}.`,
    },
    sprint: {
      hint: 'Ştatın adını yaz, düz olanda özü qəbul olunur.',
      input: 'Ştatın adı',
      already: (name: string) => `${name} artıq yazılıb.`,
      added: (name: string, capital: string) => `${name}, paytaxtı ${capital}`,
      timeLeft: (time: string) => `Qalan vaxt: ${time}`,
      giveUp: 'Bitir və qalanları göstər',
      forgot: 'Yadından çıxanlar',
      perfect: 'Əlli ştatın əllisi! Əla nəticədir.',
    },
  },

  street: {
    heading: 'Küçədə nə görürsən?',
    lead: 'OpenGuesser və ya GeoGuessr-də ABŞ düşəndə gördüyün detalları seç, uyğun gəlməyən ştatlar sönəcək. Bunlar tipik əlamətlərdir, istisnalar olur, ona görə ən azı iki detal tut.',
    groups: 'İpucu qrupu',
    empty: 'Siyahıdan küçədə gördüyünü seç. Xəritədə yalnız uyğun ştatlar yanacaq.',
    matches: (n: number) => `${n} ştat uyğundur`,
    noMatch: 'Hamısı birlikdə heç bir ştat üçün tipik deyil',
    closest: (hits: number, all: number) => `, ən yaxınları (${hits} / ${all}):`,
    pale: 'Solğun rəng: bəzən rast gəlinir.',
    more: (n: number) => `və daha ${n}`,
    remove: (title: string) => `Sil: ${title}`,
    clear: 'Hamısını təmizlə',
    orderHeading: 'Raundda bu ardıcıllıqla bax',
    order: [
      {
        title: 'Kanada deyil ki?',
        text: 'ABŞ-da «SPEED LIMIT» yazılır və mil/saatdır. Kanadada «MAXIMUM» yazılır və km/saatdır. ABŞ-ın üçbucaq nişanında «YIELD» sözü olur.',
      },
      {
        title: 'Yol nişanını tap.',
        text: 'Hər ştatın öz forması var, bu ən dəqiq ipucudur. Yol ayrıclarına və böyük yola tərəf get.',
      },
      {
        title: 'Maşınların önünə bax.',
        text: 'Bir neçəsində ön nömrə yoxdursa, siyahı 50-dən 22-yə düşür.',
      },
      {
        title: 'Torpaq və bitki.',
        text: 'Qırmızı torpaq və şam cənubdur, boz kol qərbdir, daş hasar Yeni İngiltərədir.',
      },
      {
        title: 'Dirəklər və dirəkciklər.',
        text: 'Kaliforniyanın üç sarı zolağı, Viskonsinin narıncı lövhəsi tək baxışla cavab verir.',
      },
      {
        title: 'Günəş və yol nömrəsi.',
        text: 'Cüt nömrəli Interstate şərq-qərb, tək nömrəli şimal-cənub istiqamətindədir. Kiçik nömrələr cənubda və qərbdədir.',
      },
    ],
    lookalikes: 'Oxşar ştatları ayır',
    markers: '50 ştatın yol nişanı',
    markersLead: 'Nişana toxun, həmin ştatın bütün küçə əlamətləri açılsın.',
    play: '«Haradayam?» oyununa başla',
  },

  about: {
    flag: {
      alt: 'ABŞ bayrağı',
      heading: 'Bayrağı oxu: 13 koloniya, 50 ştat',
      facts: [
        ['13', 'zolaq: 1776-cı ildə müstəqillik elan edən ilk koloniyalar'],
        ['50', 'ulduz: bugünkü ştatlar, sonuncusu 1959-cu ildə Havay'],
        ['1', 'federal dairə: paytaxt Washington, D.C., heç bir ştata daxil deyil'],
        [
          '5',
          'əhalisi olan ərazi: Puerto-Riko, Quam, Virgin adaları, Amerika Samoası, Şimali Marian adaları',
        ],
        ['331', 'milyon əhali (2020-ci il siyahıyaalması)'],
      ] as [string, string][],
    },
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
    history: '400 ildən çox tarix, 13 dönüş nöqtəsi',
    records: {
      heading: 'Ən böyüklər və ən kiçiklər',
      population: 'Əhali, milyon (2020)',
      area: 'Sahə, min km²',
      nature: [
        ['Ən hündür', 'Denali, 6190 m, Alyaska'],
        ['Ən alçaq', 'Ölüm vadisi, dəniz səviyyəsindən 86 m aşağı, Kaliforniya'],
        ['Ən uzun çay', 'Missuri, təxminən 3770 km'],
        ['Ən dərin göl', 'Crater Lake, 594 m, Oreqon'],
        ['Ən kiçik ştat', 'Rod-Aylend, 4 min km², Azərbaycandan təxminən 22 dəfə kiçik'],
      ] as [string, string][],
    },
    holidays: {
      heading: 'Federal bayramlar',
      next: (days: number) => `Növbəti federal bayrama ${days} gün qalıb`,
      today: (name: string) => `Bu gün bayramdır: ${name}`,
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
    daily: {
      heading: 'Gündəlik həyat',
      items: [
        ['911', 'təcili yardım, polis və yanğın üçün tək nömrədir.'],
        ['Tarix ay/gün/il', 'yazılır: 07/04 iyulun 4-dür, aprelin 7-si yox.'],
        ['Çaypulu', 'restoranda adətən hesabın 15–20%-dir.'],
        ['Qiymətə vergi daxil deyil:', 'satış vergisi kassada əlavə olunur və ştatdan ştata dəyişir.'],
        ['Qanunlar ştatdan asılıdır:', 'vergi, sürücülük və yaş məhdudiyyətləri fərqli ola bilər.'],
      ] as [string, string][],
    },
    mixups: 'Bunları qarışdırma',
    notCapital: {
      heading: (n: number) => `${n} ştatda paytaxt ən böyük şəhər deyil`,
      lead: 'Ən məşhur 10 tələ:',
    },
    play: 'ABŞ viktorinasına başla',
  },

  plates: {
    heading: (n: number) =>
      n === 50
        ? 'Kolleksiya tamdır: 50 nömrə'
        : n
          ? `${n} nömrə səndədir, ${50 - n} qalıb`
          : 'İlk nömrəni qazan',
    lead: 'Amerikada uşaqlar yolda müxtəlif ştatların maşın nömrələrini axtarır. Burada nömrəni bilməklə qazanırsan: oyunda ştatın yerini və paytaxtını ilk cəhddən tap. Səhv etsən, həmin nişan silinir. Nömrədəki rəqəm ştatın birliyə qoşulduğu ildir.',
    note: 'Bu nömrələr təxəyyül məhsuludur. Real nömrələrin rəngi hər ştatın öz səhifəsindədir.',
    place: 'Yeri',
    capital: 'Paytaxtı',
    known: 'bilirsən',
    unknown: 'hələ yox',
    practice: 'Çatışmayanları məşq et',
    reset: 'Nəticələri sıfırla',
    confirm: 'Əminsən? Bir də bas, hamısı silinəcək',
  },

  sources: {
    facts: 'Məlumatlar',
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
    photos: 'Şəkillər',
    photosLead: 'Şəkillər Wikimedia Commons-dandır. Ölçüsü kiçildilib və kənarları kəsilib.',
  },

  privacy: {
    sections: [
      {
        title: 'Nə saxlanılır',
        text: 'Oyun nəticələrin, bağladığın dayanacaqlar və qazandığın nömrələr yalnız sənin brauzerində (localStorage) qalır. Onlar heç bir serverə göndərilmir. «Nömrələrim» səhifəsində hamısını silə bilərsən.',
      },
      {
        title: 'Nə saxlanılmır',
        text: 'Qeydiyyat yoxdur. Sayt ad, e-poçt və ya başqa şəxsi məlumat istəmir, izləmə və statistika kodu işlətmir.',
      },
      {
        title: 'Hostinq',
        text: 'Sayt yerləşdiyi serverin sahibi təhlükəsizlik üçün IP ünvanı kimi texniki məlumatları qısa müddət saxlaya bilər.',
      },
    ],
    contact: 'Əlaqə',
  },
};

export default ui;
