import { format, GERMANY_KM2, form, times } from './format';
import type { CommonUi } from '../types';

/** Interface wording that is the same in every atlas. */
const common: CommonUi = {
  format,
  site: {
    title: 'Дорожный атлас',
    atlases: { us: 'США', europe: 'Европа' },
    contents: { us: '50 штатов', europe: '50 стран' },
    chooser: 'Какая карта?',
    chooserLead: 'Изучай по карте, проверяй себя в играх, узнавай по улицам.',
    atlasNav: 'Атласы',
    skip: 'Перейти к содержанию',
    nav: 'Разделы',
    language: 'Язык',
    alsoHere: 'Эта страница есть на русском',
    close: 'Закрыть',
    plates: 'номеров',
    disclaimer: 'Независимый учебный проект, не связан с GeoGuessr и OpenGuesser.',
    support: 'Поддержать проект',
    ad: 'Реклама',
    notFound: 'Эта дорога никуда не ведёт',
    notFoundText: 'Такой страницы нет, или её адрес изменился.',
    toMap: 'Вернуться к карте',
    noScript:
      'Для карты и игр в браузере должен быть включён JavaScript. Страницы о штатах и странах можно читать и без него.',
  },
  pages: {
    home: {
      title: 'Карты США и Европы: учись, играй, узнавай по улицам',
      description:
        'Штаты США и страны Европы: живые карты, игры и подсказки с улиц. Бесплатно, без регистрации.',
    },
    privacy: {
      nav: 'Приватность',
      title: 'Приватность',
      description: 'Что сайт хранит, а что нет.',
    },
  },
  map: {
    zoomIn: 'Приблизить',
    zoomOut: 'Отдалить',
    reset: 'Вся карта',
  },
  atlas: {
    layers: {
      regions: 'Регионы',
      time: 'Время сейчас',
      population: 'Население',
      sights: 'Что посмотреть',
    },
    layersLabel: 'Слой карты',
    yourTime: 'У тебя',
    year: 'Год',
    stop: 'Остановить',
    views: 'Приблизить карту',
    briefCapital: (capital) => `столица ${capital}`,
    toCard: 'К карточке',
    readMore: 'Подробнее:',
    openCard: (name) => `Открыть карточку ${name}`,
  },
  place: {
    listen: 'Послушать название по-английски',
    capital: 'Столица',
    largestCity: 'Крупнейший город',
    population: 'Население',
    area: 'Площадь',
    localTime: 'Время там',
    timeZone: 'Часовой пояс',
    region: 'Регион',
    neighbors: (n) => `Соседи (${n})`,
    remember: 'Как запомнить',
    practice: 'Теперь проверь себя',
    previous: 'Назад',
    next: 'Дальше',
    compareArea: (km2) => {
      if (km2 === GERMANY_KM2) return '';
      const ratio = km2 / GERMANY_KM2;
      if (ratio >= 1.15) return `В ${times(ratio)} больше Германии.`;
      if (ratio > 0.87) return 'Размером примерно с Германию.';
      return `В ${times(1 / ratio)} меньше Германии.`;
    },
  },
  streetCard: {
    heading: 'Как узнать по дороге?',
    strength: {
      unique: 'Только здесь',
      strong: 'Сильная',
      typical: '',
      sometimes: 'Иногда',
    },
    photoBy: 'Фото',
  },
  route: {
    card: (i, n) => `Карточка ${i} / ${n}`,
    previous: 'Назад',
    test: 'Пройти проверку',
    skipToTest: 'Сразу к проверке',
    done: 'пройдено',
  },
  games: {
    heading: 'Во что сыграем?',
    back: 'Все игры',
    best: {
      percent: (n) => `Лучший результат: ${n}%`,
      routes: (n) => `Кратчайший путь: ${n} ${form(n, 'раз', 'раза', 'раз')}`,
      sprint: (n) => `Рекорд: ${n} / 50`,
    },
    setup: {
      weak: 'Те, что ещё не знаю',
      region: 'Регион',
      stop: 'Остановка',
      count: 'Сколько вопросов',
      everything: 'Все',
      start: 'Начать',
    },
    play: {
      quit: 'Закончить игру',
      progress: (i, n) => `${i} / ${n}`,
      correct: (n) => `Верно: ${n}`,
      points: (n) => `Очки: ${n}`,
      streak: (n) => `Подряд: ${n}`,
      next: 'Следующий вопрос',
      results: 'Посмотреть результат',
      shapeHint: 'Смотри на форму, а не на размер.',
      right: 'Верно!',
      rightFirst: 'Верно с первой попытки!',
      rightLater: 'Нашлось!',
      wrong: (answer) => `Правильный ответ: ${answer}.`,
      triesLeft: (n) =>
        `Попробуй ещё, ${form(n, 'осталась', 'осталось', 'осталось')} ${n} ${form(n, 'попытка', 'попытки', 'попыток')}.`,
      hereItIs: (name) => `Вот где находится ${name}.`,
      won: 'Новый номер твой',
    },
    street: {
      photoAlt: 'Вид на дорогу',
      exact: 'Верно, +100 очков!',
      answer: (names) => `Ответ: ${names.join(', ')}.`,
      close: (points) => `Близко, +${points} ${form(points, 'очко', 'очка', 'очков')}.`,
      noLand: 'Очень далеко.',
      more: (clues) => `Другие приметы: ${clues.join('; ')}.`,
    },
    result: {
      perfect: 'Всё верно!',
      good: 'Очень хорошо',
      retry: 'Пройди ошибки ещё раз, и они запомнятся',
      stopDone: (name) => `Остановка «${name}» пройдена`,
      stopFailed: 'Для этой остановки нужно 80%',
      time: (min, sec) => `Время: ${min} мин ${sec} с.`,
      won: 'Полученные номера',
      missed: 'Что повторить',
      missedCapital: (name, capital) => `${name}: столица ${capital}`,
      redo: 'Повторить ошибки',
      again: 'Сыграть ещё',
      toRoute: 'Продолжить маршрут',
    },
    route: {
      steps: (n, best) => `Пересечено границ: ${n}. Кратчайший путь: ${best}.`,
      back: 'На шаг назад',
      wentBack: 'Вернулись на шаг назад.',
      codes: 'Показать коды',
      another: 'Другой маршрут',
      fresh: 'Новый маршрут',
      notNeighbors: (a, b) => `${a} и ${b} не граничат.`,
      shortest: 'Ты на месте, и кратчайшим путём!',
      arrived: (path) => `Ты на месте! Есть путь короче: ${path.join(' → ')}.`,
    },
    sprint: {
      already: (name) => `${name} уже есть.`,
      added: (name, capital) => `${name}, столица ${capital}`,
      timeLeft: (time) => `Осталось: ${time}`,
      giveUp: 'Закончить и показать остальные',
      forgot: 'Что забылось',
    },
  },
  street: {
    heading: 'Что ты видишь на дороге?',
    groupsLabel: 'Группа подсказок',
    closest: (hits, all) => `, ближе всего (${hits} / ${all}):`,
    pale: 'Бледный цвет: встречается иногда.',
    more: (n) => `и ещё ${n}`,
    remove: (title) => `Убрать: ${title}`,
    clear: 'Очистить всё',
    orderHeading: 'В какой последовательности смотреть в раунде',
    play: 'Сыграть в «Где я?»',
  },
  about: {
    records: {
      heading: 'Самые большие и самые маленькие',
      area: 'Площадь, тыс. км²',
    },
    daily: {
      heading: 'Повседневная жизнь',
    },
    mixups: 'Не перепутай',
  },
  plates: {
    heading: (n) =>
      n === 50
        ? 'Коллекция собрана: 50 номеров'
        : n
          ? `У тебя ${n} ${form(n, 'номер', 'номера', 'номеров')}, осталось ${50 - n}`
          : 'Получи первый номер',
    place: 'Место',
    capital: 'Столица',
    known: 'знаешь',
    unknown: 'пока нет',
    practice: 'Потренировать недостающие',
    reset: 'Сбросить результаты',
    confirm: 'Точно? Нажми ещё раз, и всё удалится',
  },
  sources: {
    facts: 'Факты',
    photos: 'Фотографии',
    photosLead: 'Фотографии взяты из Wikimedia Commons. Они уменьшены, края обрезаны.',
  },
  privacy: {
    sections: [
      {
        title: 'Что хранится',
        text: 'Результаты игр, пройденные остановки, полученные номера и выбранный язык остаются только в твоём браузере (localStorage). Они не отправляются ни на какой сервер. Результаты можно удалить на странице «Мои номера».',
      },
      {
        title: 'Что не хранится',
        text: 'Регистрации нет. Сайт не спрашивает имя, почту и другие личные данные и не использует код слежения и статистики.',
      },
      {
        title: 'Хостинг',
        text: 'Компания, у которой размещён сайт, может недолго хранить технические данные вроде IP-адреса ради безопасности.',
      },
    ],
    contact: 'Контакты',
  },
};

export default common;
