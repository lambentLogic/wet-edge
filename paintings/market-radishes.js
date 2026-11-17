// Two radishes on warm paper, with the light falling from the upper left.
const S = window.__sim, h = S.headless, V = S.values, M = window.__minds;
const ink = {
  shade: [['French Ultramarine', 2], ['Raw Umber', 1.2], ['Quinacridone Rose', 0.5]],
  scarlet: [['Pyrrole Rubine', 3], ['Pyrrole Scarlet', 1.4], ['Quinacridone Rose', 1]],
  wine: [['Pyrrole Rubine', 3], ['Perylene Maroon', 1.6], ['Quinacridone Magenta', 0.5]],
  moss: [['Transparent Yellow Oxide', 2.6], ['Perylene Green', 2], ['Phthalo Green', 0.35]],
  lime: [['Transparent Yellow Oxide', 3], ['Bismuth Vanadate Yellow', 1], ['Perylene Green', 1.8]],
  leafShade: [['Perylene Green', 3], ['French Ultramarine', 1], ['Transparent Yellow Oxide', 1]],
  stem: [['Transparent Yellow Oxide', 3], ['Perylene Green', 1.4], ['Bismuth Vanadate Yellow', 0.7]],
  root: [['Raw Umber', 2], ['Transparent Yellow Oxide', 1], ['Perylene Maroon', 0.9]],
};

const load = (mix, strength, radius, wetness, brush = 'round') => {
  S.tool('paint');
  h.setBrushPreset(brush);
  h.setBrush(mix);
  Object.assign(V, { brushPigment: strength, brushRadius: radius, dipLoad: wetness });
};

// Interpolate the drawn landmarks. Keep the pressure continuous on brush paths.
function curve(points, closed = false, steps = 3) {
  const n = points.length;
  const at = i => points[closed ? (i + n) % n : Math.max(0, Math.min(i, n - 1))];
  const path = [];
  const segments = closed ? n : n - 1;
  for (let i = 0; i < segments; i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < steps; k++) {
      const t = k / steps;
      path.push(b.map((v, j) => v + 0.5 * t * (
        c[j] - a[j] + t * (2 * a[j] - 5 * v + 4 * c[j] - d[j]
          + t * (3 * v - a[j] - 3 * c[j] + d[j]))
      )));
    }
  }
  if (!closed) path.push(points[n - 1]);
  return path;
}

const stroke = (points, frames = 2) => S.path(curve(points), frames);
const oval = (x, y, rx, ry) => Array.from({ length: 64 }, (_, i) => {
  const a = i * Math.PI / 32;
  return [x + rx * Math.cos(a), y + ry * Math.sin(a)];
});
const log = text => console.log('[paint]', text);

async function dry(points) {
  S.act('dry', true);
  try {
    await S.skipTo('dry', { points });
  } finally {
    S.act('dry', false);
  }
}

const leaves = [
  {
    outline: [[550, 276], [528, 250], [513, 227], [525, 212], [505, 184],
      [513, 163], [532, 152], [529, 135], [543, 110], [566, 91], [580, 111],
      [583, 142], [570, 166], [580, 174], [573, 204], [561, 219], [563, 248]],
    rib: [[550, 275, 0.7], [548, 240, 0.66], [541, 205, 0.55],
      [544, 177, 0.48], [555, 142, 0.42], [565, 112, 0.08]],
    charge: [[551, 259, 0.15], [556, 227, 0.45], [558, 191, 0.65],
      [559, 164, 0.5], [568, 140, 0.13]],
    veins: [[[544, 213, 0.46], [530, 191, 0.27], [520, 181, 0.06]],
      [[548, 165, 0.46], [565, 147, 0.23], [572, 128, 0.06]]],
    center: [546, 206], color: ink.lime, strength: 0.27,
  },
  {
    outline: [[475, 291], [450, 280], [427, 281], [416, 268], [386, 267],
      [365, 247], [345, 251], [319, 236], [324, 222], [298, 217], [275, 204],
      [251, 178], [291, 171], [322, 178], [348, 175], [380, 190], [386, 205],
      [413, 204], [436, 221], [432, 236], [456, 242], [465, 267]],
    rib: [[474, 289, 0.8], [440, 262, 0.68], [403, 242, 0.64],
      [359, 221, 0.47], [315, 197, 0.42], [268, 181, 0.08]],
    charge: [[450, 271, 0.26], [412, 254, 0.7], [372, 242, 0.75],
      [331, 218, 0.6], [293, 196, 0.08]],
    veins: [[[422, 251, 0.52], [410, 232, 0.28], [392, 213, 0.06]],
      [[391, 237, 0.46], [369, 238, 0.27], [350, 245, 0.06]],
      [[364, 223, 0.48], [353, 201, 0.31], [329, 182, 0.06]]],
    center: [391, 233], color: ink.lime, strength: 0.35,
  },
  {
    outline: [[594, 312], [613, 298], [608, 280], [621, 260], [645, 258],
      [644, 241], [666, 221], [685, 227], [694, 206], [722, 190],
      [750, 192], [767, 178], [811, 174], [789, 214], [765, 225],
      [770, 240], [749, 263], [727, 264], [722, 282], [690, 294],
      [670, 285], [651, 303], [631, 310], [615, 306]],
    rib: [[597, 309, 0.85], [637, 282, 0.76], [674, 257, 0.71],
      [717, 235, 0.61], [753, 212, 0.42], [797, 181, 0.11]],
    charge: [[625, 299, 0.2], [652, 285, 0.65], [691, 275, 0.86],
      [720, 254, 0.9], [751, 235, 0.7], [777, 208, 0.21]],
    veins: [[[647, 276, 0.57], [645, 262, 0.28], [655, 244, 0.06]],
      [[664, 265, 0.55], [687, 269, 0.32], [710, 272, 0.07]],
      [[693, 248, 0.52], [698, 223, 0.35], [719, 203, 0.06]],
      [[724, 230, 0.56], [738, 234, 0.35], [756, 236, 0.06]]],
    center: [705, 243], color: ink.moss, strength: 0.43,
  },
];

const bulbs = [
  {
    outline: [[593, 403], [627, 398], [657, 409], [678, 435], [685, 469],
      [677, 501], [655, 529], [641, 540], [632, 550], [626, 536],
      [598, 522], [568, 496], [552, 468], [551, 439], [568, 415]],
    center: [615, 465], strength: 0.43,
    charge: [[628, 416, 0.23], [652, 434, 0.79], [660, 460, 0.86],
      [660, 480, 0.6], [648, 504, 0.19]],
    tail: [[632, 539, 0.83], [638, 572, 0.62], [654, 593, 0.37],
      [684, 605, 0.22], [697, 619, 0.07]],
    crown: [[588, 410, 0.15], [602, 413, 0.53], [615, 407, 0.63], [625, 407, 0.11]],
  },
  {
    outline: [[456, 353], [490, 349], [525, 358], [552, 381], [565, 415],
      [557, 459], [533, 498], [497, 526], [456, 548], [426, 563],
      [407, 575], [410, 555], [385, 530], [360, 497], [351, 461],
      [356, 425], [371, 395], [403, 371], [433, 359]],
    center: [456, 459], strength: 0.52,
    charge: [[484, 367, 0.18], [517, 384, 0.53], [536, 411, 0.93],
      [531, 444, 0.94], [514, 475, 0.74], [480, 503, 0.29], [446, 526, 0.09]],
    light: [[382, 428, 0.09], [395, 408, 0.29], [414, 397, 0.37],
      [431, 390, 0.26], [446, 386, 0.07]],
    tail: [[417, 558, 0.87], [397, 587, 0.7], [374, 605, 0.48],
      [344, 613, 0.3], [318, 630, 0.2], [310, 649, 0.05]],
    crown: [[448, 359, 0.12], [462, 361, 0.66], [477, 356, 0.73], [494, 357, 0.11]],
  },
];

window.__paintDone = (async () => {
  h.setPaper('coldPress', 57);
  h.setTone('natural');
  S.clear();

  log('Cast shadow');
  await S.dampen(M.maskOf(oval(544, 530, 234, 65)), 0.83, 0.022, 30);
  load(ink.shade, 0.12, 45, 0.31, 'mop');
  await stroke([[370, 530, 0.07], [414, 529, 0.43], [492, 524, 0.7],
    [589, 523, 0.8], [671, 522, 0.62], [749, 501, 0.07]], 3);
  await stroke([[418, 551, 0.11], [495, 547, 0.61], [588, 538, 0.71],
    [668, 532, 0.44], [720, 512, 0.09]], 3);
  load(ink.shade, 0.29, 23, 0.3, 'mop');
  await stroke([[407, 551, 0.1], [442, 546, 0.43], [471, 535, 0.63],
    [510, 515, 0.4], [548, 506, 0.08]], 3);
  await stroke([[575, 523, 0.08], [612, 521, 0.4], [646, 520, 0.58],
    [690, 509, 0.14]], 3);
  await dry([[470, 536], [631, 522]]);
  await S.look('shadow');

  log('Stems and leaves');
  load(ink.stem, 0.47, 9, 0.43);
  await stroke([[479, 359, 0.9], [486, 333, 0.74], [510, 306, 0.58],
    [535, 286, 0.5], [551, 267, 0.31]]);
  await stroke([[467, 361, 0.96], [481, 339, 0.82], [487, 320, 0.72],
    [482, 301, 0.61], [466, 281, 0.37]]);
  await stroke([[614, 413, 0.92], [603, 388, 0.82], [590, 359, 0.72],
    [586, 332, 0.67], [605, 305, 0.56], [622, 291, 0.17]]);
  for (const leaf of leaves) {
    load(leaf.color, leaf.strength, 32, 0.37, 'mop');
    await S.wash(curve(leaf.outline, true), { kind: 'graded', fadeTo: 1.15, paper: 'moist' });
    await S.skipTo('shiny', { points: [leaf.center] });
    load(ink.leafShade, leaf.strength * 0.63, 31, 0.41, 'mop');
    await stroke(leaf.charge);
    await S.skipTo('moist', { points: [leaf.center] });
    load(ink.leafShade, 0.12, 3.3, 0.31, 'rigger');
    await stroke(leaf.rib, 3);
    for (const vein of leaf.veins) await stroke(vein);
  }
  await dry(leaves.map(leaf => leaf.center));
  await S.look('greens');

  log('Root wash and red charges');
  load(ink.root, 0.22, 4.5, 0.35, 'rigger');
  for (const bulb of bulbs) await stroke(bulb.tail, 3);
  for (const bulb of bulbs) {
    load(ink.scarlet, bulb.strength, 51, 0.43, 'mop');
    await S.wash(curve(bulb.outline, true), { kind: 'graded', fadeTo: 0.055, paper: 'moist' });
    await S.skipTo('satin', { points: [bulb.center] });
    load(ink.wine, bulb.strength * 0.68, 37, 0.24, 'mop');
    await stroke(bulb.charge, 3);
    if (bulb.light) {
      S.tool('water');
      Object.assign(V, { brushRadius: 29, dipLoad: 0.09 });
      await stroke(bulb.light, 4);
    }
    await dry([bulb.center]);
  }
  await S.look('bulbs');

  log('Crown scars and fine roots');
  load(ink.wine, 0.57, 5.6, 0.33, 'rigger');
  for (const bulb of bulbs) await stroke(bulb.crown, 3);
  load(ink.root, 0.20, 2.0, 0.34, 'rigger');
  await stroke([[388, 598, 0.43], [384, 609, 0.27], [373, 623, 0.05]], 3);
  await stroke([[639, 576, 0.58], [633, 589, 0.26], [635, 599, 0.06]], 3);
  load(ink.wine, 0.19, 2.7, 0.32, 'rigger');
  await stroke([[373, 476, 0.17], [383, 481, 0.51], [391, 480, 0.09]], 2);
  await stroke([[392, 509, 0.14], [402, 515, 0.48], [411, 515, 0.07]], 2);
  await stroke([[643, 501, 0.14], [653, 500, 0.41], [658, 495, 0.1]], 2);
  await dry([[465, 360], [600, 410], [385, 606], [640, 580]]);
  await S.look('finished');
})();
