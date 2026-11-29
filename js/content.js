/* ============================================================
   CONTENT: every word and room on the site lives in this file.
   ✏️ Change only the text inside quotes. Keep the commas and brackets.
   Use a curly apostrophe ’ inside text.

   This file holds the SITE TEXT only: name, tagline, hours, contact, About page.
   The rooms, objects, decorations and doors live in data.js (written by the editor).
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
  'Large bags, umbrellas, and food are deposited at the baggage counter.',
  'Photography without flash is allowed unless a gallery is marked otherwise.',
  'Please keep a safe distance from artworks and do not touch the displays.',
  'Follow the numbered gallery sequence for the recommended walkthrough.',
];
