/* ============================================================
   SITE TEXT: names, hours, contact details and the About page.
   ✏️ Change only the text inside the quotes. Keep the commas
   and brackets. Use a curly apostrophe ’ inside text.
   (Rooms are NOT here. They are in rooms.js.)
   ============================================================ */
const SITE = {
  // ── Basics ─────────────────────────────────────────────────
  name: 'Bahay Modernismo',
  tagline: 'What can a house tell us about a nation rebuilding after war?',
  intro: 'A heritage house museum inside Quezon Memorial Circle that recreates a 1950s mid-century Filipino home, inspired by the Aquino family residence at 25 Times Street.',

  // ── Visit and contact (Visit page, footer, top bar) ────────
  address: 'Quezon Memorial Circle, Elliptical Road, Barangay Central, Quezon City, Philippines',
  email: 'qmc@quezoncity.gov.ph',
  phone: '8731-8391',
  hours: 'Tuesday – Sunday, 9:00 AM – 4:00 PM',
  admission: 'Free',
  map: 'https://www.google.com/maps?q=14.6493,121.05065&z=17&output=embed',
  social: [                       // add the real links; entries with an empty href stay hidden
    { label: 'Facebook', href: '' },
    { label: 'Instagram', href: '' },
  ],

  // ── About page: one block per entry (copy a { } line to add one) ──
  about: [
    { h: 'The house', t: 'Bahay Modernismo is a split-level bungalow rebuilt from the demolished Aquino family residence at 25 Times Street, reusing some of its original materials. It opened on May 30, 2025, and was designed and curated by architect Gerard Lico of ARC LICO.' },
    { h: 'Postwar Quezon City', t: 'After the war, Quezon City became a blank slate for new ideas in Filipino architecture and home life, earning its reputation as the birthplace of Philippine modernism.' },
    { h: 'What you’ll see', t: 'Furniture and household objects from the 1950s to the 1970s, arranged room by room, showing how a Filipino family lived and what a house can reveal about culture, class and politics.' },
  ],

  // ── Visitor guidelines (Visit page): one line per rule ─────
  guidelines: [
    'Walk-in visitors are welcome; reservations are recommended for groups of 10 or more.',
    'Large bags, umbrellas, and food are deposited at the baggage counter.',
    'Photography without flash is allowed unless a gallery is marked otherwise.',
    'Please keep a safe distance from artworks and do not touch the displays.',
    'Follow the room order of the virtual tour for the recommended walkthrough.',
  ],
};