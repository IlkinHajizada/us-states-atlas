import { format, times, UK_KM2, count } from './format';
import type { CommonUi } from '../types';

/** Interface wording that is the same in every atlas. */
const common: CommonUi = {
  format,
  site: {
    title: 'Road Atlas',
    atlases: { us: 'US', europe: 'Europe' },
    contents: { us: '50 states', europe: '50 countries' },
    chooser: 'Which map?',
    chooserLead: 'Learn them on the map, test yourself in games, recognize them from the street.',
    atlasNav: 'Atlases',
    skip: 'Skip to main content',
    nav: 'Sections',
    language: 'Language',
    alsoHere: 'This page is available in English',
    close: 'Close',
    plates: 'plates',
    disclaimer: 'An independent educational project, not affiliated with GeoGuessr or OpenGuesser.',
    support: 'Support the project',
    ad: 'Advertisement',
    notFound: 'This road leads nowhere',
    notFoundText: 'The page you are looking for does not exist or has moved.',
    toMap: 'Back to the map',
    noScript:
      'The map and the games need JavaScript turned on in your browser. The pages about states and countries can be read without it.',
  },
  pages: {
    home: {
      title: 'Maps of the US and Europe: learn, play, recognize from the street',
      description: 'US states and European countries: live maps, games and street clues. Free, no sign-up.',
    },
    privacy: {
      nav: 'Privacy',
      title: 'Privacy',
      description: 'What this site stores and what it does not.',
    },
  },
  map: {
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    reset: 'Whole map',
  },
  atlas: {
    layers: {
      regions: 'Regions',
      time: 'Time now',
      population: 'Population',
      sights: 'Landmarks',
    },
    layersLabel: 'Map layer',
    yourTime: 'You',
    year: 'Year',
    stop: 'Stop',
    views: 'Zoom the map to',
    briefCapital: (capital) => `capital: ${capital}`,
    toCard: 'See card',
    readMore: 'Read about',
    openCard: (name) => `Open the ${name} card`,
  },
  place: {
    listen: 'Listen to the name',
    capital: 'Capital',
    largestCity: 'Largest city',
    population: 'Population',
    area: 'Area',
    localTime: 'Local time',
    timeZone: 'Time zone',
    region: 'Region',
    neighbors: (n) => `Neighbors (${n})`,
    remember: 'Remember it',
    practice: 'Test yourself',
    previous: 'Previous',
    next: 'Next',
    compareArea: (km2) => {
      if (km2 === UK_KM2) return '';
      const ratio = km2 / UK_KM2;
      if (ratio >= 1.15) return `It is ${times(ratio)} times the size of the United Kingdom.`;
      if (ratio > 0.87) return 'It is about the size of the United Kingdom.';
      return `The United Kingdom is ${times(1 / ratio)} times larger.`;
    },
  },
  streetCard: {
    heading: 'How do I spot it from the road?',
    strength: {
      unique: 'Only here',
      strong: 'Strong',
      typical: '',
      sometimes: 'Sometimes',
    },
    photoBy: 'Photo',
  },
  route: {
    card: (i, n) => `Card ${i} / ${n}`,
    previous: 'Previous',
    test: 'Test this stop',
    skipToTest: 'Skip to the test',
    done: 'completed',
  },
  games: {
    heading: 'What shall we play?',
    back: 'All games',
    best: {
      percent: (n) => `Best: ${n}%`,
      routes: (n) => `Shortest route found: ${count(n, 'time')}`,
      sprint: (n) => `Record: ${n} / 50`,
    },
    setup: {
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
      shapeHint: 'Look at the shape, not the size.',
      right: 'Correct!',
      rightFirst: 'Correct on the first try!',
      rightLater: 'You found it!',
      wrong: (answer) => `Correct answer: ${answer}.`,
      triesLeft: (n) => `Try again, ${count(n, 'try', 'tries')} left.`,
      hereItIs: (name) => `Right here: ${name}.`,
      won: 'You earned a new plate',
    },
    street: {
      photoAlt: 'View of a road',
      exact: 'Correct, +100 points!',
      answer: (names) => `Answer: ${names.join(', ')}.`,
      close: (points) => `Close, +${points} points.`,
      noLand: 'You are very far away.',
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
      steps: (n, best) => `Borders crossed: ${n}. Shortest route: ${best}.`,
      back: 'One step back',
      wentBack: 'You went one step back.',
      codes: 'Show codes',
      another: 'Another route',
      fresh: 'New route',
      notNeighbors: (a, b) => `${a} and ${b} do not share a border.`,
      shortest: 'You made it, and by the shortest route!',
      arrived: (path) => `You made it! A shorter route: ${path.join(' → ')}.`,
    },
    sprint: {
      already: (name) => `You already have ${name}.`,
      added: (name, capital) => `${name}, capital ${capital}`,
      timeLeft: (time) => `Time left: ${time}`,
      giveUp: 'Finish and show the rest',
      forgot: 'The ones you missed',
    },
  },
  street: {
    heading: 'What do you see on the road?',
    groupsLabel: 'Clue group',
    closest: (hits, all) => `, the closest are (${hits} / ${all}):`,
    pale: 'Pale color: seen there sometimes.',
    more: (n) => `and ${n} more`,
    remove: (title) => `Remove: ${title}`,
    clear: 'Clear all',
    orderHeading: 'Check in this order during a round',
    play: 'Play “Where am I?”',
  },
  about: {
    records: {
      heading: 'The biggest and the smallest',
      area: 'Area, thousand km²',
    },
    daily: {
      heading: 'Everyday life',
    },
    mixups: 'Don’t mix these up',
  },
  plates: {
    heading: (n) =>
      n === 50
        ? 'The collection is complete: 50 plates'
        : n
          ? `You have ${count(n, 'plate')}, ${50 - n} to go`
          : 'Earn your first plate',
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

export default common;
