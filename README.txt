BAHAY MODERNISMO WEBSITE
Plain HTML, CSS and JavaScript. Nothing to install and no build step.

TO SEE IT ON YOUR COMPUTER
  Open the folder in VS Code and click "Go Live" (bottom right),
  or double-click index.html.

WHAT IS IN THE FOLDER
  index.html        The page frame (menu, footer). Rarely needs changes.
  js/content.js     ✏️ ALL the words and rooms. Four numbered sections:
                       1. Site text   (name, tagline, hours, contact, About)
                       2. Exhibit rooms (Home cards + Exhibit page, one list)
                       3. Galleries   (3D tour + coloured floor plan)
                       4. Doors       (which galleries connect in the tour)
  js/furniture.js   The drawings (sofa, bed, car...). Add a new drawing here.
  js/app.js         How the site works: sliding pages and the 3D tour.
  css/style.css     Colours and layout. The colours are at the very top.
  images/           Photos (see below).

ADD A ROOM TO HOME AND EXHIBIT  (section 2 of js/content.js)
  1. Copy one whole room block, from { id: to its closing },
  2. Paste it into the list and change at least the id and title.
  The room appears on the Home cards AND the Exhibit page. Add it once.
  To delete it, delete its whole block.

ADD A GALLERY TO THE 3D TOUR AND FLOOR PLAN  (section 3)
  Same idea: copy a gallery block, paste it inside a floor, change its id,
  title and grid. Then add its doors in section 4.

PHOTOS
  Name them after the room's id and put them in images/:
  living-1.jpg, living-2.jpg, living-3.jpg ...
  Rules: lowercase .jpg, start at 1, no gaps, up to 6 per room.
  Keep each photo under about 600 KB. images/hero.jpg is the big Home photo.
  A room with no photo shows its drawing.

IF SOMETHING LOOKS WRONG
  Press F12, open the Console tab. A repeated id or a drawing name that does
  not exist is listed there in plain words. Common slips: a missing comma
  between lines, or a straight ' inside text (use the curly ’).

PUTTING IT ONLINE (GitHub Pages)
  git add .
  git commit -m "what you changed"
  git push
  Then wait a minute or two.