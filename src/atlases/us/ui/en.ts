import type { UsUi } from '../types';
import { ordinal, count } from '@/i18n/en/format';

const ui: UsUi = {
  site: {
    name: 'US Road Atlas',
    footer:
      'Population: 2020 US Census. Area: US Census Bureau, including water. Electoral votes: for the 2024 and 2028 elections. Your results are stored only in this browser.',
  },
  pages: {
    map: {
      nav: 'Live map',
      title: 'US map: 50 states, capitals and local time',
      description:
        'An interactive map of the United States: states, capitals, time zones, population and the year each state joined the Union.',
    },
    places: {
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
  },
  district: {
    notPlace: 'Washington, D.C. is the capital city, not a state.',
    name: 'District of Columbia',
    hook: 'The nation’s capital, but not a state.',
    text: 'Home of the White House, the Capitol and the Supreme Court. It has 689,545 residents (2020) and 3 electoral votes in presidential elections. It sits between Maryland and Virginia.',
  },
  atlas: {
    heading: 'Live map of the United States',
    layers: {
      history: 'How it grew',
    },
    placeCount: (n) => count(n, 'state'),
    regionsHint: 'Tap a state to open its card. The letters are its official postal code.',
    populationBins: ['up to 1.5 M', '1.5–4', '4–7.5', '7.5–15', 'over 15 M'],
    populationHint:
      'A third of the country lives in just four states: California, Texas, Florida and New York.',
    play: 'Play from 1787',
    historyText: ({ count: n, joined }) =>
      `${count(n, 'state')}. ${joined.length ? `Joined this year: ${joined.join(', ')}.` : 'No new states this year.'} Borders are drawn as they are today.`,
    allViews: 'Whole US',
    search: 'Find a state, capital or city',
    searchHint: 'For example: Texas, Albany',
    sightPlace: 'State',
  },
  place: {
    title: (name) => `${name}: capital, map and road clues`,
    description: (name, capital, hook) => `The capital of ${name} is ${capital}. ${hook}`,
    splitZone: 'Part of the state is in the neighboring time zone.',
    noNeighbors: 'Borders no other state.',
    fullPage: 'Full state page',
    all: 'All states',
    location: (name) => `${name} on the US map`,
  },
  own: {
    facts: {
      admitted: 'Joined the Union',
      admittedValue: (year, order) => `${year}, ${ordinal(order)} state`,
      electoralVotes: 'Electoral votes',
      code: 'Postal code',
      nickname: 'Nickname',
    },
    frontPlate: 'Cars have a front plate',
    noFrontPlate: 'No front plate',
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
  },
  streetCard: {
    marker: 'Route marker',
    markerAlt: (name) => `${name} state route marker`,
  },
  route: {
    heading: '50 states, 9 stops',
    lead: 'Each stop is a group of 4–6 neighboring states. Look through the cards, then take the test. Score 80% or more to complete the stop.',
    next: 'Next state',
  },
  games: {
    pageTitle: (game) => `US map game: ${game}`,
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
    setup: {
      pool: 'Which states',
      all: 'All 50 states',
    },
    play: {
      findHint: () => 'Tap this state on the map.',
      nameQuestion: 'Which state is this?',
      nameHint: 'Pick the name of the yellow state.',
      capitalQuestion: (name) => `What is the capital of ${name}?`,
      shapeQuestion: 'Which state has this shape?',
      shapeAlt: 'Outline of a state',
      wrongPlace: (name) => `That is ${name}.`,
    },
    street: {
      question: {
        photo: 'Which state is this road in?',
        marker: 'Which state uses this route marker?',
        clue: 'Where would you see this?',
      },
      hint: 'Tap a state on the map. The right state is 100 points, its neighbor 50, two states away 20.',
      markerAlt: 'State route marker',
      far: (borders) => `You are ${count(borders, 'state')} away.`,
      marker: (text) => `Route marker: ${text}.`,
    },
    route: {
      start: 'Tap a state that borders the start.',
      now: (name) => `You are now in ${name}.`,
    },
    sprint: {
      hint: 'Type a state’s name. It is accepted as soon as it is right.',
      input: 'State name',
      perfect: 'Fifty out of fifty! Excellent.',
    },
  },
  street: {
    lead: 'When OpenGuesser or GeoGuessr drops you in the US, pick the details you see and the states that don’t fit will fade. These are typical signs with exceptions, so use at least two.',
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
    lookalikes: 'Tell similar states apart',
    markers: 'Route markers of the 50 states',
    markersLead: 'Tap a marker to see all the road clues for that state.',
  },
  about: {
    flag: {
      alt: 'Flag of the United States',
      heading: 'Read the flag: 13 colonies, 50 states',
    },
    notCapital: {
      heading: (n) => `In ${n} states the capital is not the largest city`,
      lead: 'The 10 most famous traps:',
    },
    history: 'More than 400 years, 13 turning points',
    records: {
      population: 'Population, millions (2020)',
    },
    holidays: {
      heading: 'Federal holidays',
      next: (days) => `${count(days, 'day')} until the next federal holiday`,
      today: (name) => `Today is a holiday: ${name}`,
    },
    play: 'Start the US quiz',
  },
  plates: {
    lead: 'On road trips American children look for license plates from different states. Here you earn a plate by knowing: find the state and its capital on the first try in a game. A mistake takes that mark away. The number on the plate is the year the state joined the Union.',
    note: 'These plates are made up. The colors of the real ones are on each state’s page.',
  },
  sources: {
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
  },
};

export default ui;
