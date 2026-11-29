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
  { id: 'ground', level: 'Ground Floor', name: 'Lobby & Orientation' },
  { id: 'second', level: 'Second Floor', name: 'The Modernists' },
  { id: 'third', level: 'Third Floor', name: 'Design & Living' },
  { id: 'house', level: 'The House', name: 'Where the family lived' },
];

const ROOMS = [
  {
    id: 'g1',
    floor: 'ground',
    number: 'Gallery I',
    title: 'Orientation Hall',
    theme: 'Introduction',
    home: false,
    exhibit: false,
    wall: 'cream',
    color: '#F26B83',
    plan: [1, 1, 2, 3],
    description: 'Placeholder. The starting point of the walkthrough, an overview of the museum, its building, and the story of Filipino modernism.',
    objects: [
      { draw: 'panel', x: 58, dy: 18, name: 'Untitled (Welcome Piece)', story: 'Artist Name, 1950. Oil on canvas. Placeholder. Add a short label text describing the work, its context, and why it matters.' },
      { draw: 'cabinet', x: 140, name: 'Building Model', story: 'Architect Name, 1962. Wood and paper. Placeholder. Add a short label text describing the work, its context, and why it matters.' },
    ],
  },
  {
    id: 'g2',
    floor: 'ground',
    number: 'Gallery II',
    title: 'The House Itself',
    theme: 'Architecture',
    home: false,
    exhibit: false,
    wall: 'mint',
    color: '#35B8AB',
    plan: [3, 1, 2, 1],
    description: 'Placeholder. Original plans, furniture, and fixtures that tell the story of the house and its design.',
    objects: [
      { draw: 'panel', x: 10, name: 'Floor Plan Study', story: 'Architect Name, 1958. Ink on vellum. Placeholder. Add a short label text describing the work, its context, and why it matters.' },
      { draw: 'chair', x: 110, name: 'Lounge Chair', story: 'Designer Name, 1960. Narra and rattan. Placeholder. Add a short label text describing the work, its context, and why it matters.' },
      { draw: 'window', x: 170, name: 'Window Screen', story: 'Unknown, c. 1960. Capiz shell. Placeholder. Add a short label text describing the work, its context, and why it matters.' },
    ],
  },
  {
    id: 'g3',
    floor: 'ground',
    number: 'Gallery III',
    title: 'Archive Room',
    theme: 'Documents',
    home: false,
    exhibit: false,
    wall: 'blush',
    color: '#F5C32C',
    plan: [3, 2, 2, 2],
    description: 'Placeholder. Letters, photographs, and exhibition catalogues from the period.',
    objects: [
      { draw: 'cabinet', x: 20, name: 'Exhibition Catalogue', story: 'Publisher Name, 1955. Printed paper. Placeholder. Add a short label text describing the work, its context, and why it matters.' },
      { draw: 'panel', x: 130, name: 'Studio Photograph', story: 'Photographer Name, 1957. Gelatin silver print. Placeholder. Add a short label text describing the work, its context, and why it matters.' },
    ],
  },
  {
    id: 'g4',
    floor: 'second',
    number: 'Gallery IV',
    title: 'Early Moderns',
    theme: 'Painting, 1930s-1950s',
    home: false,
    exhibit: false,
    wall: 'cream',
    color: '#F26B83',
    plan: [1, 1, 2, 1],
    description: 'Placeholder. Works by the first generation of Filipino modernists who broke from academic tradition.',
    objects: [
      { draw: 'panel', x: 10, name: 'Composition No. 1', story: 'Artist Name, 1938. Oil on canvas. Placeholder. Add a short label text describing the work, its context, and why it matters.' },
      { draw: 'panel', x: 100, name: 'Market Scene', story: 'Artist Name, 1948. Oil on board. Placeholder. Add a short label text describing the work, its context, and why it matters.' },
      { draw: 'panel', x: 190, name: 'Portrait Study', story: 'Artist Name, 1951. Charcoal on paper. Placeholder. Add a short label text describing the work, its context, and why it matters.' },
    ],
  },
  {
    id: 'g5',
    floor: 'second',
    number: 'Gallery V',
    title: 'Abstraction',
    theme: 'Painting, 1950s-1970s',
    home: false,
    exhibit: false,
    wall: 'mint',
    color: '#35B8AB',
    plan: [1, 2, 2, 2],
    description: 'Placeholder. Non-figurative works exploring form, color, and material.',
    objects: [
      { draw: 'panel', x: 40, name: 'Red Field', story: 'Artist Name, 1959. Acrylic on canvas. Placeholder. Add a short label text describing the work, its context, and why it matters.' },
      { draw: 'panel', x: 160, name: 'Interior Rhythm', story: 'Artist Name, 1964. Oil on canvas. Placeholder. Add a short label text describing the work, its context, and why it matters.' },
    ],
  },
  {
    id: 'g6',
    floor: 'second',
    number: 'Gallery VI',
    title: 'Sculpture Court',
    theme: 'Sculpture',
    home: false,
    exhibit: false,
    wall: 'blush',
    color: '#F5C32C',
    plan: [3, 1, 2, 3],
    description: 'Placeholder. Three-dimensional works in wood, metal, and stone.',
    objects: [
      { draw: 'mannequin', x: 60, name: 'Standing Figure', story: 'Sculptor Name, 1961. Molave wood. Placeholder. Add a short label text describing the work, its context, and why it matters.' },
      { draw: 'lamp', x: 176, dy: -2, name: 'Spiral', story: 'Sculptor Name, 1968. Welded steel. Placeholder. Add a short label text describing the work, its context, and why it matters.' },
    ],
  },
  {
    id: 'g7',
    floor: 'third',
    number: 'Gallery VII',
    title: 'Modern Living',
    theme: 'Furniture & Interiors',
    home: false,
    exhibit: false,
    wall: 'cream',
    color: '#F26B83',
    plan: [1, 1, 3, 2],
    description: 'Placeholder. A reconstructed mid-century interior with furniture and household objects.',
    objects: [
      { draw: 'panel', panel: 'images/panel-kitchen.jpg', x: 150, name: 'The Kitchen as a Technopolitical Space', story: 'Museum panel. Tap to read it in full.' },
      { draw: 'cabinet', x: 20, name: 'Sideboard', story: 'Designer Name, 1963. Narra and brass. Placeholder. Add a short label text describing the work, its context, and why it matters.' },
      { draw: 'lamp', x: 130, name: 'Pendant Lamp', story: 'Designer Name, 1966. Spun aluminum. Placeholder. Add a short label text describing the work, its context, and why it matters.' },
      { draw: 'sofa', x: 165 },
    ],
  },
  {
    id: 'g8',
    floor: 'third',
    number: 'Gallery VIII',
    title: 'Temporary Exhibitions',
    theme: 'Rotating',
    home: false,
    exhibit: false,
    wall: 'mint',
    color: '#35B8AB',
    plan: [4, 1, 1, 3],
    description: 'Placeholder. A flexible space for rotating and special exhibitions.',
    objects: [
      { draw: 'panel', x: 60, name: 'Featured Work', story: 'Artist Name, Year. Medium. Placeholder. Add a short label text describing the work, its context, and why it matters.' },
      { draw: 'plant', x: 200 },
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
    plan: [2, 1, 2, 2],
    description: 'Placeholder. Add what visitors should know about this object.',
    objects: [
      { draw: 'window', x: 100 },
      { draw: 'sofa', x: 5, name: 'Black leather sofa', story: TODO },
      { draw: 'chair', x: 108, name: 'Black leather lounge chairs', story: TODO },
      { draw: 'table', x: 160, name: 'Glass-top coffee table', story: TODO },
      { draw: 'tv', x: 240, name: 'Vintage television', story: TODO },
      { draw: 'panel', x: 318, name: 'Abstract folding screen', story: TODO },
      { draw: 'lamp', x: 146, name: 'Arc floor lamp', story: TODO },
    ],
  },
  {
    id: 'kitchen',
    floor: 'house',
    title: 'Kitchen',
    home: true,
    exhibit: true,
    wall: 'cream',
    color: '#F5C32C',
    plan: [4, 2, 1, 1],
    description: 'Placeholder. Describe the kitchen and its postwar appliances.',
    objects: [
      { draw: 'window', x: 250 },
      { draw: 'counter', x: 20, name: 'Kitchen counter', story: TODO },
      { draw: 'fridge', x: 300, name: 'Refrigerator', story: TODO },
    ],
  },
  {
    id: 'entertainment',
    floor: 'house',
    title: 'Entertainment Room',
    home: true,
    exhibit: true,
    wall: 'mint',
    color: '#F26B83',
    plan: [1, 2, 1, 2],
    description: 'Placeholder. Describe the entertainment room.',
    objects: [
      { draw: 'tv', x: 40, name: 'Vintage television', story: TODO },
      { draw: 'sofa', x: 150, name: 'Red leather armchair', story: TODO },
      { draw: 'cabinet', x: 300, name: 'Stereo console', story: TODO },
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
    plan: [2, 3, 1, 1],
    description: 'Placeholder. Describe the bedroom.',
    objects: [
      { draw: 'window', x: 30 },
      { draw: 'bed', x: 90, name: 'Bed', story: TODO },
      { draw: 'mannequin', x: 232, name: 'Dress on mannequin', story: TODO },
      { draw: 'sewing', x: 300, name: 'Sewing machine', story: TODO },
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
    plan: [4, 3, 1, 1],
    description: 'Placeholder. Describe the garage.',
    objects: [
      { draw: 'car', x: 60, name: 'Red Ford car', story: TODO },
      { draw: 'cabinet', x: 290, name: 'Wooden shelf', story: TODO },
    ],
  },
];

/* ============================================================
   DOORS: [roomA, wallA, roomB, wallB] = a door on roomA's wallA leads to roomB,
   arriving through roomB's wallB. Walls: front, right, back, left. They work both ways.
   A new room that is not listed here gets a door from the room above it, on a free wall.
   ============================================================ */
const CONNECTIONS = [
  ['g1', 'front', 'g2', 'back'],
  ['g2', 'right', 'g3', 'left'],
  ['g3', 'front', 'g4', 'back', { label: 'Stairs up to Second Floor', backLabel: 'Stairs down to Ground Floor' }],
  ['g4', 'right', 'g5', 'left'],
  ['g5', 'front', 'g6', 'back'],
  ['g6', 'right', 'g7', 'left', { label: 'Stairs up to Third Floor', backLabel: 'Stairs down to Second Floor' }],
  ['g7', 'front', 'g8', 'back'],
  ['g8', 'front', 'living', 'back', { label: 'Out to the house', backLabel: 'Back to the galleries' }],
  ['living', 'right', 'kitchen', 'left'],
  ['kitchen', 'right', 'entertainment', 'left'],
  ['entertainment', 'right', 'bedroom', 'left'],
  ['bedroom', 'right', 'garage', 'left'],
];
const EXITS = { garage: [{ wall: 'right', label: 'Exit the museum' }] };  // doors out of the tour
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
