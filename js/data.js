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
      { draw: 'marston-mat', wall: 'right', x: 23, dy: -3, name: 'Marston Mat Wall', story: 'Reminiscent of post-Filipino home and the ability to use existing material at the time can be built into a home.' },
      { draw: 'table', x: 90, dy: 1, name: 'Entry table', story: TODO },
      { draw: 'lamp', x: 188, dy: -3, name: 'Lamp', story: TODO },
      { draw: 'door', wall: 'back', x: 175, name: 'Yellow front door', story: TODO },
      { img: 'images/deco/entrance-13-9mb-mx2l8hve.jpg', x: 215, y: -25, w: 115, h: 214.2, name: 'About the Museum', story: TODO },
      { draw: 'marston-mat', wall: 'right', x: 290, dy: -4, name: 'Marston Mat Wall', story: 'Reminiscent of post-Filipino home and the ability to use existing material at the time can be built into a home.' },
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
      { draw: 'window', x: 100 },
      { draw: 'sofa', x: 5, name: 'Starburst Furniture', story: 'The rise of the space age in the 1950s, starburst design in furniture.' },
      { draw: 'chair', x: 108 },
      { draw: 'table', x: 160 },
      { draw: 'tv', x: 240, name: 'Remake TV', story: 'An inspired remake of the television before with videos playing from the 1950s.' },
      { draw: 'panel', x: 318 },
      { draw: 'lamp', x: 146 },
      { img: 'images/deco/living-room-881kb-mx2lchmw.jpg', wall: 'back', x: 7, y: 35, w: 200, h: 102.7, name: 'Broadcasting Modernity', story: 'Wall art that explains the television and consumer culture of the era.' },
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
      { draw: 'tv', x: 3, dy: 1 },
      { draw: 'cdplayer', x: 78 },
      { draw: 'sofa', x: 148, dy: 1 },
      { draw: 'lamp', x: 251 },
      { draw: 'cabinet', x: 280 },
      { img: 'images/deco/entertainment-room-1-94mb-mx2ld41d.jpg', wall: 'back', x: 44, y: 36, w: 291, h: 115.9, name: 'Entertainment room infographic', story: TODO },
      { img: 'images/deco/copy-of-18-1015-x-389mm-mx40whmn.jpg', x: 10, y: 8, w: 152, h: 61.8, name: 'Polaroid Infographic', story: TODO },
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
      { draw: 'window', x: 250 },
      { draw: 'counter', x: 20 },
      { draw: 'stove', x: 105 },
      { draw: 'fridge', x: 300 },
      { draw: 'panel', panel: 'images/panel-kitchen.jpg', wall: 'back', x: 18, dy: 3, name: 'Women\'s Corner', story: 'A visual reference of the kitchen. The poster “Woman and the Home” shows the stereotype that women belonged at home doing house chores.' },
      { draw: 'chair', wall: 'back', x: 165 },
      { draw: 'table', wall: 'back', x: 200 },
      { draw: 'chair', wall: 'back', x: 275 },
      { draw: 'cookbook', x: 21, dy: -51, name: 'Cookbook', story: 'A flippable cookbook that contains recipes from the time. Can be interacted with in the physical museum.' },
      { draw: 'shrine', wall: 'right', x: 20, name: 'Quezon Memorial Shrine', story: 'A display size of the Quezon Memorial Shrine to showcase its building history and structure.' },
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
      { draw: 'bed', x: 40 },
      { draw: 'nightstand', x: 175 },
      { draw: 'lamp', x: 216 },
      { draw: 'mannequin', x: 245, name: 'Dress on mannequin', story: 'Fashion style of women during the time' },
      { draw: 'sewing', x: 310, name: 'Sewing machine', story: 'Original Sewing Machine from the time and was restored to a condition where it can be displayed.' },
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
    description: 'With the emergence of rock-and-roll, cinema, television, and modern architecture, Filipino style and form of expression has changed. This reflects the continuous fascination of Filipinos with forming new forms of self expression.',
    objects: [
      { draw: 'bed', x: 224, dy: 105 },
      { draw: 'bed', wall: 'back', x: 4, dy: 1 },
      { draw: 'lamp', wall: 'back', x: 4 },
      { draw: 'shelf', wall: 'back', x: 150, dy: -4 },
      { img: 'images/deco/copy-of-16-glamour-groove-and-the-flicker-of-desire-2690x2800mm-mx2l6wbx.jpg', wall: 'back', x: 246, y: 34, w: 142, h: 147.7, name: 'glamour and groove', story: TODO },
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
      { draw: 'bed', wall: 'back', x: 20 },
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
    description: 'A step into the modernism architecture and the rise of new car models.',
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
