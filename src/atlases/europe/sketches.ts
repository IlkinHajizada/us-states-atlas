/**
 * Small 100×100 SVG drawings of letters, signs, posts, road lines and plates.
 * Drawn from written descriptions, so proportions and colours are approximate.
 */
const BLUE = '#1c4f9c';
const RED = '#c5202c';
const GREEN = '#1d7a4c';
const YELLOW = '#f6c21c';
const ORANGE = '#f08a24';
const BLACK = '#17191a';
const WHITE = '#fff';
const CONCRETE = '#a9b0b2';
const WOOD = '#80603f';

const rect = (x: number, y: number, width: number, height: number, fill: string, more = '') =>
  `<rect x='${x}' y='${y}' width='${width}' height='${height}' fill='${fill}' ${more}/>`;
const path = (d: string, fill: string, more = '') => `<path d='${d}' fill='${fill}' ${more}/>`;
const circle = (cx: number, cy: number, r: number, fill: string, more = '') =>
  `<circle cx='${cx}' cy='${cy}' r='${r}' fill='${fill}' ${more}/>`;
const text = (x: number, y: number, size: number, fill: string, words: string, more = '') =>
  `<text x='${x}' y='${y}' font-size='${size}' font-weight='800' fill='${fill}' text-anchor='middle' ${more}>${words}</text>`;
const times = (count: number, draw: (i: number) => string) =>
  Array.from({ length: count }, (_, i) => draw(i)).join('');

const SKY = rect(0, 0, 100, 70, '#cfe6ef') + rect(0, 70, 100, 30, '#8fae72');
const onPole = (sign: string) => SKY + rect(47, 40, 6, 60, '#8d979c') + sign;

/** Letters that give the language away, two lines at most. */
const letters = (first: string, second = '') => {
  const size = Math.min(second ? 40 : 54, Math.round(150 / Math.max(first.length, second.length)));
  return (
    rect(0, 0, 100, 100, '#223a5e') +
    (second
      ? text(50, 44, size, WHITE, first) + text(50, 84, size, WHITE, second)
      : text(50, 50 + size * 0.36, size, WHITE, first))
  );
};
/** A word on a street name sign. */
const word = (first: string, background = BLUE, ink = WHITE, second = '') =>
  rect(0, 0, 100, 100, '#d9d2c4') +
  rect(6, 28, 88, 44, background, `rx='3' stroke='${ink}' stroke-width='2'`) +
  (second
    ? text(50, 47, 14, ink, first, "font-style='italic'") + text(50, 64, 14, ink, second)
    : text(50, 56, Math.min(21, 125 / first.length), ink, first));

const triangle = (fill: string) =>
  path('M50 10L86 70H14Z', fill, `stroke='${RED}' stroke-width='8' stroke-linejoin='round'`) +
  rect(47, 32, 6, 20, BLACK, "rx='2'") +
  circle(50, 59, 3.4, BLACK);
const chevrons = (background: string, arrows: string) =>
  SKY +
  rect(17, 60, 5, 40, '#8d979c') +
  rect(78, 60, 5, 40, '#8d979c') +
  rect(5, 26, 90, 36, background, "rx='2'") +
  times(3, (i) => path(`M${12 + i * 28} 26h12l12 18-12 18H${12 + i * 28}l12-18z`, arrows));
const townSign = (background: string, ink: string, frame = ink) =>
  SKY +
  rect(17, 50, 5, 50, '#8d979c') +
  rect(78, 50, 5, 50, '#8d979c') +
  rect(6, 24, 88, 34, background, `rx='3' stroke='${frame}' stroke-width='5'`) +
  rect(20, 36, 60, 10, ink, "rx='2'");
const wayShower = (background: string, ink: string, frame = ink) =>
  onPole(
    path(
      'M8 22h66l18 17-18 17H8z',
      background,
      `stroke='${frame}' stroke-width='3' stroke-linejoin='round'`,
    ) + rect(17, 34, 48, 10, ink, "rx='2'"),
  );
/** The sign of a motorway: two lanes passing under a bridge. */
const motorway = (background: string) =>
  onPole(
    rect(22, 6, 56, 56, background, "rx='4'") +
      path('M42 56L46 14h3v42zM58 56L54 14h-3v42z', WHITE) +
      rect(30, 28, 40, 7, WHITE) +
      rect(47.5, 26, 5, 11, background),
  );

const ROAD = rect(0, 0, 100, 100, '#8fae72') + rect(8, 0, 84, 100, '#565c60');
const edges = (fill: string) => rect(12, 0, 3.5, 100, fill) + rect(84.5, 0, 3.5, 100, fill);
const dashes = (x: number, fill: string, count: number, length: number) =>
  times(count, (i) => rect(x, i * (100 / count) + 3, 3.5, length, fill));
const CENTER = dashes(48, WHITE, 3, 20);
const zebra = (stripe: string, base = '#565c60') =>
  rect(0, 0, 100, 100, '#565c60') +
  rect(0, 26, 100, 48, base) +
  times(6, (i) => rect(4 + i * 17, 26, 9, 48, stripe));

/** A roadside marker post. `band` is drawn over the white body. */
const post = (band: string, body = WHITE) =>
  SKY + path('M36 96V16q0-8 8-8h12q8 0 8 8v80z', body, "stroke='#667' stroke-width='1.5'") + band;
const SLANT = (fill: string) => path('M36 34L64 22v34L36 68z', fill);
const pole = (details: string, fill = CONCRETE, width = 20) =>
  SKY + rect(50 - width / 2, 0, width, 100, fill) + details;

const plate = (parts: string, background = WHITE, frame = '#667') =>
  rect(0, 0, 100, 100, '#4b5358') +
  rect(6, 34, 88, 32, background, `rx='4' stroke='${frame}' stroke-width='${frame === '#667' ? 1.5 : 4}'`) +
  parts;
const digits = (ink = BLACK, from = 24) =>
  times(3, (i) => rect(from + i * 9, 42, 6, 16, ink, "rx='1'")) +
  times(3, (i) => rect(from + 32 + i * 9, 42, 6, 16, ink, "rx='1'"));
const band = (x: number, stars = false) =>
  rect(x, 34, 11, 32, '#1b48a0', "rx='3'") +
  (stars
    ? circle(x + 5.5, 44, 3, '#1b48a0', `stroke='${YELLOW}' stroke-width='1.6' stroke-dasharray='1.4 1'`)
    : '');
const EU = band(6, true);

const houses = path('M14 48V36l8-7 8 7v-9h12v9l9-10 9 10v-4h8l9-7 9 7v16z', BLACK);

export const SKETCHES: Record<string, string> = {
  greek: letters('ΩΣ', 'ΛΔ'),
  georgian: letters('აბ', 'გდ'),
  armenian: letters('ԱԵ', 'ՆՓ'),
  cyry: letters('ы', 'э'),
  cyru: letters('ў'),
  cyryi: letters('ї', 'є'),
  cyrhard: letters('път'),
  cyrdj: letters('ђ', 'ћ'),
  cyrkj: letters('ѓ', 'ќ'),
  lstroke: letters('ł'),
  odouble: letters('ő', 'ű'),
  rhook: letters('řě', 'ů'),
  lhook: letters('ľ', 'ô'),
  chook: letters('čš', 'ž'),
  cacute: letters('ć'),
  tcomma: letters('ț', 'ș'),
  edots: letters('ë'),
  schwa: letters('ə'),
  dotless: letters('ı', 'ğ'),
  otilde: letters('õ'),
  longa: letters('āē', 'ģķ'),
  edot: letters('ė', 'ų'),
  thorn: letters('þ', 'ð'),
  oslash: letters('ø', 'æ'),
  aring: letters('å', 'äö'),
  double: letters('ää', 'kk'),
  sharps: word('Straße', WHITE, BLACK),
  strasse: word('Strasse'),
  hbar: letters('ħ', 'ġ'),
  ntilde: letters('ñ'),
  carrer: word('Carrer', WHITE, BLACK),
  rue: word('Rue'),
  via: word('Via', '#efece4', '#2a2a28'),
  straat: word('-straat'),
  ulica: word('ulica'),
  irish: word('Sráid', GREEN, WHITE, 'Street'),

  warnyellow: onPole(triangle(YELLOW)),
  warndiamond: onPole(
    path('M50 6l32 32-32 32-32-32z', YELLOW, `stroke='${BLACK}' stroke-width='4' stroke-linejoin='round'`) +
      rect(47, 22, 6, 20, BLACK, "rx='2'") +
      circle(50, 50, 3.4, BLACK),
  ),
  chevblue: chevrons(BLUE, WHITE),
  chevsweden: chevrons(BLUE, YELLOW),
  chevyellow: chevrons(BLACK, YELLOW),
  chevblack: chevrons(BLACK, WHITE),
  chevred: chevrons(WHITE, RED),
  townyellow: townSign(YELLOW, BLACK),
  townblue: townSign(BLUE, WHITE),
  townred: townSign(WHITE, BLACK, RED),
  townaustria: townSign(WHITE, BLACK, BLUE),
  townskyline: onPole(rect(8, 16, 84, 42, WHITE, `rx='3' stroke='${BLACK}' stroke-width='2'`) + houses),
  wayyellow: wayShower(YELLOW, BLACK),
  waygreen: wayShower(GREEN, WHITE),
  waydanish: wayShower(WHITE, RED),
  waygreek: onPole(
    rect(6, 14, 88, 44, BLUE, `rx='3' stroke='${WHITE}' stroke-width='3'`) +
      text(50, 33, 15, YELLOW, 'ΑΘΗΝΑ') +
      text(50, 51, 15, WHITE, 'ATHINA'),
  ),
  mwgreen: motorway(GREEN),
  mwblue: motorway(BLUE),
  crossnone: onPole(
    rect(20, 8, 60, 60, BLUE, "rx='4'") +
      path('M50 16L74 58H26Z', WHITE) +
      circle(51, 31, 3.4, BLACK) +
      path(
        'M50 35l-5 9M50 35l5 8M50 36v8M50 44l-5 8M50 44l6 8',
        'none',
        `stroke='${BLACK}' stroke-width='3'`,
      ) +
      rect(32, 53, 36, 2, BLACK),
  ),
  crossglobe:
    SKY +
    times(5, (i) => rect(45, 24 + i * 15.2, 10, 15.2, i % 2 ? BLACK : WHITE)) +
    circle(50, 15, 12, ORANGE, "stroke='#b55a10' stroke-width='1.5'"),

  left:
    ROAD +
    CENTER +
    path('M30 88V36h-9l13-20 13 20h-9v52z', WHITE) +
    path('M62 12v52h-9l13 20 13-20h-9V12z', '#ffffff70'),
  centeryellow: ROAD + edges(WHITE) + dashes(48, YELLOW, 3, 22),
  edgeyellow: ROAD + edges(YELLOW) + CENTER,
  edgelong: ROAD + CENTER + dashes(12, WHITE, 2, 38) + dashes(84.5, WHITE, 2, 38),
  edgeshort: ROAD + CENTER + dashes(12, WHITE, 9, 5) + dashes(84.5, WHITE, 9, 5),
  greenstrip:
    ROAD +
    edges(WHITE) +
    rect(44, 0, 12, 100, '#2f9a58') +
    rect(40.5, 0, 3.5, 100, WHITE) +
    rect(56, 0, 3.5, 100, WHITE),
  cyclered: ROAD + rect(8, 0, 26, 100, '#b1493c') + dashes(34, WHITE, 6, 9) + dashes(62, WHITE, 3, 20),
  zebrayellow: zebra(YELLOW),
  zebrared: zebra(WHITE, '#c2423a'),

  postyellow: post(rect(44, 22, 12, 16, WHITE), YELLOW),
  postredband: post(SLANT(RED) + rect(45, 32, 10, 22, '#ff8b8b')),
  postdots: post(SLANT(BLACK) + circle(50, 38, 4.6, WHITE) + circle(50, 52, 4.6, WHITE)),
  postblacktop: post(path('M36 44V16q0-8 8-8h12q8 0 8 8v28z', BLACK) + rect(44, 22, 12, 18, '#ff3b35')),
  posttwo: post(SLANT(BLACK) + rect(45, 28, 10, 13, ORANGE) + rect(45, 46, 10, 13, ORANGE)),
  postdenmark: post(rect(36, 16, 28, 9, ORANGE) + rect(44, 32, 12, 18, YELLOW)),
  postplain: post(rect(44, 20, 12, 26, '#e0302c')),
  postorange: post(rect(44, 22, 12, 24, ORANGE)),
  postround:
    SKY +
    path('M36 96V24q0-16 14-18 14 2 14 18v72z', WHITE, "stroke='#667' stroke-width='1.5'") +
    rect(36, 34, 28, 16, '#9aa3a7'),
  postblocks:
    ROAD.replace("height='100' fill='#8fae72'", "height='100' fill='#a8b58a'") +
    times(4, (i) => rect(1, 6 + i * 25, 12, 8, BLACK) + rect(1, 14 + i * 25, 12, 8, WHITE)) +
    CENTER,
  snowpoles:
    rect(0, 0, 100, 64, '#cfe6ef') +
    rect(0, 64, 100, 36, '#f4f8fa') +
    times(
      3,
      (i) => rect(20 + i * 28, 14 + i * 6, 4, 70 - i * 8, RED) + rect(20 + i * 28, 22 + i * 6, 4, 7, WHITE),
    ),
  poleholes: pole(times(6, (i) => rect(46, 4 + i * 13, 8, 8, '#cfe6ef', "rx='4'"))),
  poleladder: pole(times(6, (i) => rect(43, 4 + i * 16, 14, 11, '#858d90', "rx='1'"))),
  polemetal: pole(
    times(5, (i) => rect(43, 4 + i * 19, 14, 13, '#cfe6ef', "rx='6'")),
    '#77838a',
  ),
  poletwin:
    SKY +
    rect(34, 0, 13, 100, CONCRETE, "rx='3'") +
    rect(52, 0, 13, 100, CONCRETE, "rx='3'") +
    rect(32, 24, 35, 5, '#5d676b') +
    rect(32, 56, 35, 5, '#5d676b'),
  polefoot:
    SKY +
    rect(38, 0, 13, 74, WOOD) +
    rect(51, 44, 14, 56, CONCRETE) +
    rect(36, 50, 31, 4, '#5d676b') +
    rect(36, 64, 31, 4, '#5d676b'),
  polewhite: pole(rect(40, 62, 20, 38, WHITE)),
  polesquare: pole(rect(52, 0, 8, 100, '#8c9497')),
  polehframe:
    SKY +
    rect(27, 12, 6, 88, WOOD) +
    rect(67, 12, 6, 88, WOOD) +
    rect(12, 22, 76, 6, WOOD) +
    times(3, (i) => rect(17 + i * 32, 28, 3, 10, '#5d676b')),

  platenl: plate(EU + digits(), YELLOW),
  platerear:
    rect(0, 0, 100, 100, '#4b5358') +
    rect(6, 14, 88, 30, WHITE, "rx='4'") +
    rect(6, 56, 88, 30, YELLOW, "rx='4'") +
    times(
      6,
      (i) => rect(17 + i * 12, 21, 7, 16, BLACK, "rx='1'") + rect(17 + i * 12, 63, 7, 16, BLACK, "rx='1'"),
    ),
  plateboth: plate(EU + band(83) + digits(BLACK, 21)),
  platered: plate(EU + digits('#a3202f')),
  plateblue: plate(digits('#1c3f94')),
  plateblack: plate(digits(WHITE), BLACK),
  plateredframe: plate(digits(), WHITE, RED),
  plateaustria: plate(EU + rect(17, 36, 76, 2.5, RED) + rect(17, 61.5, 76, 2.5, RED) + digits()),
  plategreenframe: plate(EU + digits(), WHITE, '#2f9a58'),
  platestrip: plate(EU + rect(84, 34, 10, 32, YELLOW, "rx='3'") + digits(BLACK, 20)),
  plateregion: plate(
    rect(72, 34, 2, 32, BLACK) +
      times(5, (i) => rect(13 + i * 11, 42, 7, 16, BLACK, "rx='1'")) +
      rect(79, 39, 4, 12, BLACK) +
      rect(86, 39, 4, 12, BLACK) +
      rect(79, 56, 11, 2, BLUE) +
      rect(79, 58, 11, 2, RED),
  ),
  plateeu: plate(EU + digits()),
  plateplainblue: plate(band(6) + digits()),
  platenoband: plate(digits(BLACK, 21)),

  housered:
    SKY +
    path('M10 46L50 16l40 30z', '#4a4f52') +
    rect(16, 46, 68, 34, '#9c2f28') +
    times(2, (i) => rect(24 + i * 34, 53, 18, 16, WHITE) + rect(27 + i * 34, 56, 12, 10, '#7fa3b5')),
  tiles:
    rect(0, 0, 100, 100, '#f3f3ee') +
    times(16, (i) => {
      const x = (i % 4) * 25;
      const y = Math.floor(i / 4) * 25;
      return (
        path(`M${x + 12.5} ${y + 3}l9.5 9.5-9.5 9.5-9.5-9.5z`, BLUE) +
        circle(x + 12.5, y + 12.5, 3, '#f3f3ee')
      );
    }) +
    path(
      'M0 25h100M0 50h100M0 75h100M25 0v100M50 0v100M75 0v100',
      'none',
      "stroke='#c9ccc9' stroke-width='1.5'",
    ),
  rooftanks:
    SKY +
    rect(8, 46, 84, 40, '#e8dcc2') +
    rect(26, 18, 30, 16, WHITE, "rx='7' stroke='#667' stroke-width='1.5'") +
    path('M30 34v12M52 34v12', 'none', "stroke='#667' stroke-width='2.5'") +
    path('M62 46l20-16v16z', '#2c4a7c') +
    times(3, (i) => rect(18 + i * 25, 56, 12, 14, '#7fa3b5')),
  oniondome:
    SKY +
    path('M50 4v12', 'none', `stroke='${YELLOW}' stroke-width='3'`) +
    path('M50 14c3 10 20 14 20 26 0 8-6 11-9 14H39c-3-3-9-6-9-14 0-12 17-16 20-26z', '#3f7f6d') +
    rect(38, 54, 24, 46, '#f1e6cf') +
    rect(46, 62, 8, 14, '#5b4a36', "rx='4'"),
  minaret:
    SKY +
    path('M50 4l8 24H42z', '#58666c') +
    rect(43, 28, 14, 72, '#eae6da') +
    rect(38, 46, 24, 7, '#cfc9b8') +
    path('M62 100V84q15-18 30 0v16z', '#7c8c92'),
  gaspipes:
    SKY +
    path('M0 60h24V26h50v34h26', 'none', "stroke='#e2b01c' stroke-width='6'") +
    rect(34, 44, 30, 46, '#8a6a4a') +
    rect(4, 60, 4, 34, '#8d979c') +
    rect(92, 60, 4, 34, '#8d979c'),
  shrine: onPole(
    path('M28 26L50 8l22 18z', '#b4553c') +
      rect(32, 26, 36, 28, '#f7f4ea') +
      rect(42, 32, 16, 18, '#4d6f86') +
      path('M50 1v9M46.500 4h7', 'none', `stroke='${BLACK}' stroke-width='2'`),
  ),
  whitetrunks:
    SKY +
    times(
      3,
      (i) =>
        rect(14 + i * 32, 24, 8, 62, '#6f5137') +
        rect(14 + i * 32, 58, 8, 28, WHITE) +
        circle(18 + i * 32, 22, 15, '#5c8a4a'),
    ),
  waysidecross:
    SKY +
    rect(46, 8, 8, 88, '#5f4630') +
    rect(26, 26, 48, 7, '#5f4630') +
    path('M34 24L50 6l16 18', 'none', "stroke='#5f4630' stroke-width='4'") +
    circle(50, 29, 8, 'none', "stroke='#b08a4e' stroke-width='3'"),
  tabac:
    rect(0, 0, 100, 100, '#d9d2c4') +
    path('M50 6l20 44-20 44-20-44z', '#b8232f') +
    text(50, 54, 11, WHITE, 'TABAC'),
  tabacchi:
    rect(0, 0, 100, 100, '#d9d2c4') +
    rect(26, 10, 48, 80, '#1d2f55', "rx='4'") +
    text(50, 70, 56, WHITE, 'T'),
};
