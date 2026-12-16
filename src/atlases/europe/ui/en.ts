import type { EuropeUi } from '../types';
import { count } from '@/i18n/en/format';

const countries = (n: number) => count(n, 'country', 'countries');

const ui: EuropeUi = {
  site: {
    name: 'Europe Road Atlas',
    footer:
      'Population: World Bank, 2025. Area: official statistics, for France only the part in Europe. Borders follow international law, and the outlines of small countries are simplified. Your results are stored only in this browser.',
  },
  pages: {
    map: {
      nav: 'Live map',
      title: 'Map of Europe: 50 countries, capitals and local time',
      description:
        'An interactive map of Europe: countries, capitals, time zones, population and how the European Union grew.',
    },
    places: {
      nav: 'Countries',
      title: 'The 50 countries of Europe: list, capitals and codes',
      description: 'All 50 countries by region: name, capital, code and a separate page for each one.',
    },
    route: {
      nav: 'Learn',
      title: 'Learn the countries of Europe in 11 stops',
      description: '50 countries in 11 small groups. Look through the cards first, then take the test.',
    },
    games: {
      nav: 'Games',
      title: 'Map games of Europe: countries and capitals',
      description:
        'Find the country, capitals, silhouettes, build a route, 50 countries in 10 minutes and a Europe quiz. Free, no sign-up.',
    },
    street: {
      nav: 'Spot the country',
      title: 'Europe clues for GeoGuessr and OpenGuesser',
      description:
        'How to recognize a country in street view: language and alphabet, road signs, license plates, poles. Pick what you see and the map keeps only the countries that fit.',
    },
    about: {
      nav: 'About Europe',
      title: 'Europe in brief: flag, union, history',
      description:
        'What the flag of Europe means, how the European Union works, turning points in history, national holidays and country codes.',
    },
    plates: {
      nav: 'My plates',
      title: 'Your collection of country plates',
      description: 'Earn a license plate for every country you learn and collect all 50.',
    },
    sources: {
      nav: 'Sources',
      title: 'Sources and photo credits',
      description: 'Where the facts, the map, the street clues and the photos in the atlas come from.',
    },
  },
  regions: {
    north: 'North',
    west: 'West',
    central: 'Central',
    south: 'South',
    southeast: 'Balkans',
    east: 'East',
    caucasus: 'Caucasus and Türkiye',
  },
  zones: {
    iceland: 'Iceland',
    'west-europe': 'Western Europe',
    'central-europe': 'Central Europe',
    'east-europe': 'Eastern Europe',
    moscow: 'Moscow, Minsk, Istanbul',
    caucasus: 'South Caucasus',
  },
  map: {
    label: 'Map of the countries of Europe',
  },
  atlas: {
    heading: 'Live map of Europe',
    layers: {
      history: 'How the EU grew',
    },
    placeCount: countries,
    regionsHint:
      'Tap a country to open its card. The letters are its international code, the dots are the smallest countries.',
    populationBins: ['up to 1 M', '1–5', '5–10', '10–40', 'over 40 M'],
    populationHint:
      'Six countries have more than 50 million people each: Russia, Türkiye, Germany, the United Kingdom, France and Italy.',
    play: 'Play from 1958',
    historyText: ({ count: n, joined, left }) =>
      [
        `${countries(n)} in the European Union.`,
        joined.length && `Joined this year: ${joined.join(', ')}.`,
        left.length && `Left this year: ${left.join(', ')}.`,
        'Borders are drawn as they are today.',
      ]
        .filter(Boolean)
        .join(' '),
    allViews: 'All of Europe',
    search: 'Find a country, capital or city',
    searchHint: 'For example: Czechia, Oslo',
    sightPlace: 'Country',
  },
  place: {
    title: (name, local) => `${name}${local ? ` (${local})` : ''}: capital, map and road clues`,
    description: (name, capital, hook) => `${name}, capital: ${capital}. ${hook}`,
    splitZone: 'Part of the country is in another time zone.',
    noNeighbors: 'Has no land border with any other country.',
    fullPage: 'Full country page',
    all: 'All countries',
    location: (name) => `${name} on the map of Europe`,
  },
  own: {
    facts: {
      nativeName: 'Calls itself',
      languages: 'Official language',
      currency: 'Currency',
      callingCode: 'Calling code',
      domain: 'Internet domain',
      vehicleCode: 'Car code',
      drives: 'Drives',
      left: 'on the left',
      right: 'on the right',
      eu: 'European Union',
      euSince: (year) => `member since ${year}`,
      euUntil: (from, to) => `member from ${from} to ${to}`,
      euNo: 'not a member',
      schengen: 'Schengen Area',
      yes: 'member',
      no: 'not a member',
    },
    plateCode: (code) => `International code: ${code}`,
    union: {
      heading: 'Three institutions run the European Union',
      lead: 'The 27 countries pass some of their laws together. This is how decisions are made in Brussels and Strasbourg.',
      commission: {
        alt: 'One person from each country, 27 commissioners in all',
        title: 'The Commission proposes',
        text: '1 person from each country, 27 commissioners in all (5-year terms). Only the Commission can propose new laws, and it makes sure they are carried out.',
      },
      parliament: {
        alt: '361 of the 720 seats in Parliament make a majority',
        title: 'The Parliament votes',
        text: 'Citizens elect its 720 members directly every 5 years. A majority takes 361 votes. Germany has 96 seats, Malta has 6.',
        majority: 'majority',
      },
      council: {
        alt: 'A decision needs 15 of the 27 countries and 65 percent of the population',
        title: 'The Council agrees',
        text: 'Ministers from the member countries meet here. A decision usually needs 15 of the 27 countries, with 65% of the population between them.',
        states: '15 / 27 countries',
        people: '65% of the population',
      },
    },
    finder: {
      heading: 'Which country has this code?',
      hint: 'Type the code from a phone number, a website or a license plate.',
      label: 'Code',
      example: 'For example: +48, .ch, SK',
      none: 'No country in Europe has this code.',
      phone: 'phone',
      domain: 'domain',
      plate: 'car',
    },
  },
  streetCard: {
    marker: 'Street sign',
    markerAlt: (name) => `Example of a street name sign: ${name}`,
  },
  route: {
    heading: '50 countries, 11 stops',
    lead: 'Each stop is a group of 4–6 neighboring countries. Look through the cards, then take the test. Score 80% or more to complete the stop.',
    next: 'Next country',
  },
  games: {
    pageTitle: (game) => `Europe map game: ${game}`,
    list: {
      find: { title: 'Find the country', text: 'You get a name, you point to it on the map. Three tries.' },
      street: {
        title: 'Where am I?',
        text: 'Like OpenGuesser: look at a photo, a street sign or a detail and find the country on the map.',
      },
      name: { title: 'Name the country', text: 'One country lights up on the map. Which one is it?' },
      capital: { title: 'Capitals', text: 'Don’t let the largest city fool you.' },
      shape: { title: 'Silhouettes', text: 'Only the outline is shown. A boot, a hexagon, a lion…' },
      route: { title: 'Build a route', text: 'Get from one country to another across the fewest borders.' },
      sprint: {
        title: '50 countries, 10 minutes',
        text: 'Type every country you can remember. Turkey or Türkiye, both count.',
      },
      civics: { title: 'Europe quiz', text: 'History, nature, customs and famous places.' },
      mixed: { title: 'Mixed', text: 'Places, names, capitals and silhouettes together. Like an exam.' },
    },
    setup: {
      pool: 'Which countries',
      all: 'All 50 countries',
    },
    play: {
      findHint: (local) => `${local ? `${local}. ` : ''}Tap this country on the map.`,
      nameQuestion: 'Which country is this?',
      nameHint: 'Pick the name of the yellow country.',
      capitalQuestion: (name) => `${name}: what is the capital?`,
      shapeQuestion: 'Which country has this shape?',
      shapeAlt: 'Outline of a country',
      wrongPlace: (name) => `You tapped: ${name}.`,
    },
    street: {
      question: {
        photo: 'Which country is this road in?',
        marker: 'Which country is this street sign from?',
        clue: 'Where would you see this?',
      },
      hint: 'Tap a country on the map. The right country is 100 points, its neighbor 50, two countries away 20.',
      markerAlt: 'Street name sign',
      far: (borders) => `You are ${countries(borders)} away.`,
      marker: (text) => `Street sign: ${text}.`,
    },
    route: {
      start: 'Tap a country that borders the start.',
      now: (name, local) => `You are here now: ${name}${local ? ` (${local})` : ''}.`,
    },
    sprint: {
      hint: 'Type a country’s name. It is accepted as soon as it is right.',
      input: 'Country name',
      perfect: 'Fifty out of fifty! Excellent.',
    },
  },
  street: {
    lead: 'When OpenGuesser or GeoGuessr drops you in Europe, pick the details you see and the countries that don’t fit will fade. Language and alphabet are the strongest clue. There are exceptions, so use at least two details.',
    groups: {
      language: 'Language and alphabet',
      signs: 'Road signs',
      road: 'Road lines',
      poles: 'Poles',
      plates: 'License plates',
      buildings: 'Houses',
      nature: 'Nature',
      stores: 'Stores',
    },
    empty: 'Pick what you see from the list. Only matching countries will stay lit on the map.',
    matches: (n) => (n === 1 ? '1 country fits' : `${n} countries fit`),
    noMatch: 'No country typically has all of these',
    lookalikes: 'Tell similar countries apart',
    markers: 'Street signs of the 50 countries',
    markersLead:
      'The word next to the street name gives the country away. Tap a sign to see all the street clues for that country.',
  },
  about: {
    flag: {
      alt: 'Flag of Europe: a circle of 12 yellow stars on blue',
      heading: 'Read the flag: 12 stars, one circle',
    },
    notCapital: {
      heading: (n) => `In ${countries(n)} the capital is not the largest city`,
      lead: 'Here they all are, worth remembering:',
    },
    history: 'Europe uniting and changing',
    records: {
      population: 'Population, millions (2025)',
    },
    holidays: {
      heading: 'National holidays',
      next: (days) => `${count(days, 'day')} until the next national holiday`,
      today: (name) => `Today is a holiday: ${name}`,
    },
    play: 'Start the Europe quiz',
  },
  plates: {
    lead: 'On the roads of Europe children look for license plates from other countries. Here you earn a plate by knowing: find the country and its capital on the first try in a game. A mistake takes that mark away. The plate shows the country’s car code, its calling code and its name in its own language.',
    note: 'These plates are made up. What the real ones look like is on each country’s page.',
  },
  sources: {
    factsItems: [
      ['Population: World Bank', 'https://data.worldbank.org/indicator/SP.POP.TOTL'],
      ['Area: UN Statistics Division', 'https://unstats.un.org/unsd/demographic-social/products/dyb/'],
      [
        'Members of the European Union: European Union',
        'https://european-union.europa.eu/principles-countries-history/eu-countries_en',
      ],
      ['Map outlines: Natural Earth, world-atlas 2.0.2', 'https://github.com/topojson/world-atlas'],
      ['Street clues: Plonk It', 'https://www.plonkit.net/guide'],
      [
        'License plate designs: Wikipedia',
        'https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Europe',
      ],
    ],
    drawings:
      'Crimea is shown as part of Ukraine and Northern Cyprus as part of Cyprus. Kosovo is drawn separately: some UN members recognize it, others do not. The drawings of poles, road signs, plates and street signs are based on written descriptions, and their colors are approximate.',
  },
};

export default ui;
