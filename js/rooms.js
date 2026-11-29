/* ============================================================
   ROOMS: the ONE list behind the Exhibit page, the Home cards
   and the 3D tour.   ✏️ THIS IS THE FILE TO EDIT FOR ROOMS.

   ── ADD A ROOM ─────────────────────────────────────────────
   1. Copy a whole block, from its "{" to its "},".
   2. Paste it between two other blocks. The tour walks the rooms
      in the order they are listed here.
   3. Change the id, title, description and objects.
   4. Save. The room now appears everywhere by itself.

   ── DELETE A ROOM ──────────────────────────────────────────
   Delete the whole block, from "{" to "},". Nothing else to touch.

   ── MOVE A ROOM ────────────────────────────────────────────
   Cut its block and paste it somewhere else in the list.

   ── PHOTOS ─────────────────────────────────────────────────
   Put photos in the images folder, named after the room's id:
   living-1.jpg, living-2.jpg ... (lowercase .jpg, start at 1,
   no gaps, up to 6). The first one is the big photo. Rooms with
   no photo show their drawing instead.

   ── FLOOR PLAN (the coloured blocks on the Exhibit page) ───
   plan: [column, row, columns wide, rows tall]
   The plan is a grid of 4 columns × 3 rows. Example: plan: [2, 1, 2, 1]
   = starts in column 2, row 1, and is 2 columns wide and 1 row tall.
   Rooms must not overlap. Leave the plan line out and the room is
   simply not drawn on the plan (it still shows everywhere else).
   Optional: color: '#F26B83' picks the block's colour (otherwise
   pink, teal and yellow take turns).

   ── BLANK ROOM TO COPY ─────────────────────────────────────
   {
     id: 'pantry',                   // lowercase letters, numbers or -, different for every room
     title: 'Pantry',                // the name visitors see
     exhibit: true,                  // true = on the Exhibit page too; false = tour only
     wall: 'cream',                  // cream, mint, blush or sunny (colours are below)
     plan: [1, 1, 1, 1],             // its block on the floor plan (see FLOOR PLAN above)
     description: 'Write one or two sentences about the room.',
     objects: [
       { draw: 'window', x: 40 },                                                 // no name = decoration only
       { draw: 'cabinet', x: 150, name: 'Wooden shelf', story: 'Its story.' },    // a name makes it tappable
     ],
   },
   ============================================================ */

// Wall colours you can use in "wall:" (add your own, or type a hex code like '#FFF4E4')
const WALLS = { cream: '#FFF4E4', mint: '#D5F0EC', blush: '#FFDDE3', sunny: '#FFF0B8' };

// Colours the floor-plan blocks take turns using (the logo's pink, teal and yellow)
const PLAN_COLORS = ['#F26B83', '#35B8AB', '#F5C32C'];

// Shown when an object has no story written yet.
const TODO = 'Placeholder. Add what visitors should know about this object.';

/* Drawings you can use for "draw:" (they live in furniture.js):
     window door plant lamp sofa chair table cabinet fridge counter
     tv bed mannequin sewing panel car sink toilet tub
   x is the left edge of the object, from 0 (far left) to about 350 (far right).
   Objects are drawn in list order, so put wall pieces (windows) first. */

const ROOMS = [
  {
    id: 'porch',
    title: 'Porch',
    exhibit: false,
    wall: 'cream',
    plan: [1, 1, 1, 1],
    description: 'The front of the house, where the tour begins.',
    objects: [
      { draw: 'window', x: 40 },
      { draw: 'door', x: 150, name: 'Yellow front door', story: TODO },
      { draw: 'plant', x: 300 },
    ],
  },
  {
    id: 'living',
    title: 'Living Room',
    exhibit: true,
    wall: 'mint',
    plan: [2, 1, 2, 2],
    description: 'Placeholder. Describe the living room.',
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
    id: 'dining',
    title: 'Dining Area',
    exhibit: false,
    wall: 'blush',
    plan: [4, 1, 1, 1],
    description: 'Placeholder. Describe the dining area.',
    objects: [
      { draw: 'window', x: 40 },
      { draw: 'chair', x: 85, name: 'Dining chair', story: TODO },
      { draw: 'table', x: 120, name: 'Dining table', story: TODO },
      { draw: 'chair', x: 195, name: 'Dining chair', story: TODO },
    ],
  },
  {
    id: 'kitchen',
    title: 'Kitchen',
    exhibit: true,
    wall: 'cream',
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
    title: 'Entertainment Room',
    exhibit: true,
    wall: 'mint',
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
    title: 'Bedroom',
    exhibit: true,
    wall: 'cream',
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
    id: 'bathroom',
    title: 'Bathroom',
    exhibit: false,
    wall: 'blush',
    plan: [3, 3, 1, 1],
    description: 'Placeholder. Describe the bathroom.',
    objects: [
      { draw: 'tub', x: 40, name: 'Bathtub', story: TODO },
      { draw: 'sink', x: 220, name: 'Sink', story: TODO },
      { draw: 'toilet', x: 320, name: 'Toilet', story: TODO },
    ],
  },
  {
    id: 'garage',
    title: 'Garage',
    exhibit: true,
    wall: 'blush',
    plan: [4, 3, 1, 1],
    description: 'Placeholder. Describe the garage.',
    objects: [
      { draw: 'car', x: 60, name: 'Red Ford car', story: TODO },
      { draw: 'cabinet', x: 290, name: 'Wooden shelf', story: TODO },
    ],
  },
];
 {
     id: 'teenager',
     title: 'boomers bedroom',
     exhibit: true,                  
     wall: 'cream',              
     plan: [1, 1, 1, 1],          
     description: 'room of boomers during the 1980s',
     objects: [
       { draw: 'window', x: 40 },                                                
       { draw: 'cabinet', x: 150, name: 'Wooden shelf', story: 'Its story.' },
     ],
   },
/* ============================================================
   ⛔ STOP: nothing to edit below this line.
   This part gets the list above ready for the pages and the tour.
   ============================================================ */
const room$ = (id) => ROOMS.find((r) => r.id === id);
ROOMS.forEach((r, i) => {
  r.color = r.color || PLAN_COLORS[i % PLAN_COLORS.length];   // floor-plan block colour
  r.wall = WALLS[r.wall] || r.wall;                 // colour name -> hex code
  r.exhibit = r.exhibit !== false;                  // shown on the Exhibit page unless set to false
  r.items = r.objects.map((o) => [o.draw, o.x, o.name, o.name ? o.story || TODO : undefined]);
});

// Doors in the 3D tour: the right wall leads to the next room in the list, the left wall to the previous one.
// The first room's left door and the last room's right door leave the tour.
function getDoors(id) {
  const i = ROOMS.findIndex((r) => r.id === id), last = ROOMS.length - 1;
  return [
    i < last ? { wall: 'right', to: ROOMS[i + 1].id, label: ROOMS[i + 1].title } : { wall: 'right', exit: true, label: 'Finish tour' },
    i > 0 ? { wall: 'left', to: ROOMS[i - 1].id, label: ROOMS[i - 1].title } : { wall: 'left', exit: true, label: 'Leave tour' },
  ];
}
