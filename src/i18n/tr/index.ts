import { format, times, TURKEY_KM2 } from './format';
import type { CommonUi } from '../types';

/** Interface wording that is the same in every atlas. */
const common: CommonUi = {
  format,
  site: {
    title: 'Yol atlası',
    atlases: { us: 'ABD', europe: 'Avrupa' },
    contents: { us: '50 eyalet', europe: '50 ülke' },
    chooser: 'Hangi harita?',
    chooserLead: 'Haritada öğren, oyunla sına, sokaktan tanı.',
    atlasNav: 'Atlaslar',
    skip: 'Ana içeriğe geç',
    nav: 'Bölümler',
    language: 'Dil',
    alsoHere: 'Bu sayfanın Türkçesi de var',
    close: 'Kapat',
    plates: 'plaka',
    disclaimer: 'Bağımsız bir eğitim projesidir, GeoGuessr ve OpenGuesser ile bağlantısı yoktur.',
    support: 'Projeye destek ol',
    ad: 'Reklam',
    notFound: 'Bu yol hiçbir yere çıkmıyor',
    notFoundText: 'Aradığın sayfa yok ya da adresi değişmiş.',
    toMap: 'Haritaya dön',
    noScript:
      'Harita ve oyunlar için tarayıcında JavaScript açık olmalı. Eyalet ve ülke sayfaları JavaScript olmadan da okunur.',
  },
  pages: {
    home: {
      title: 'ABD ve Avrupa haritası: öğren, oyna, sokaktan tanı',
      description:
        'ABD eyaletleri ve Avrupa ülkeleri: canlı haritalar, oyunlar ve sokak ipuçları. Ücretsiz, üyeliksiz.',
    },
    privacy: {
      nav: 'Gizlilik',
      title: 'Gizlilik',
      description: 'Sitenin hangi bilgiyi sakladığı ve neyi saklamadığı.',
    },
  },
  map: {
    zoomIn: 'Yakınlaştır',
    zoomOut: 'Uzaklaştır',
    reset: 'Tüm harita',
  },
  atlas: {
    layers: {
      regions: 'Bölgeler',
      time: 'Şu an saat',
      population: 'Nüfus',
      sights: 'Gezilecek yerler',
    },
    layersLabel: 'Harita katmanı',
    yourTime: 'Sende',
    year: 'Yıl',
    stop: 'Durdur',
    views: 'Haritayı yakınlaştır',
    briefCapital: (capital) => `başkenti ${capital}`,
    toCard: 'Karta bak',
    readMore: 'Hakkında oku',
    openCard: (name) => `${name} kartını aç`,
  },
  place: {
    listen: 'Adını İngilizce dinle',
    capital: 'Başkent',
    largestCity: 'En büyük şehir',
    population: 'Nüfus',
    area: 'Yüzölçümü',
    localTime: 'Orada saat',
    timeZone: 'Saat dilimi',
    region: 'Bölge',
    neighbors: (n) => `Komşuları (${n})`,
    remember: 'Aklında tut',
    practice: 'Şimdi kendini sına',
    previous: 'Önceki',
    next: 'Sonraki',
    compareArea: (km2) => {
      if (km2 === TURKEY_KM2) return '';
      const ratio = km2 / TURKEY_KM2;
      if (ratio >= 1.15) return `Türkiye’nin ${times(ratio)} katı büyüklüğünde.`;
      if (ratio > 0.87) return 'Neredeyse Türkiye büyüklüğünde.';
      return `Türkiye bunun ${times(1 / ratio)} katı büyüklüğünde.`;
    },
  },
  streetCard: {
    heading: 'Yoldan nasıl tanırım?',
    strength: {
      unique: 'Yalnızca burada',
      strong: 'Güçlü',
      typical: '',
      sometimes: 'Bazen',
    },
    photoBy: 'Fotoğraf',
  },
  route: {
    card: (i, n) => `Kart ${i} / ${n}`,
    previous: 'Önceki',
    test: 'Durağın testini çöz',
    skipToTest: 'Doğrudan teste geç',
    done: 'tamamlandı',
  },
  games: {
    heading: 'Ne oynuyoruz?',
    back: 'Tüm oyunlar',
    best: {
      percent: (n) => `En iyi: %${n}`,
      routes: (n) => `En kısa rota: ${n} kez`,
      sprint: (n) => `Rekor: ${n} / 50`,
    },
    setup: {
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
      shapeHint: 'Boyuta değil, şekle bak.',
      right: 'Doğru!',
      rightFirst: 'Doğru, hem de ilk denemede!',
      rightLater: 'Buldun!',
      wrong: (answer) => `Doğru cevap: ${answer}.`,
      triesLeft: (n) => `Tekrar dene, ${n} hakkın kaldı.`,
      hereItIs: (name) => `İşte ${name} burada.`,
      won: 'Yeni bir plaka kazandın',
    },
    street: {
      photoAlt: 'Yol manzarası',
      exact: 'Doğru, +100 puan!',
      answer: (names) => `Cevap: ${names.join(', ')}.`,
      close: (points) => `Yaklaştın, +${points} puan.`,
      noLand: 'Çok uzaktasın.',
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
      steps: (n, best) => `Geçtiğin sınır: ${n}. En kısa rota: ${best}.`,
      back: 'Bir adım geri',
      wentBack: 'Bir adım geri döndün.',
      codes: 'Kodları göster',
      another: 'Başka rota',
      fresh: 'Yeni rota',
      notNeighbors: (a, b) => `${a} ile ${b} sınır komşusu değil.`,
      shortest: 'Vardın, hem de en kısa yoldan!',
      arrived: (path) => `Vardın! Daha kısa yol: ${path.join(' → ')}.`,
    },
    sprint: {
      already: (name) => `${name} zaten yazıldı.`,
      added: (name, capital) => `${name}, başkenti ${capital}`,
      timeLeft: (time) => `Kalan süre: ${time}`,
      giveUp: 'Bitir ve kalanları göster',
      forgot: 'Aklına gelmeyenler',
    },
  },
  street: {
    heading: 'Yolda ne görüyorsun?',
    groupsLabel: 'İpucu grubu',
    closest: (hits, all) => `, en yakınları (${hits} / ${all}):`,
    pale: 'Soluk renk: bazen görülür.',
    more: (n) => `ve ${n} tane daha`,
    remove: (title) => `Kaldır: ${title}`,
    clear: 'Hepsini temizle',
    orderHeading: 'Oyun sırasında bu sırayla bak',
    play: '“Neredeyim?” oyununa başla',
  },
  about: {
    records: {
      heading: 'En büyükler ve en küçükler',
      area: 'Yüzölçümü, bin km²',
    },
    daily: {
      heading: 'Günlük hayat',
    },
    mixups: 'Bunları karıştırma',
  },
  plates: {
    heading: (n) =>
      n === 50
        ? 'Koleksiyon tamam: 50 plaka'
        : n
          ? `${n} plakan var, ${50 - n} tane kaldı`
          : 'İlk plakanı kazan',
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

export default common;
