import type { UiTexts } from '../types';

const digits = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
const decimal = (n: number, places = 1) => String(+n.toFixed(places));
const ordinal = (n: number) => {
  const last = n % 100 > 10 && n % 100 < 14 ? 0 : n % 10;
  return `${n}${['th', 'st', 'nd', 'rd'][last] ?? 'th'}`;
};
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const UK_KM2 = 243_610;
const SQ_MI = 0.386102;
const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

const ui: UiTexts = {
  format: {
    digits,
    decimal,
    ordinal,
    date: (day, month) => `${MONTHS[month]} ${day}`,
    area: (km2) => `${digits(km2)} km² (${digits(Math.round(km2 * SQ_MI))} sq mi)`,
  },

  site: {
    name: 'US Road Atlas',
    tagline: '50 states: learn them on the map, test yourself, spot them from the road.',
    skip: 'Skip to main content',
    nav: 'Sections',
    language: 'Language',
    alsoHere: 'This page is available in English',
    close: 'Close',
    plates: 'plates',
    footer:
      'Population: 2020 US Census. Area: US Census Bureau, including water. Electoral votes: for the 2024 and 2028 elections. Your results are stored only in this browser.',
    disclaimer: 'An independent educational project, not affiliated with GeoGuessr or OpenGuesser.',
    support: 'Support the project',
    ad: 'Advertisement',
    notFound: 'This road leads nowhere',
    notFoundText: 'The page you are looking for does not exist or has moved.',
    toMap: 'Back to the map',
    noScript:
      'The map and the games need JavaScript turned on in your browser. The state pages can be read without it.',
  },

  pages: {
    home: {
      nav: 'Live map',
      title: 'US map: 50 states, capitals and local time',
      description:
        'An interactive map of the United States: states, capitals, time zones, population and the year each state joined the Union.',
    },
    states: {
      nav: 'States',
      title: 'The 50 US states: list, capitals and abbreviations',
      description: 'All 50 states by region: name, capital, postal code and a separate page for each one.',
    },
    route: {
      nav: 'Learn',
      title: 'Learn the US states in 9 stops',
      description: '50 states in 9 small groups. Look through the cards first, then take the test.',
    },
    games: {
      nav: 'Games',
      title: 'US map games: states and capitals',
      description:
        'Find the state, capitals, silhouettes, build a route, 50 states in 10 minutes and a US quiz. Free, no sign-up.',
    },
    street: {
      nav: 'Spot the state',
      title: 'US state clues for GeoGuessr and OpenGuesser',
      description:
        'How to recognize a US state in street view: route markers, license plates, poles, soil and houses. Pick what you see and the map keeps only the states that fit.',
    },
    about: {
      nav: 'About the US',
      title: 'The US in brief: flag, government, history',
      description:
        'What the flag means, the three branches of government, turning points in history, federal holidays and units.',
    },
    plates: {
      nav: 'My plates',
      title: 'Your license plate collection',
      description: 'Earn a license plate for every state you learn and collect all 50.',
    },
    sources: {
      nav: 'Sources',
      title: 'Sources and photo credits',
      description: 'Where the facts, the map, the route markers and the photos in the atlas come from.',
    },
    privacy: {
      nav: 'Privacy',
      title: 'Privacy',
      description: 'What this site stores and what it does not.',
    },
  },

  regions: { west: 'West', midwest: 'Midwest', south: 'South', northeast: 'Northeast' },
  zones: {
    eastern: 'Eastern',
    central: 'Central',
    mountain: 'Mountain',
    arizona: 'Arizona',
    pacific: 'Pacific',
    alaska: 'Alaska',
    hawaii: 'Hawaii',
  },

  map: {
    label: 'Map of the US states',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    reset: 'Whole map',
    dcNotState: 'Washington, D.C. is the capital city, not a state.',
  },

  atlas: {
    heading: 'Live map of the United States',
    layers: {
      regions: 'Regions',
      time: 'Time now',
      population: 'Population',
      history: 'How it grew',
      sights: 'Landmarks',
    },
    layersLabel: 'Map layer',
    stateCount: (n) => count(n, 'state'),
    regionsHint: 'Tap a state to open its card. The letters are its official postal code.',
    yourTime: 'You',
    populationBins: ['up to 1.5 M', '1.5–4', '4–7.5', '7.5–15', 'over 15 M'],
    populationHint:
      'A third of the country lives in just four states: California, Texas, Florida and New York.',
    year: 'Year',
    play: 'Play from 1787',
    stop: 'Stop',
    historyText: (n, joined) =>
      `${count(n, 'state')}. ${joined.length ? `Joined this year: ${joined.join(', ')}.` : 'No new states this year.'} Borders are drawn as they are today.`,
    views: 'Zoom the map to',
    allViews: 'Whole US',
    search: 'Find a state, capital or city',
    searchHint: 'For example: Texas, Albany',
    briefCapital: (capital) => `capital: ${capital}`,
    toCard: 'See card',
    readMore: 'Read about',
    sightState: 'State',
    openCard: (name) => `Open the ${name} card`,
    dc: {
      name: 'District of Columbia',
      hook: 'The nation’s capital, but not a state.',
      text: 'Home of the White House, the Capitol and the Supreme Court. It has 689,545 residents (2020) and 3 electoral votes in presidential elections. It sits between Maryland and Virginia.',
    },
  },

  state: {
    title: (name) => `${name}: capital, map and road clues`,
    description: (name, capital, hook) => `The capital of ${name} is ${capital}. ${hook}`,
    listen: 'Listen to the name',
    capital: 'Capital',
    largestCity: 'Largest city',
    population: 'Population',
    area: 'Area',
    admitted: 'Joined the Union',
    admittedValue: (year, order) => `${year}, ${ordinal(order)} state`,
    electoralVotes: 'Electoral votes',
    localTime: 'Local time',
    timeZone: 'Time zone',
    region: 'Region',
    code: 'Postal code',
    nickname: 'Nickname',
    splitZone: 'Part of the state is in the neighboring time zone.',
    neighbors: (n) => `Neighbors (${n})`,
    noNeighbors: 'Borders no other state.',
    fullPage: 'Full state page',
    all: 'All states',
    location: (name) => `${name} on the US map`,
    remember: 'Remember it',
    practice: 'Test yourself',
    previous: 'Previous',
    next: 'Next',
    compareArea: (km2) => {
      const ratio = km2 / UK_KM2;
      if (ratio >= 1.15) return `It is ${decimal(ratio)} times the size of the United Kingdom.`;
      if (ratio > 0.87) return 'It is about the size of the United Kingdom.';
      return `The United Kingdom is ${decimal(1 / ratio)} times larger.`;
    },
  },

  streetCard: {
    heading: 'How do I spot it from the road?',
    marker: 'Route marker',
    markerAlt: (name) => `${name} state route marker`,
    frontPlate: 'Cars have a front plate',
    noFrontPlate: 'No front plate',
    plate: 'License plate',
    strength: { unique: 'Only here', strong: 'Strong', typical: '', sometimes: 'Sometimes' },
    photoBy: 'Photo',
  },

  route: {
    heading: '50 states, 9 stops',
    lead: 'Each stop is a group of 4–6 neighboring states. Look through the cards, then take the test. Score 80% or more to complete the stop.',
    card: (i, n) => `Card ${i} / ${n}`,
    previous: 'Previous',
    next: 'Next state',
    test: 'Test this stop',
    skipToTest: 'Skip to the test',
    done: 'completed',
  },

  games: {
    heading: 'What shall we play?',
    pageTitle: (game) => `US map game: ${game}`,
    back: 'All games',
    list: {
      find: { title: 'Find the state', text: 'You get a name, you point to it on the map. Three tries.' },
      street: {
        title: 'Where am I?',
        text: 'Like OpenGuesser: look at a photo, a route marker or a detail and find the state on the map.',
      },
      name: { title: 'Name the state', text: 'One state lights up on the map. Which one is it?' },
      capital: { title: 'Capitals', text: 'Don’t let the largest city fool you.' },
      shape: { title: 'Silhouettes', text: 'Only the outline is shown. A boot, a mitten, a pan…' },
      route: { title: 'Build a route', text: 'Get from one state to another across the fewest borders.' },
      sprint: { title: '50 states, 10 minutes', text: 'Type every state you can remember.' },
      civics: { title: 'US quiz', text: 'Government, history, holidays and everyday life.' },
      mixed: { title: 'Mixed', text: 'Places, names, capitals and silhouettes together. Like an exam.' },
    },
    best: {
      percent: (n) => `Best: ${n}%`,
      routes: (n) => `Shortest route found: ${count(n, 'time')}`,
      sprint: (n) => `Record: ${n} / 50`,
    },
    setup: {
      pool: 'Which states',
      all: 'All 50 states',
      weak: 'Ones I don’t know yet',
      region: 'Region',
      stop: 'Stop',
      count: 'Questions',
      everything: 'All',
      start: 'Start',
    },
    play: {
      quit: 'End game',
      progress: (i, n) => `${i} / ${n}`,
      correct: (n) => `Correct: ${n}`,
      points: (n) => `Points: ${n}`,
      streak: (n) => `In a row: ${n}`,
      next: 'Next question',
      results: 'See results',
      findHint: () => 'Tap this state on the map.',
      nameQuestion: 'Which state is this?',
      nameHint: 'Pick the name of the yellow state.',
      capitalQuestion: (name) => `What is the capital of ${name}?`,
      shapeQuestion: 'Which state has this shape?',
      shapeHint: 'Look at the shape, not the size.',
      shapeAlt: 'Outline of a state',
      right: 'Correct!',
      rightFirst: 'Correct on the first try!',
      rightLater: 'You found it!',
      wrong: (answer) => `Correct answer: ${answer}.`,
      wrongState: (name) => `That is ${name}.`,
      triesLeft: (n) => `Try again, ${count(n, 'try', 'tries')} left.`,
      hereItIs: (name) => `${name} is right here.`,
      won: 'You earned a new plate',
    },
    street: {
      question: {
        photo: 'Which state is this road in?',
        marker: 'Which state uses this route marker?',
        clue: 'Where would you see this?',
      },
      hint: 'Tap a state on the map. The right state is 100 points, its neighbor 50, two states away 20.',
      photoAlt: 'View of a road',
      markerAlt: 'State route marker',
      exact: 'Correct, +100 points!',
      answer: (names) => `Answer: ${names.join(', ')}.`,
      close: (points) => `Close, +${points} points.`,
      far: (borders) => `You are ${count(borders, 'state')} away.`,
      noLand: 'You are very far away.',
      marker: (text) => `Route marker: ${text}.`,
      more: (clues) => `Other clues: ${clues.join('; ')}.`,
    },
    result: {
      perfect: 'All correct!',
      good: 'Very good',
      retry: 'Go over the mistakes once more and they will stick',
      stopDone: (name) => `Stop completed: ${name}`,
      stopFailed: 'You need 80% to complete this stop',
      time: (min, sec) => `Time: ${min} min ${sec} sec.`,
      won: 'Plates you earned',
      missed: 'To repeat',
      missedCapital: (name, capital) => `${name}: capital ${capital}`,
      redo: 'Repeat the mistakes',
      again: 'Play again',
      toRoute: 'Continue the route',
    },
    route: {
      start: 'Tap a state that borders the start.',
      steps: (n, best) => `Borders crossed: ${n}. Shortest route: ${best}.`,
      back: 'One step back',
      wentBack: 'You went one step back.',
      codes: 'Show codes',
      another: 'Another route',
      fresh: 'New route',
      notNeighbors: (a, b) => `${a} and ${b} do not share a border.`,
      now: (name) => `You are now in ${name}.`,
      shortest: 'You made it, and by the shortest route!',
      arrived: (path) => `You made it! A shorter route: ${path.join(' → ')}.`,
    },
    sprint: {
      hint: 'Type a state’s name. It is accepted as soon as it is right.',
      input: 'State name',
      already: (name) => `You already have ${name}.`,
      added: (name, capital) => `${name}, capital ${capital}`,
      timeLeft: (time) => `Time left: ${time}`,
      giveUp: 'Finish and show the rest',
      forgot: 'The ones you missed',
      perfect: 'Fifty out of fifty! Excellent.',
    },
  },

  street: {
    heading: 'What do you see on the road?',
    lead: 'When OpenGuesser or GeoGuessr drops you in the US, pick the details you see and the states that don’t fit will fade. These are typical signs with exceptions, so use at least two.',
    groupsLabel: 'Clue group',
    groups: {
      nature: 'Nature',
      road: 'Road',
      signs: 'Poles and signs',
      buildings: 'Houses',
      plates: 'License plates',
      stores: 'Stores',
    },
    empty: 'Pick what you see from the list. Only matching states will stay lit on the map.',
    matches: (n) => (n === 1 ? '1 state fits' : `${n} states fit`),
    noMatch: 'No state typically has all of these',
    closest: (hits, all) => `, the closest are (${hits} / ${all}):`,
    pale: 'Pale color: seen there sometimes.',
    more: (n) => `and ${n} more`,
    remove: (title) => `Remove: ${title}`,
    clear: 'Clear all',
    orderHeading: 'Check in this order during a round',
    lookalikes: 'Tell similar states apart',
    markers: 'Route markers of the 50 states',
    markersLead: 'Tap a marker to see all the road clues for that state.',
    play: 'Play “Where am I?”',
  },

  about: {
    flag: {
      alt: 'Flag of the United States',
      heading: 'Read the flag: 13 colonies, 50 states',
    },
    power: {
      heading: 'Power is split three ways',
      lead: 'So that no branch can decide everything alone, each one checks the other two.',
      majority: 'needed to win',
      congress: {
        alt: '100 senators and 435 representatives',
        title: 'Congress writes the laws',
        text: 'The Senate has 2 members from each state, 100 in all (6-year terms). The House of Representatives has 435, shared out by population (2-year terms).',
      },
      president: {
        alt: '270 of the 538 electoral votes are needed',
        title: 'The President carries them out',
        text: 'Elected for 4 years, at most twice. The winner needs at least 270 of the 538 electoral votes. Lives in the White House.',
      },
      court: {
        alt: 'The 9 justices of the Supreme Court',
        title: 'The Supreme Court reviews them',
        text: '9 justices decide whether laws agree with the Constitution. The President nominates them, the Senate confirms them, and they serve for life.',
      },
    },
    history: 'More than 400 years, 13 turning points',
    records: {
      heading: 'The biggest and the smallest',
      population: 'Population, millions (2020)',
      area: 'Area, thousand km²',
    },
    holidays: {
      heading: 'Federal holidays',
      next: (days) => `${count(days, 'day')} until the next federal holiday`,
      today: (name) => `Today is a holiday: ${name}`,
    },
    units: {
      heading: 'Convert American units',
      fahrenheit: '°F',
      celsius: '°C',
      mile: 'miles',
      km: 'km',
      pound: 'pounds (lb)',
      kg: 'kg',
      gallon: 'gallons',
      litre: 'liters',
    },
    daily: {
      heading: 'Everyday life',
    },
    mixups: 'Don’t mix these up',
    notCapital: {
      heading: (n) => `In ${n} states the capital is not the largest city`,
      lead: 'The 10 most famous traps:',
    },
    play: 'Start the US quiz',
  },

  plates: {
    heading: (n) =>
      n === 50
        ? 'The collection is complete: 50 plates'
        : n
          ? `You have ${count(n, 'plate')}, ${50 - n} to go`
          : 'Earn your first plate',
    lead: 'On road trips American children look for license plates from different states. Here you earn a plate by knowing: find the state and its capital on the first try in a game. A mistake takes that mark away. The number on the plate is the year the state joined the Union.',
    note: 'These plates are made up. The colors of the real ones are on each state’s page.',
    place: 'Place',
    capital: 'Capital',
    known: 'known',
    unknown: 'not yet',
    practice: 'Practice the missing ones',
    reset: 'Reset results',
    confirm: 'Are you sure? Press again to delete everything',
  },

  sources: {
    facts: 'Facts',
    factsItems: [
      ['Population, area and borders: US Census Bureau', 'https://www.census.gov/'],
      ['Map outlines: us-atlas 3.0.1 (ISC license)', 'https://github.com/topojson/us-atlas'],
      ['Road clues: Plonk It, US guide', 'https://www.plonkit.net/united-states'],
      [
        'Road clues: community table of states',
        'https://docs.google.com/spreadsheets/d/1P7LRYb13phYIYWlu4KSXxTosMGV44tHFU_EgqQvEXVQ/edit',
      ],
      [
        'License plate designs: Wikipedia',
        'https://en.wikipedia.org/wiki/United_States_license_plate_designs_and_serial_formats',
      ],
    ],
    drawings:
      'The drawings of poles, signs and road lines are based on written descriptions. Plate colors are approximate. The route marker images are from Wikimedia Commons and are in the public domain.',
    photos: 'Photos',
    photosLead: 'The photos are from Wikimedia Commons. They were made smaller and may be cropped.',
  },

  privacy: {
    sections: [
      {
        title: 'What is stored',
        text: 'Your game results, completed stops, earned plates and chosen language stay only in your browser (localStorage). They are not sent to any server. You can delete your results on the “My plates” page.',
      },
      {
        title: 'What is not stored',
        text: 'There is no sign-up. The site does not ask for your name, email or other personal data and runs no tracking or analytics code.',
      },
      {
        title: 'Hosting',
        text: 'The company that hosts the site may keep technical data such as IP addresses for a short time for security.',
      },
    ],
    contact: 'Contact',
  },
};

export default ui;
