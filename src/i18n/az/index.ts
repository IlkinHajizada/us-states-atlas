import { format, times, AZERBAIJAN_KM2 } from './format';

/** Interface wording that is the same in every atlas. */
const common = {
  format,
  site: {
    title: 'Yol atlası',
    atlases: { us: 'ABŞ', europe: 'Avropa' },
    contents: { us: '50 ştat', europe: '50 ölkə' },
    chooser: 'Hansı xəritə?',
    chooserLead: 'Xəritədə öyrən, oyunla yoxla, küçədən tanı.',
    atlasNav: 'Atlaslar',
    skip: 'Əsas məzmuna keç',
    nav: 'Bölmələr',
    language: 'Dil',
    alsoHere: 'Bu səhifə Azərbaycan dilində də var',
    close: 'Bağla',
    plates: 'nömrə',
    disclaimer: 'Müstəqil tədris layihəsidir, GeoGuessr və OpenGuesser ilə əlaqəsi yoxdur.',
    support: 'Layihəyə dəstək ol',
    ad: 'Reklam',
    notFound: 'Bu yol heç yerə çıxmır',
    notFoundText: 'Axtardığın səhifə yoxdur və ya ünvanı dəyişib.',
    toMap: 'Xəritəyə qayıt',
    noScript:
      'Xəritə və oyunlar üçün brauzerdə JavaScript açıq olmalıdır. Ştatların və ölkələrin səhifələri onsuz da oxunur.',
  },
  pages: {
    home: {
      title: 'ABŞ və Avropa xəritəsi: öyrən, oyna, küçədən tanı',
      description:
        'ABŞ ştatları və Avropa ölkələri: canlı xəritə, oyunlar və küçə ipucları. Pulsuz, qeydiyyatsız.',
    },
    privacy: {
      nav: 'Məxfilik',
      title: 'Məxfilik',
      description: 'Sayt hansı məlumatı saxlayır və nəyi saxlamır.',
    },
  },
  map: {
    zoomIn: 'Yaxınlaşdır',
    zoomOut: 'Uzaqlaşdır',
    reset: 'Bütün xəritə',
  },
  atlas: {
    layers: {
      regions: 'Bölgələr',
      time: 'Saat indi',
      population: 'Əhali',
      sights: 'Görməli yerlər',
    },
    layersLabel: 'Xəritə qatı',
    yourTime: 'Səndə',
    year: 'İl',
    stop: 'Dayandır',
    views: 'Xəritəni yaxınlaşdır',
    briefCapital: (capital: string) => `paytaxtı ${capital}`,
    toCard: 'Karta bax',
    readMore: 'Haqqında oxu',
    openCard: (name: string) => `${name} kartını aç`,
  },
  place: {
    listen: 'Adı ingiliscə dinlə',
    capital: 'Paytaxt',
    largestCity: 'Ən böyük şəhər',
    population: 'Əhali',
    area: 'Sahə',
    localTime: 'Orada saat',
    timeZone: 'Saat qurşağı',
    region: 'Bölgə',
    neighbors: (n: number) => `Qonşuları (${n})`,
    remember: 'Yadda saxla',
    practice: 'İndi özünü yoxla',
    previous: 'Əvvəlki',
    next: 'Növbəti',
    compareArea: (km2: number) => {
      if (km2 === AZERBAIJAN_KM2) return '';
      const ratio = km2 / AZERBAIJAN_KM2;
      if (ratio >= 1.15) return `Azərbaycandan ${times(ratio)} dəfə böyükdür.`;
      if (ratio > 0.87) return 'Azərbaycan boydadır.';
      return `Azərbaycandan ${times(1 / ratio)} dəfə kiçikdir.`;
    },
  },
  streetCard: {
    heading: 'Küçədə necə tanıyım?',
    strength: {
      unique: 'Yalnız burada',
      strong: 'Güclü',
      typical: '',
      sometimes: 'Bəzən',
    },
    photoBy: 'Şəkil',
  },
  route: {
    card: (i: number, n: number) => `Kart ${i} / ${n}`,
    previous: 'Əvvəlki',
    test: 'Dayanacağı yoxla',
    skipToTest: 'Birbaşa yoxlamaya keç',
    done: 'bağlanıb',
  },
  games: {
    heading: 'Nə oynayırıq?',
    back: 'Bütün oyunlar',
    best: {
      percent: (n: number) => `Ən yaxşı: ${n}%`,
      routes: (n: number) => `Tam ən qısa yol: ${n} dəfə`,
      sprint: (n: number) => `Rekord: ${n} / 50`,
    },
    setup: {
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
      shapeHint: 'Ölçüyə yox, formaya bax.',
      right: 'Düzdür!',
      rightFirst: 'Düzdür, ilk cəhddən!',
      rightLater: 'Tapdın!',
      wrong: (answer: string) => `Düzgün cavab: ${answer}.`,
      triesLeft: (n: number) => `Yenidən yoxla, ${n} cəhdin qalıb.`,
      hereItIs: (name: string) => `Bax, ${name} buradadır.`,
      won: 'Yeni nömrə qazandın',
    },
    street: {
      photoAlt: 'Yol mənzərəsi',
      exact: 'Düzdür, +100 xal!',
      answer: (names: string[]) => `Cavab: ${names.join(', ')}.`,
      close: (points: number) => `Yaxınsan, +${points} xal.`,
      noLand: 'Çox uzaqdasan.',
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
      steps: (n: number, best: number) => `Keçdiyin sərhəd: ${n}. Ən qısa yol: ${best}.`,
      back: 'Bir addım geri',
      wentBack: 'Bir addım geri qayıtdın.',
      codes: 'Kodları göstər',
      another: 'Başqa marşrut',
      fresh: 'Yeni marşrut',
      notNeighbors: (a: string, b: string) => `${a} ilə ${b} həmsərhəd deyil.`,
      shortest: 'Çatdın, həm də ən qısa yolla!',
      arrived: (path: string[]) => `Çatdın! Daha qısa yol: ${path.join(' → ')}.`,
    },
    sprint: {
      already: (name: string) => `${name} artıq yazılıb.`,
      added: (name: string, capital: string) => `${name}, paytaxtı ${capital}`,
      timeLeft: (time: string) => `Qalan vaxt: ${time}`,
      giveUp: 'Bitir və qalanları göstər',
      forgot: 'Yadından çıxanlar',
    },
  },
  street: {
    heading: 'Küçədə nə görürsən?',
    groupsLabel: 'İpucu qrupu',
    closest: (hits: number, all: number) => `, ən yaxınları (${hits} / ${all}):`,
    pale: 'Solğun rəng: bəzən rast gəlinir.',
    more: (n: number) => `və daha ${n}`,
    remove: (title: string) => `Sil: ${title}`,
    clear: 'Hamısını təmizlə',
    orderHeading: 'Raundda bu ardıcıllıqla bax',
    play: '«Haradayam?» oyununa başla',
  },
  about: {
    records: {
      heading: 'Ən böyüklər və ən kiçiklər',
      area: 'Sahə, min km²',
    },
    daily: {
      heading: 'Gündəlik həyat',
    },
    mixups: 'Bunları qarışdırma',
  },
  plates: {
    heading: (n: number) =>
      n === 50
        ? 'Kolleksiya tamdır: 50 nömrə'
        : n
          ? `${n} nömrə səndədir, ${50 - n} qalıb`
          : 'İlk nömrəni qazan',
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
    photos: 'Şəkillər',
    photosLead: 'Şəkillər Wikimedia Commons-dandır. Ölçüsü kiçildilib və kənarları kəsilib.',
  },
  privacy: {
    sections: [
      {
        title: 'Nə saxlanılır',
        text: 'Oyun nəticələrin, bağladığın dayanacaqlar, qazandığın nömrələr və seçdiyin dil yalnız sənin brauzerində (localStorage) qalır. Onlar heç bir serverə göndərilmir. Nəticələri «Nömrələrim» səhifəsində silə bilərsən.',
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

export default common;
