/* ============================================================
   CONTENT: every word and room on the site lives in this file.
   ✏️ Change only the text inside quotes. Keep the commas and brackets.
   Use a curly apostrophe ’ inside text.

   WHAT IS WHERE (search for the number-and-title banners):
     1. SITE TEXT        name, tagline, hours, contact, About page
     2. EXHIBIT ROOMS    the cards on Home and the sections on the Exhibit
                         page. One list, so a room added here shows in both.
     3. GALLERIES        the 3D tour and the coloured floor plan
     4. DOORS            which galleries connect in the 3D tour
   ============================================================ */

/* ============================================================
   1. SITE TEXT
   ============================================================ */
const SITE = {
  name: 'Bahay Modernismo',
  tagline: 'Step into the past with Bahay Modernismo, where every room has a story to tell about post-war Filipino life, from changing home deisngs to the culture that shaped a nation.',
  intro: 'A heritage house museum inside Quezon Memorial Circle that recreates a 1950s mid-century Filipino home, inspired by the Aquino family residence at 25 Times Street.',
  address: 'Quezon Memorial Circle, Elliptical Road, Barangay Central, Quezon City, Philippines',
  email: 'qmc@quezoncity.gov.ph',
  phone: '8731-8391',
  hours: 'Tuesday – Sunday, 9:00 AM – 4:00 PM',
  admission: 'Free',
  map: 'https://www.google.com/maps?q=14.6493,121.05065&z=17&output=embed',
  social: [                       // add the real links; empty ones are hidden
    { label: 'Facebook', href: '' },
    { label: 'Instagram', href: '' },
  ],
  about: [
    { h: 'The house', t: 'Bahay Modernismo is a split-level bungalow rebuilt from the demolished Aquino family residence at 25 Times Street, reusing some of its original materials. It opened on May 30, 2025, and was designed and curated by architect Gerard Lico of ARC LICO.' },
    { h: 'Postwar Quezon City', t: 'After the war, Quezon City became a blank slate for new ideas in Filipino architecture and home life, earning its reputation as the birthplace of Philippine modernism.' },
    { h: 'What you’ll see', t: 'Furniture and household objects from the 1950s to the 1970s, arranged room by room, showing how a Filipino family lived and what a house can reveal about culture, class and politics.' },
  ],
};

SITE.guidelines = [
  'Walk-in visitors are welcome; reservations are recommended for groups of 10 or more.',
  'Photography without flash is allowed unless a gallery is marked otherwise.',
  'Please keep a safe distance from artworks and do not touch the displays.',
  'Follow the numbered gallery sequence for the recommended walkthrough.',
];

/* ------------------------------------------------------------
   Shared bits used by sections 2 and 3 (nothing to edit here)
   ------------------------------------------------------------ */
// Shown when an object has no story written yet.
const TODO = 'Placeholder. Add what visitors should know about this object.';
/* A wall panel with a real image: [drawing, x, title, short text, image file].
   It hangs on the wall in the 3D tour; tapping it opens the full image to read and zoom.
   Example: poster(150, 'The Kitchen as a Technopolitical Space', 'images/panel-kitchen.jpg')
   Put the image in the images folder (JPG, about 1800 px wide, under 600 KB).
   Keep x under 270 on a front wall, and the image should be roughly square. */
const poster = (x, title, image, text = 'Museum panel. Tap to read it in full.') => ['panel', x, title, text, image];
const PH = 'Placeholder. Add a short label text describing the work, its context, and why it matters.';

/* One object in a room: [drawing, x position 0-270, title, label text]
   Drawings: window door plant lamp sofa chair table cabinet fridge counter
             tv bed mannequin sewing panel car sink toilet tub
   (keep x under 270 on the front wall: the doorway sits on its right side)
   Add artist, year and medium; the label text is built from them. */
const art = (drawing, x, title, artist, year, medium, text = PH) => [drawing, x, title, `${artist}, ${year}. ${medium}. ${text}`];

/* ============================================================
   2. EXHIBIT ROOMS: Home cards + Exhibit page (one list, add once)

   ADD A ROOM    Copy a whole block from "{ id:" to its closing "},",
                 paste it into the list, then change at least the id and title.
   DELETE A ROOM Delete its whole block, from "{" to "},".
   MOVE A ROOM   Cut and paste the block. The list order is the page order.

   The id: lowercase letters, numbers or - only, and different for every room.
   PHOTOS: put them in the images folder named after the id:
   <id>-1.jpg, <id>-2.jpg ... (lowercase .jpg, start at 1, no gaps, up to 6).
   Example: id 'patio' uses patio-1.jpg. No photo = the drawing shows.
   wall: the colour of the room's drawing, as a hex code like '#D5F0EC'.
   ============================================================ */
/* The rooms of the house itself.
   Photos are found by name, nothing to list here: images/<id>-1.jpg, <id>-2.jpg ... (see README.txt)
   Until <id>-1.jpg exists, the room shows its drawing.
   items -> [drawing, x position 0-400, name, story]. No name = decoration only.
   Drawings: window door plant lamp sofa chair table cabinet fridge counter
             tv bed mannequin sewing panel car sink toilet tub
   The object names and stories are placeholders. Fix them to match the real house. */
const HOUSE = [
  { id: 'living', title: 'Living Room', wall: '#D5F0EC',
    blurb: 'Placeholder. Add what visitors should know about this object.',
    items: [['window', 100],
      ['sofa', 5, 'Black leather sofa', 'Placeholder. Add what visitors should know about this object.'],
      ['chair', 108, 'Black leather lounge chairs', 'Placeholder. Add what visitors should know about this object.'],
      ['table', 160, 'Glass-top coffee table', 'Placeholder. Add what visitors should know about this object.'],
      ['tv', 240, 'Vintage television', 'Placeholder. Add what visitors should know about this object.'],
      ['panel', 318, 'Abstract folding screen', 'Placeholder. Add what visitors should know about this object.'],
      ['lamp', 146, 'Arc floor lamp', 'Placeholder. Add what visitors should know about this object.']] },
  { id: 'kitchen', title: 'Kitchen', wall: '#FFF4E4', blurb: 'Placeholder. Describe the kitchen and its postwar appliances.',
    items: [['window', 250], ['counter', 20, 'Kitchen counter', TODO], ['fridge', 300, 'Refrigerator', TODO]] },
  { id: 'entertainment', title: 'Entertainment Room', wall: '#D5F0EC', blurb: 'Placeholder. Describe the entertainment room.',
    items: [['tv', 40, 'Vintage television', TODO], ['sofa', 150, 'Red leather armchair', TODO], ['cabinet', 300, 'Stereo console', TODO]] },
  { id: 'bedroom', title: 'Bedroom', wall: '#FFF4E4', blurb: 'Placeholder. Describe the bedroom.',
    items: [['window', 30], ['bed', 90, 'Bed', TODO], ['mannequin', 232, 'Dress on mannequin', TODO], ['sewing', 300, 'Sewing machine', TODO]] },
  { id: 'garage', title: 'Garage', wall: '#FFDDE3', blurb: 'Placeholder. Describe the garage.',
    items: [['car', 60, 'Red Ford car', TODO], ['cabinet', 290, 'Wooden shelf', TODO]] },
];

/* ============================================================
   3. GALLERIES: the 3D tour and the coloured floor plan
   Each gallery is a block inside a floor. Copy or delete a block
   like in section 2. Its "grid" places it on the floor plan.
   After adding or deleting a gallery, check section 4 (doors).
   ============================================================ */
/* FLOORS come from the museum plan, ground up. Each gallery:
   grid -> [column, row, colSpan, rowSpan] on the 4 x 3 floor plan
   main -> also shown on the Home page
   wall -> wall colour in the tour, color -> its colour on the floor plan */
const FLOORS = [
  { id: 'ground', level: 'Ground Floor', name: 'Lobby & Orientation', galleries: [
    { id: 'g1', number: 'Gallery I', title: 'Orientation Hall', theme: 'Introduction', grid: [1, 1, 2, 3], color: '#F26B83', wall: '#FFF4E4', main: true,
      blurb: 'Placeholder. The starting point of the walkthrough, an overview of the museum, its building, and the story of Filipino modernism.',
      items: [art('panel', 20, 'Untitled (Welcome Piece)', 'Artist Name', '1950', 'Oil on canvas'), art('cabinet', 140, 'Building Model', 'Architect Name', '1962', 'Wood and paper')] },
    { id: 'g2', number: 'Gallery II', title: 'The House Itself', theme: 'Architecture', grid: [3, 1, 2, 1], color: '#35B8AB', wall: '#D5F0EC', main: true,
      blurb: 'Placeholder. Original plans, furniture, and fixtures that tell the story of the house and its design.',
      items: [art('panel', 10, 'Floor Plan Study', 'Architect Name', '1958', 'Ink on vellum'), art('chair', 110, 'Lounge Chair', 'Designer Name', '1960', 'Narra and rattan'), art('window', 170, 'Window Screen', 'Unknown', 'c. 1960', 'Capiz shell')] },
    { id: 'g3', number: 'Gallery III', title: 'Archive Room', theme: 'Documents', grid: [3, 2, 2, 2], color: '#F5C32C', wall: '#FFDDE3',
      blurb: 'Placeholder. Letters, photographs, and exhibition catalogues from the period.',
      items: [art('cabinet', 20, 'Exhibition Catalogue', 'Publisher Name', '1955', 'Printed paper'), art('panel', 130, 'Studio Photograph', 'Photographer Name', '1957', 'Gelatin silver print')] },
  ] },
  { id: 'second', level: 'Second Floor', name: 'The Modernists', galleries: [
    { id: 'g4', number: 'Gallery IV', title: 'Early Moderns', theme: 'Painting, 1930s-1950s', grid: [1, 1, 2, 1], color: '#F26B83', wall: '#FFF4E4', main: true,
      blurb: 'Placeholder. Works by the first generation of Filipino modernists who broke from academic tradition.',
      items: [art('panel', 10, 'Composition No. 1', 'Artist Name', '1938', 'Oil on canvas'), art('panel', 100, 'Market Scene', 'Artist Name', '1948', 'Oil on board'), art('panel', 190, 'Portrait Study', 'Artist Name', '1951', 'Charcoal on paper')] },
    { id: 'g5', number: 'Gallery V', title: 'Abstraction', theme: 'Painting, 1950s-1970s', grid: [1, 2, 2, 2], color: '#35B8AB', wall: '#D5F0EC',
      blurb: 'Placeholder. Non-figurative works exploring form, color, and material.',
      items: [art('panel', 40, 'Red Field', 'Artist Name', '1959', 'Acrylic on canvas'), art('panel', 160, 'Interior Rhythm', 'Artist Name', '1964', 'Oil on canvas')] },
    { id: 'g6', number: 'Gallery VI', title: 'Sculpture Court', theme: 'Sculpture', grid: [3, 1, 2, 3], color: '#F5C32C', wall: '#FFDDE3',
      blurb: 'Placeholder. Three-dimensional works in wood, metal, and stone.',
      items: [art('mannequin', 60, 'Standing Figure', 'Sculptor Name', '1961', 'Molave wood'), art('lamp', 180, 'Spiral', 'Sculptor Name', '1968', 'Welded steel')] },
  ] },
  { id: 'third', level: 'Third Floor', name: 'Design & Living', galleries: [
    { id: 'g7', number: 'Gallery VII', title: 'Modern Living', theme: 'Furniture & Interiors', grid: [1, 1, 3, 2], color: '#F26B83', wall: '#FFF4E4', main: true,
      blurb: 'Placeholder. A reconstructed mid-century interior with furniture and household objects.',
      items: [poster(150, 'The Kitchen as a Technopolitical Space', 'images/panel-kitchen.jpg'), art('cabinet', 20, 'Sideboard', 'Designer Name', '1963', 'Narra and brass'), art('lamp', 130, 'Pendant Lamp', 'Designer Name', '1966', 'Spun aluminum'), ['sofa', 165]] },
    { id: 'g8', number: 'Gallery VIII', title: 'Temporary Exhibitions', theme: 'Rotating', grid: [4, 1, 1, 3], color: '#35B8AB', wall: '#D5F0EC',
      blurb: 'Placeholder. A flexible space for rotating and special exhibitions.',
      items: [art('panel', 60, 'Featured Work', 'Artist Name', 'Year', 'Medium'), ['plant', 200]] },
  ] },
];

// Every gallery in tour order, with its floor attached.
const ROOMS = FLOORS.flatMap((f) => f.galleries.map((g) => ({ ...g, floorLevel: f.level })));


/* ============================================================
   4. DOORS between galleries in the 3D tour (see the lines below)
   ============================================================ */
/* Doorways: [roomA, wallA, roomB, wallB] = a door on roomA's wallA leads to roomB, arriving through roomB's wallB.
   Walls are front, right, back, left. They work both ways. label/backLabel replace the room name on the door. */
const CONNECTIONS = [
  ['g1', 'front', 'g2', 'back'],
  ['g2', 'right', 'g3', 'left'],
  ['g3', 'front', 'g4', 'back', { label: 'Stairs up to Second Floor', backLabel: 'Stairs down to Ground Floor' }],
  ['g4', 'right', 'g5', 'left'],
  ['g5', 'front', 'g6', 'back'],
  ['g6', 'right', 'g7', 'left', { label: 'Stairs up to Third Floor', backLabel: 'Stairs down to Second Floor' }],
  ['g7', 'front', 'g8', 'back'],
];
const EXITS = { g8: [{ wall: 'front', label: 'Exit the museum' }] }; // doors out of the tour

/* ---- needed by the site, no need to edit below ---- */
const room$ = (id) => ROOMS.find((r) => r.id === id);
function getDoors(id) {
  const doors = [], name = (i) => `${room$(i).number}: ${room$(i).title}`;
  for (const [a, wa, b, wb, o = {}] of CONNECTIONS) {
    if (a === id) doors.push({ wall: wa, to: b, label: o.label || name(b) });
    if (b === id) doors.push({ wall: wb, to: a, label: o.backLabel || name(a) });
  }
  for (const e of EXITS[id] || []) doors.push({ ...e, exit: true });
  return doors;
}
