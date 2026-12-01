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
      { draw: 'panel', x: 7, dy: -24 },
      { draw: 'window', x: 128, dy: -1 },
      { draw: 'table', x: 92, dy: -1 },
      { draw: 'tv', x: 170, dy: -1, name: 'Remake TV', story: 'An inspired remake of the television before with videos playing from the 1950s.' },
      { draw: 'panel', x: 314, dy: -20 },
      { img: 'images/deco/living-room-881kb-mx2lchmw.jpg', wall: 'back', x: 93, y: 31, w: 200, h: 102.7, name: 'Broadcasting Modernity: Television and Consumer Culture', story: 'The television transformed the Filipino living room into a space for family entertainment. Families gathered around the television sets and became part of their everyday lives.' },
      { draw: 'window', x: 128, dy: -61 },
      { draw: 'window', x: 199, dy: -61 },
      { draw: 'window', x: 199, dy: -1 },
      { draw: 'table', x: 247, dy: -1 },
      { draw: 'plant', x: 34 },
      { draw: 'plant', x: 347, dy: -1 },
      { draw: 'chair', wall: 'right', x: 83, dy: -1 },
      { draw: 'chair', wall: 'right', x: 295, dy: -1 },
      { draw: 'plant', wall: 'right', x: 20 },
      { draw: 'lamp', wall: 'right', x: 357, dy: -1 },
      { draw: 'sofa', wall: 'back', x: 145, dy: -1, name: 'Starburst Furniture', story: 'The rise of the space age in the 1950s, starburst design in furniture.' },
      { draw: 'window', wall: 'left', x: 44, dy: 52 },
      { draw: 'window', wall: 'left', x: 44, dy: -9 },
      { draw: 'window', wall: 'left', x: 288, dy: -8 },
      { draw: 'window', wall: 'left', x: 288, dy: 53 },
      { img: 'images/deco/optional-entrance1-2mb-mx2v5553.png', wall: 'left', x: 173, y: -19, w: 60, h: 40 },
    ],
  },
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
      { draw: 'lamp', wall: 'right', x: 114, dy: -1 },
      { draw: 'window', x: 90, dy: 29 },
      { draw: 'plant', x: 20 },
      { draw: 'table', x: 90, dy: 1, name: 'Entry table', story: TODO },
      { draw: 'lamp', x: 188, dy: -3, name: 'Lamp', story: TODO },
      { draw: 'door', wall: 'back', x: 175, name: 'Yellow front door', story: TODO },
      { img: 'images/deco/entrance-13-9mb-mx2l8hve.jpg', x: 215, y: -25, w: 115, h: 214.2, name: 'About the Museum', story: TODO },
      { draw: 'lamp', wall: 'right', x: 271, dy: -1 },
      { img: 'images/deco/optional-entrance1-2mb-mx2v5553.png', x: 11, y: -17, w: 76, h: 50.7 },
      { draw: 'window', x: 90, dy: -32 },
      { draw: 'nightstand', wall: 'right', x: 106 },
      { draw: 'nightstand', wall: 'right', x: 264, dy: -1 },
      { draw: 'chair', wall: 'back', x: 20 },
      { draw: 'table', wall: 'back', x: 68 },
      { draw: 'window', wall: 'back', x: 285, dy: 39 },
      { draw: 'shelf', wall: 'left', x: 35 },
      { draw: 'lamp', wall: 'left', x: 122 },
      { draw: 'cabinet', wall: 'left', x: 284 },
      { draw: 'plant', wall: 'left', x: 302, dy: -60 },
    ],
  },
  {
    id: 'entertainment',
    floor: 'house',
    title: 'Entertainment Room',
    home: true,
    exhibit: true,
    wall: 'blush',
    color: '#F5C32C',
    plan: [4, 1, 1, 1],
    description: 'The entertainment room reflects the post-war optimism of the 1950s, when Filipinos embraced new forms of leisure and entertainment through radio, rock-and-roll, cinema, and the newly introduced television. Its atmosphere captures a period of renewed prosperity and modern living, when the home became a space for relaxation, social gatherings, and cultural expression.',
    objects: [
      { draw: 'tv', x: 3, dy: 1 },
      { draw: 'cdplayer', x: 78 },
      { draw: 'sofa', x: 148, dy: 1 },
      { draw: 'lamp', x: 294 },
      { draw: 'cabinet', x: 324 },
      { img: 'images/deco/entertainment-room-1-94mb-mx2ld41d.jpg', x: 27, y: -4, w: 220, h: 87.7, name: 'Coca cola', story: 'The rise of Coca Cola and futuristic structures.' },
      { img: 'images/deco/copy-of-16-glamour-groove-and-the-flicker-of-desire-2690x2800mm-mx2l6wbx.jpg', wall: 'back', x: 33, y: 36, w: 144, h: 149.8, name: 'Glamour, Groove, and the Flicker of Desire:Midcentury Pop Culture', story: 'Pop culture and the trends of the times.' },
      { img: 'images/deco/img-4481-mx35nf7v.jpg', wall: 'back', x: 213, y: 53, w: 153, h: 114.8, name: 'Vinyl and Poster', story: 'One of the most popular forms of entertainment that allows people to listen to the music trends at the time such as classical music, jazz, and traditional Filipino songs.Original posters preserved to showcase the style during the 90\'s.' },
      { draw: 'lamp', wall: 'back', x: 7 },
      { draw: 'plant', wall: 'back', x: 351, dy: -1 },
      { img: 'images/deco/img-4477-mx35nf3k.jpg', x: 274, y: -1, w: 110, h: 82.5, name: 'TV and Vinyl', story: 'One of the most popular forms of entertainment that allows people to listen to the music trends at the time such as classical music, jazz, and traditional Filipino songs.' },
      { draw: 'window', wall: 'right', x: 40 },
      { draw: 'window', wall: 'right', x: 40, dy: 60 },
      { draw: 'window', wall: 'right', x: 289 },
      { draw: 'window', wall: 'right', x: 289, dy: 60 },
      { img: 'images/deco/optional-entrance1-2mb-mx2v5553.png', wall: 'right', x: 174, y: -17, w: 60, h: 40 },
      { draw: 'plant', wall: 'left', x: 316, dy: -26 },
      { draw: 'sofa', wall: 'left', x: 20 },
      { draw: 'lamp', wall: 'left', x: 365 },
      { draw: 'nightstand', wall: 'left', x: 310, dy: -1 },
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
      { draw: 'window', x: 310, dy: 1 },
      { draw: 'window', x: 239, dy: 1 },
      { draw: 'counter', x: 80, dy: -1 },
      { draw: 'stove', x: 271 },
      { draw: 'fridge', x: 321 },
      { draw: 'panel', panel: 'images/panel-kitchen.jpg', wall: 'back', x: 87, dy: -2, name: 'The Kitchen as a Technopolitical Space', story: 'A visual reference of the kitchen. The poster “Woman and the Home” shows the stereotype that women belonged at home doing house chores.' },
      { draw: 'chair', wall: 'back', x: 106, dy: -1 },
      { draw: 'table', wall: 'back', x: 155, dy: -1 },
      { draw: 'chair', wall: 'back', x: 238, dy: -1 },
      { img: 'images/deco/img-4474-mx35bpoa.jpg', x: 19, y: -19, w: 193, h: 144.8, name: 'Pantry shelf', story: 'With replicas of packaging and products.' },
      { img: 'images/deco/img-4476-mx363eh7.png', wall: 'back', x: 211, y: 5, w: 111, h: 148, name: '1950s Inspired Coca-Cola Poster', story: 'Preserved Coca-Cola poster' },
      { draw: 'sink', x: 221 },
      { draw: 'window', x: 310, dy: -59 },
      { draw: 'window', x: 239, dy: -59 },
      { draw: 'plant', wall: 'right', x: 97 },
      { draw: 'plant', wall: 'right', x: 281 },
      { draw: 'panel', wall: 'right', x: 293, dy: -45 },
      { draw: 'lamp', wall: 'left', x: 20 },
      { draw: 'lamp', wall: 'left', x: 20 },
      { draw: 'lamp', wall: 'left', x: 20 },
      { draw: 'lamp', wall: 'left', x: 360 },
      { draw: 'cabinet', x: 20 },
      { draw: 'cookbook', x: 83, dy: -1, name: 'Cookbook', story: 'A flippable cookbook that contains recipes from the time.' },
      { img: 'images/deco/recipe-mx458nge.png', wall: 'right', x: 21, y: 85, w: 83, h: 55.1 },
      { img: 'images/deco/kitchen-recipe-mx458jg2.jpg', wall: 'right', x: 21, y: 18, w: 87, h: 58, name: 'Kitchen recipe', story: 'Index cards with a list of instructions and steps needed to cook traditional Filipino meals.' },
      { draw: 'shrine', wall: 'left', x: 47, dy: -1, name: 'Quezon Memorial Shrine', story: 'he Quezon Memorial Shrine is dedicated to former Philippine President Manuel L. Quezon. Located within the Quezon Memorial Circle, the monument consists of three 66-meter vertical pylons symbolizing the age of Quezon when he died.' },
    ],
  },
  {
    id: 'teenager-s-room',
    floor: 'house',
    title: 'Teenager\'s Room',
    home: true,
    exhibit: true,
    wall: 'blush',
    color: '#F26B83',
    description: 'With the emergence of rock-and-roll, cinema, television, and modern architecture, Filipino style and form of expression has changed. This reflects the continuous fascination of Filipinos with forming new forms of self-expression.',
    objects: [
      { draw: 'bed', x: 224, dy: 105 },
      { draw: 'bed', wall: 'back', x: 4, dy: 1 },
      { draw: 'shelf', wall: 'back', x: 141, dy: -4 },
      { img: 'images/deco/copy-of-30-from-greasers-to-jeprox-3795-x-2830mm-mx2lija0.jpg', wall: 'back', x: 221, y: 34, w: 170, h: 127.2, name: 'From Greasers to Jeprox: Youth Culture in Quezon City', story: 'A story on the emergence of youth culture in 1950s Quezon City.' },
      { draw: 'window', x: 41, dy: 58 },
      { draw: 'window', x: 41, dy: -3 },
      { draw: 'window', x: 291, dy: -3 },
      { draw: 'window', x: 291, dy: 58 },
      { draw: 'plant', x: 20 },
      { draw: 'plant', x: 20 },
      { draw: 'plant', x: 352 },
      { draw: 'table', wall: 'right', x: 20 },
      { draw: 'table', wall: 'right', x: 20 },
      { draw: 'table', wall: 'right', x: 302, dy: -1 },
      { draw: 'lamp', wall: 'right', x: 111 },
      { draw: 'lamp', wall: 'right', x: 267, dy: -1 },
      { draw: 'mannequin', wall: 'left', x: 20 },
      { draw: 'lamp', x: 126, dy: -1 },
      { draw: 'nightstand', wall: 'left', x: 71 },
      { img: 'images/deco/teen-s-room-3-mx3kz4ln.jpg', wall: 'left', x: 127, y: -1, w: 247, h: 164.7, name: 'Teenager\'s Furniture', story: 'A representation of what was stylish and trendy during this era.' },
      { draw: 'tub', x: 58 },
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
      { draw: 'window', x: 48, dy: -10 },
      { draw: 'bed', x: 10, dy: -2 },
      { draw: 'nightstand', x: 148, dy: -2 },
      { draw: 'lamp', x: 189 },
      { draw: 'mannequin', x: 224, dy: -2, name: 'Vanity & Clothing', story: 'A collection of beauty products reflecting postwar cosmetics and personal care items used by women, including toners, powder, perfume, handheld mirrors, and hairbrushes.' },
      { draw: 'sewing', x: 275, dy: -1, name: 'Sewing machine', story: 'Original Sewing Machine from the time and was restored to a condition where it can be displayed.' },
      { img: 'images/deco/copy-of-32-postwar-suburban-divas-2610x2830-1-mx2rtl4j.jpg', x: 263, y: -12, w: 122, h: 132.2, name: 'Postwar Suburban Divas and the Female Mystique', story: 'Delves into the history and norms women in the post-war era faced and conformed to.' },
      { draw: 'window', wall: 'back', x: 163, dy: -2 },
      { draw: 'window', wall: 'back', x: 290, dy: -1 },
      { draw: 'window', wall: 'back', x: 34, dy: -2 },
      { draw: 'window', wall: 'right', x: 41, dy: 52 },
      { draw: 'window', wall: 'right', x: 41, dy: -9 },
      { draw: 'window', wall: 'right', x: 291, dy: -10 },
      { draw: 'plant', wall: 'back', x: 54, dy: -24 },
      { draw: 'window', wall: 'right', x: 291, dy: 51 },
      { img: 'images/deco/optional-entrance1-2mb-mx2v5553.png', wall: 'right', x: 174, y: -16, w: 60, h: 40 },
      { draw: 'nightstand', wall: 'back', x: 48 },
      { draw: 'plant', wall: 'back', x: 343 },
      { draw: 'lamp', wall: 'back', x: 18 },
      { draw: 'chair', wall: 'left', x: 20 },
      { draw: 'table', wall: 'left', x: 70 },
      { draw: 'sewing', wall: 'left', x: 288 },
      { draw: 'lamp', wall: 'left', x: 358, dy: -1 },
      { draw: 'vanity', wall: 'back', x: 227, dy: 1 },
      { draw: 'bill', wall: 'left', x: 41, dy: -55, name: '10 Cent Bill', story: 'The currency circulated in the country post-war and was used in everyday transactions.' },
    ],
  },
  {
    id: 'boomer-s-room',
    floor: 'house',
    title: 'Infant\'s Room',
    home: true,
    exhibit: true,
    wall: 'sunny',
    color: '#35B8AB',
    description: 'The bedroom reflects the postwar baby boom of the 1950s, when children became symbols of national renewal, progress, and a brighter future. With childhood at the center of emerging design and consumer culture, homes increasingly incorporated child-friendly spaces, colorful furnishings, and toys that encouraged play, creativity, and development.',
    objects: [
      { draw: 'bed', x: 20 },
      { img: 'images/deco/copy-of-29-the-boomer-child-3795-x-2830mm-copy-mx2lhbfk.jpg', x: 173, y: 15, w: 196, h: 146.6, name: 'The Boomer Child', story: 'The Boomer Child explores how the postwar baby boom transformed childhood into a symbol of hope, progress, and national renewal.' },
      { draw: 'panel', wall: 'right', x: 20, dy: -1 },
      { draw: 'window', wall: 'right', x: 25, dy: -63 },
      { draw: 'lamp', wall: 'right', x: 328, dy: -44 },
      { draw: 'shelf', wall: 'right', x: 288, dy: -1 },
      { draw: 'plant', wall: 'right', x: 248, dy: -1 },
      { draw: 'window', wall: 'back', x: 195 },
      { draw: 'window', wall: 'back', x: 124 },
      { draw: 'window', wall: 'back', x: 124, dy: 61 },
      { draw: 'window', wall: 'back', x: 195, dy: 61 },
      { draw: 'lamp', wall: 'back', x: 20 },
      { draw: 'lamp', wall: 'back', x: 356, dy: -1 },
      { draw: 'plant', wall: 'left', x: 84, dy: -28 },
      { draw: 'plant', wall: 'left', x: 295, dy: -28 },
      { draw: 'table', wall: 'left', x: 61 },
      { draw: 'table', wall: 'left', x: 271, dy: -1 },
      { img: 'images/deco/boomer-s-room-2-mx3lul6r.jpg', wall: 'right', x: 114, y: 19, w: 159, h: 106, name: 'Toys & Furniture', story: 'A replica of what filled the homes of families in terms of childcare in the post-war era.' },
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
    description: 'A step into modernism architecture and the rise of new car models.',
    objects: [
      { draw: 'shelf', x: 290 },
      { draw: 'window', wall: 'right', x: 46, dy: 2 },
      { draw: 'window', wall: 'right', x: 291, dy: 3 },
      { img: 'images/deco/optional-entrance1-2mb-mx2v5553.png', wall: 'right', x: 173, y: -15, w: 60, h: 40 },
      { draw: 'shelf', wall: 'back', x: 28 },
      { draw: 'lamp', wall: 'back', x: 114 },
      { draw: 'table', wall: 'back', x: 288 },
      { draw: 'chair', wall: 'left', x: 31, dy: -1 },
      { draw: 'table', wall: 'left', x: 74 },
      { draw: 'cabinet', wall: 'left', x: 290 },
      { draw: 'lamp', wall: 'left', x: 361, dy: -1 },
      { draw: 'marston-mat', x: 21, dy: -2 },
      { draw: 'marston-mat', x: 21, dy: -146 },
      { draw: 'marston-mat', x: 157, dy: -1 },
      { draw: 'marston-mat', x: 157, dy: -145, name: 'Marston Mat Wall', story: 'Originally used during World War II to rapidly construct runways for American combat aviation, Marston Matting was later repurposed by Filipinos as wall materials when rebuilding homes after the war.' },
      { draw: 'car', x: 60, name: 'Red Ford car', story: 'Preserved Car Model.' },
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
