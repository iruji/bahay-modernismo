/* ============================================================
   ROOMS: the ONE list behind the Home cards, the Exhibit page and the 3D tour.
   ✏️ EDIT ROOMS HERE, OR VISUALLY IN admin.html (which rewrites this file).

   ── ADD A ROOM ─────────────────────────────────────────────
   1. Copy a whole block, from its "{" to its "},".
   2. Paste it into the list. The tour walks the rooms in the order listed.
   3. Change the id (different for every room), title, description and objects.
   4. Save. The room now appears everywhere by itself, and a door to it is
      added automatically from the room above it in the list.
      (Want the door on a particular wall? Add a line in DOORS at the bottom.)

   ── DELETE A ROOM ──────────────────────────────────────────
   Delete the whole block. If a door in DOORS mentions it, delete that line too.

   ── MOVE A ROOM ────────────────────────────────────────────
   Cut its block and paste it somewhere else in the list.

   ── WHERE A ROOM SHOWS ─────────────────────────────────────
   home: true     a card on the Home page ("Explore the house")
   exhibit: true  a section on the Exhibit page
   Every room is in the 3D tour and on the floor plan.

   ── PHOTOS ─────────────────────────────────────────────────
   Put photos in the images folder, named after the room's id:
   living-1.jpg, living-2.jpg ... (lowercase .jpg, start at 1, no gaps, up to 6).
   No photo = the drawing shows.

   ── FLOOR PLAN ─────────────────────────────────────────────
   plan: [column, row, columns wide, rows tall] on a grid of 4 columns × 3 rows.
   Example: plan: [2, 1, 2, 1] = starts in column 2, row 1, 2 wide and 1 tall.
   Rooms on the same floor must not overlap (the browser console, F12, warns).
   floor: which floor it is on (an id from FLOORS). Left out = same floor as the room above.
   color: the plan block's colour. Left out = pink, teal and yellow take turns.

   ── OBJECTS: what is in the room ───────────────────────────
   { draw: 'sofa', x: 5, name: 'Black leather sofa', story: 'Its story.' }
   draw   window door plant lamp sofa chair table cabinet fridge counter
          tv bed mannequin sewing panel car sink toilet tub
   x      left edge, 0 (far left) to about 350 (far right). Put windows first.
   name   a name makes it tappable in the tour; no name = decoration only.
   wall   front (default), right, back or left.
   dy     moves a drawing up (negative) or down (positive), e.g. dy: -30.
   Your own decoration picture instead of a drawing:
   { img: 'images/deco/vase.png', wall: 'left', x: 80, y: 90, w: 60 }
   A wall panel that opens full size when tapped:
   { panel: 'images/panel-kitchen.jpg', x: 150, name: 'Panel title' }

   ── BLANK ROOM TO COPY ─────────────────────────────────────
   {
     id: 'pantry',
     title: 'Pantry',
     home: false,
     exhibit: true,
     wall: 'cream',            // cream, mint, blush or sunny (or a hex code like '#FFF4E4')
     plan: [1, 1, 1, 1],
     description: 'Write one or two sentences about the room.',
     objects: [
       { draw: 'window', x: 40 },
       { draw: 'cabinet', x: 150, name: 'Wooden shelf', story: 'Its story.' },
     ],
   },
   ============================================================ */

// Wall colours you can use in "wall:" (or type a hex code)
const WALLS = { cream: '#FFF4E4', mint: '#D5F0EC', blush: '#FFDDE3', sunny: '#FFF0B8' };
// Colours the floor-plan blocks take turns using (the logo's pink, teal and yellow)
const PLAN_COLORS = ['#F26B83', '#35B8AB', '#F5C32C'];
// Shown when an object has no story written yet.
const TODO = 'Placeholder. Add what visitors should know about this object.';

//@@DATA-START (the editor rewrites everything between the two @@ markers)
// The floors, bottom up. A room's "floor" is one of these ids.
const FLOORS = [
  { id: 'house', level: 'The House', name: 'Where the family lived' },
];

const ROOMS = [
  {
    id: 'entrance',
    floor: 'house',
    title: 'Entrance',
    home: false,
    exhibit: false,
    wall: 'cream',
    color: '#F26B83',
    plan: [1, 1, 1, 1],
    description: 'The front of the house, where the tour begins.',
    objects: [
      { draw: 'window', x: 100 },
      { draw: 'plant', x: 20 },
      { draw: 'table', x: 90, dy: 1, name: 'Entry table', story: TODO },
      { draw: 'lamp', x: 188, dy: -3, name: 'Lamp', story: TODO },
      { draw: 'door', wall: 'back', x: 175, name: 'Yellow front door', story: TODO },
      { img: 'images/deco/entrance-13-9mb-mx2l8hve.jpg', x: 215, y: -25, w: 115, h: 214.2, name: 'About the Museum', story: TODO },
      { img: 'images/deco/optional-entrance1-2mb-mx2v5553.png', x: 11, y: -17, w: 76, h: 50.7 },
    ],
  },
  {
    id: 'living',
    floor: 'house',
    title: 'Living Room',
    home: true,
    exhibit: true,
    wall: 'mint',
    color: '#35B8AB',
    plan: [2, 1, 2, 1],
    description: 'The television transformed the Filipino living room into a space for family entertainment. Families gathered around the television sets and became part of their everyday lives.',
    objects: [
      { draw: 'panel', x: 7, dy: -24, name: 'Abstract folding screen (copy)', story: TODO },
      { draw: 'window', x: 128, dy: -1 },
      { draw: 'chair', x: 28, dy: -1, name: 'Black leather lounge chairs', story: TODO },
      { draw: 'table', x: 92, dy: -1, name: 'Glass-top coffee table', story: TODO },
      { draw: 'tv', x: 170, dy: -1, name: 'Vintage television', story: TODO },
      { draw: 'panel', x: 314, dy: -20, name: 'Abstract folding screen', story: TODO },
      { draw: 'lamp', x: 71, dy: -1, name: 'Arc floor lamp', story: TODO },
      { img: 'images/deco/living-room-881kb-mx2lchmw.jpg', wall: 'back', x: 94, y: 50, w: 200, h: 102.7, name: 'Broadcasting Modernity: Television and Consumer Culture', story: 'The television transformed the Filipino living room into a space for family entertainment. Families gathered around the television sets and became part of their everyday lives.' },
      { draw: 'window', x: 128, dy: -61 },
      { draw: 'window', x: 199, dy: -61 },
      { draw: 'window', x: 199, dy: -1 },
      { draw: 'table', x: 247, dy: -1, name: 'Glass-top coffee table (copy)', story: TODO },
    ],
  },
  {
    id: 'entertainment',
    floor: 'house',
    title: 'Entertainment Room',
    home: true,
    exhibit: true,
    wall: 'mint',
    color: '#F5C32C',
    plan: [4, 1, 1, 1],
    description: 'The entertainment room reflects the post-war optimism of the 1950s, when Filipinos embraced new forms of leisure and entertainment through radio, rock-and-roll, cinema, and the newly introduced television. Its atmosphere captures a period of renewed prosperity and modern living, when the home became a space for relaxation, social gatherings, and cultural expression.',
    objects: [
      { draw: 'tv', x: 3, dy: 1, name: 'Vintage television', story: TODO },
      { draw: 'cdplayer', x: 78, name: 'CD player', story: TODO },
      { draw: 'sofa', x: 148, dy: 1, name: 'Red leather armchair', story: TODO },
      { draw: 'lamp', x: 294, name: 'Lamp', story: TODO },
      { draw: 'cabinet', x: 324, name: 'Stereo console', story: TODO },
      { img: 'images/deco/entertainment-room-1-94mb-mx2ld41d.jpg', x: 27, y: -4, w: 220, h: 87.7, name: 'Entertainment room infographic', story: TODO },
      { img: 'images/deco/copy-of-16-glamour-groove-and-the-flicker-of-desire-2690x2800mm-mx2l6wbx.jpg', wall: 'back', x: 33, y: 36, w: 144, h: 149.8, name: 'Glamour, Groove, and the Flicker of Desire:Midcentury Pop Culture', story: TODO },
      { img: 'images/deco/img-4481-mx35nf7v.jpg', wall: 'back', x: 213, y: 53, w: 153, h: 114.8, name: 'Img 4481', story: TODO },
      { draw: 'lamp', wall: 'back', x: 7 },
      { draw: 'plant', wall: 'back', x: 351, dy: -1 },
      { img: 'images/deco/img-4477-mx35nf3k.jpg', x: 274, y: -1, w: 110, h: 82.5, name: 'Img 4477', story: TODO },
    ],
  },
  {
    id: 'kitchen',
    floor: 'house',
    title: 'Kitchen & Dining Room',
    home: true,
    exhibit: true,
    wall: 'cream',
    color: '#F26B83',
    plan: [3, 2, 2, 1],
    description: 'The modern kitchen became more than a place for preparing meals, but a symbol of postwar modernity and the change in domestic life. The kitchen and dining area is catered towards women, with the color schemes and decorations in the kitchen.',
    objects: [
      { draw: 'window', x: 320, dy: 1 },
      { draw: 'window', x: 236, dy: 1 },
      { draw: 'counter', x: 45, dy: -1, name: 'Kitchen counter', story: TODO },
      { draw: 'stove', x: 131, name: 'Stove', story: TODO },
      { draw: 'fridge', x: 295, name: 'Refrigerator', story: TODO },
      { draw: 'panel', panel: 'images/panel-kitchen.jpg', wall: 'back', x: 87, dy: -2, name: 'The Kitchen as a Technopolitical Space', story: 'Museum panel. Tap to read it in full.' },
      { draw: 'chair', wall: 'back', x: 106, dy: -1, name: 'Dining chair', story: TODO },
      { draw: 'table', wall: 'back', x: 155, dy: -1, name: 'Dining table', story: TODO },
      { draw: 'chair', wall: 'back', x: 238, dy: -1, name: 'Dining chair', story: TODO },
      { img: 'images/deco/img-4474-mx35bpoa.jpg', x: 19, y: -19, w: 193, h: 144.8, name: 'Img 4474', story: TODO },
      { img: 'images/deco/img-4476-mx363eh7.png', wall: 'back', x: 211, y: 5, w: 111, h: 148, name: '1950s Inspired Coca-Cola Poster', story: TODO },
    ],
  },
  {
    id: 'bedroom',
    floor: 'house',
    title: 'Bedroom',
    home: true,
    exhibit: true,
    wall: 'cream',
    color: '#35B8AB',
    plan: [1, 2, 2, 1],
    description: 'The bedroom reflects the traditional domestic ideals of the 1950s, when women were largely expected to fulfill the roles of wives, mothers, and homemakers. However, beneath these expectations, changing social attitudes and the growing feminist movement challenged conventional gender roles, marking the beginning of women\'s pursuit of greater independence and opportunities.',
    objects: [
      { draw: 'window', x: 40 },
      { draw: 'bed', x: 10, dy: -2, name: 'Bed', story: TODO },
      { draw: 'nightstand', x: 148, dy: -2, name: 'Bedside table', story: TODO },
      { draw: 'lamp', x: 189, name: 'Bedside lamp', story: TODO },
      { draw: 'mannequin', x: 224, dy: -2, name: 'Dress on mannequin', story: TODO },
      { draw: 'sewing', x: 275, dy: -1, name: 'Sewing machine', story: TODO },
      { img: 'images/deco/copy-of-32-postwar-suburban-divas-2610x2830-1-mx2rtl4j.jpg', x: 263, y: -12, w: 122, h: 132.2, name: 'Postwar Suburban Divas and the Female Mystique', story: TODO },
      { draw: 'window', wall: 'back', x: 163, dy: -2 },
      { draw: 'window', wall: 'back', x: 290, dy: -1 },
      { draw: 'window', wall: 'back', x: 34, dy: -2 },
      { draw: 'cabinet', wall: 'back', x: 20 },
      { draw: 'sofa', wall: 'back', x: 217, dy: -2 },
    ],
  },
  {
    id: 'teenager-s-room',
    floor: 'house',
    title: 'Teenager\'s Room',
    home: true,
    exhibit: true,
    wall: 'mint',
    color: '#F26B83',
    description: 'With the emergence of rock-and-roll, cinema, television, and modern architecture, Filipino style and form of expression has changed. This reflects the continuous fascination of Filipinos with forming new forms of self-expression.',
    objects: [
      { draw: 'bed', x: 224, dy: 105 },
      { draw: 'bed', wall: 'back', x: 4, dy: 1 },
      { draw: 'lamp', wall: 'back', x: 4 },
      { draw: 'shelf', wall: 'back', x: 141, dy: -4 },
      { img: 'images/deco/copy-of-30-from-greasers-to-jeprox-3795-x-2830mm-mx2lija0.jpg', wall: 'back', x: 221, y: 34, w: 170, h: 127.2, name: 'From Greasers to Jeprox: Youth Culture in Quezon City', story: TODO },
    ],
  },
  {
    id: 'boomer-s-room',
    floor: 'house',
    title: 'Boomer\'s Room',
    home: true,
    exhibit: true,
    wall: 'sunny',
    color: '#35B8AB',
    description: 'The bedroom reflects the postwar baby boom of the 1950s, when children became symbols of national renewal, progress, and a brighter future. With childhood at the center of emerging design and consumer culture, homes increasingly incorporated child-friendly spaces, colorful furnishings, and toys that encouraged play, creativity, and development.',
    objects: [
      { draw: 'bed', x: 20 },
      { img: 'images/deco/copy-of-29-the-boomer-child-3795-x-2830mm-copy-mx2lhbfk.jpg', x: 173, y: 15, w: 196, h: 146.6, name: 'The Boomer Child', story: TODO },
    ],
  },
  {
    id: 'garage',
    floor: 'house',
    title: 'Garage',
    home: true,
    exhibit: true,
    wall: 'blush',
    color: '#F5C32C',
    plan: [1, 3, 4, 1],
    description: 'Placeholder. Describe the garage.',
    objects: [
      { draw: 'car', x: 60, name: 'Red Ford car', story: TODO },
      { draw: 'shelf', x: 290, name: 'Wooden shelf', story: TODO },
    ],
  },
];

/* ============================================================
   DOORS: [roomA, wallA, roomB, wallB] = a door on roomA's wallA leads to roomB,
   arriving through roomB's wallB. Walls: front, right, back, left. They work both ways.
   A new room that is not listed here gets a door from the room above it, on a free wall.
   ============================================================ */
const CONNECTIONS = [
  ['entrance', 'right', 'living', 'left'],
  ['living', 'right', 'entertainment', 'left'],
  ['entertainment', 'right', 'kitchen', 'left'],
  ['kitchen', 'right', 'bedroom', 'left'],
  ['bedroom', 'right', 'garage', 'left'],
  ['garage', 'back', 'teenager-s-room', 'front'],
  ['teenager-s-room', 'right', 'boomer-s-room', 'left'],
];
const EXITS = { entrance: [{ wall: 'left', label: 'Leave the tour' }], garage: [{ wall: 'right', label: 'Exit the museum' }] };  // doors out of the tour
//@@DATA-END

/* ============================================================
   ⛔ STOP: nothing to edit below this line.
   This part gets the list above ready for the pages and the tour.
   ============================================================ */
// Preview from the editor (open index.html?preview): use the draft saved in this browser instead of the lists above.
if (/[?&]preview\b/.test(location.search)) try {
  const d = JSON.parse(localStorage.getItem('bm-draft'));
  d.rooms.forEach((r) => (r.items || []).forEach((o) => { if (o.img && d.pics[o.img]) o.img = d.pics[o.img]; }));
  ROOMS.splice(0, ROOMS.length, ...d.rooms);
  CONNECTIONS.splice(0, CONNECTIONS.length, ...d.conn);
  Object.keys(EXITS).forEach((k) => delete EXITS[k]);
  Object.assign(EXITS, d.exits);
  document.title = 'PREVIEW · ' + document.title;
} catch (e) { console.warn('No editor draft to preview.', e); }

const floor$ = (id) => FLOORS.find((f) => f.id === id) || { level: '', name: '' };
const room$ = (id) => ROOMS.find((r) => r.id === id);
const roomName = (r) => (r.number ? r.number + ': ' : '') + r.title;
ROOMS.forEach((r, i) => {
  r.floor = r.floor || (i ? ROOMS[i - 1].floor : FLOORS[0].id);   // no floor given = the same as the room above
  r.wall = WALLS[r.wall] || r.wall;                                // colour name -> hex code
  r.color = r.color || PLAN_COLORS[i % PLAN_COLORS.length];
  r.exhibit = r.exhibit !== false;
  r.home = r.home === true;
  r.blurb = r.blurb || r.description || '';
  r.items = r.items || (r.objects || []).map((o) => (o.name ? { ...o, story: o.story || TODO } : o));
  r.floorLevel = floor$(r.floor).level;
});

// A room that no door mentions is joined to the room above it, on a wall that is still free.
const OPPOSITE = { right: 'left', front: 'back', left: 'right', back: 'front' };
const usedWalls = (id) => [
  ...CONNECTIONS.filter((c) => c[0] === id).map((c) => c[1]),
  ...CONNECTIONS.filter((c) => c[2] === id).map((c) => c[3]),
  ...(EXITS[id] || []).map((e) => e.wall),
];
ROOMS.forEach((r, i) => {
  if (!i || CONNECTIONS.some((c) => c[0] === r.id || c[2] === r.id)) return;
  const prev = ROOMS[i - 1], count = (w) => prev.items.filter((o) => (o.wall || 'front') === w).length;   // prefer a wall with little on it
  const wall = ['right', 'front', 'left', 'back'].filter((w) => !usedWalls(prev.id).includes(w)).sort((a, b) => count(a) - count(b))[0];
  if (wall) CONNECTIONS.push([prev.id, wall, r.id, OPPOSITE[wall]]);
});

function getDoors(id) {
  const doors = [];
  for (const [a, wa, b, wb, o = {}] of CONNECTIONS) {
    if (a === id) doors.push({ wall: wa, to: b, label: o.label || roomName(room$(b)) });
    if (b === id) doors.push({ wall: wb, to: a, label: o.backLabel || roomName(room$(a)) });
  }
  for (const e of EXITS[id] || []) doors.push({ ...e, exit: true });
  return doors;
}
