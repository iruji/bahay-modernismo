/* ============================================================
   The drawings. Every object is a few flat shapes (no gradients).
   Each function takes x (left edge) and returns SVG shapes.
   The floor line is at y = 200.
   ============================================================ */
const K = '#1B3A38', RED = '#E8576F', MUS = '#F5C32C', TEAL = '#2DB3A8'; // outline, pink, yellow, teal (the logo colours)
const PAP = '#FFF1DC', CRM = '#FFFFFF', WD = '#8A5A3C', SKY = '#CFE3E8';

// Small helpers: a rectangle and a circle with the outline
const R = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${K}" stroke-width="2"/>`;
const C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${K}" stroke-width="2"/>`;

const FURN = {
  window:    x => R(x, 50, 70, 60, SKY) + R(x + 33, 50, 4, 60, K) + R(x, 77, 70, 4, K),
  door:      x => R(x, 70, 50, 130, MUS) + C(x + 40, 140, 3, K),
  plant:     x => R(x, 180, 24, 20, TEAL) + C(x + 12, 165, 16, '#6B8E4E'),
  lamp:      x => R(x + 8, 120, 4, 80, K) + `<polygon points="${x},120 ${x + 20},120 ${x + 15},100 ${x + 5},100" fill="${MUS}" stroke="${K}" stroke-width="2"/>`,
  sofa:      x => R(x, 150, 90, 50, RED) + R(x + 8, 138, 74, 16, TEAL) + R(x - 8, 160, 14, 40, TEAL) + R(x + 84, 160, 14, 40, TEAL),
  chair:     x => R(x, 148, 34, 52, MUS) + R(x - 2, 175, 38, 10, WD),
  table:     x => R(x, 165, 70, 8, WD) + R(x + 6, 173, 6, 27, WD) + R(x + 58, 173, 6, 27, WD),
  cabinet:   x => R(x, 140, 60, 60, WD) + R(x + 4, 146, 24, 48, '#A5704A') + R(x + 32, 146, 24, 48, '#A5704A'),
  fridge:    x => R(x, 100, 40, 100, CRM) + R(x, 140, 40, 3, K) + R(x + 32, 115, 3, 15, K),
  counter:   x => R(x, 160, 80, 40, PAP) + R(x - 2, 154, 84, 8, WD) + R(x + 50, 138, 16, 16, MUS),
  tv:        x => R(x, 170, 70, 30, WD) + R(x + 8, 128, 54, 40, K) + R(x + 12, 132, 46, 32, SKY),
  bed:       x => R(x, 150, 130, 50, WD) + R(x, 135, 14, 65, WD) +
                  [RED, MUS, TEAL, PAP, RED, MUS].map((c, i) => R(x + 18 + i * 18, 158, 18, 36, c)).join(''),
  mannequin: x => R(x + 16, 100, 4, 100, K) + C(x + 18, 108, 8, PAP) + `<polygon points="${x + 8},118 ${x + 28},118 ${x + 38},190 ${x - 2},190" fill="#5B7FA0" stroke="${K}" stroke-width="2"/>`,
  sewing:    x => R(x, 165, 50, 8, WD) + R(x + 4, 173, 6, 27, K) + R(x + 40, 173, 6, 27, K) + R(x + 14, 148, 22, 17, K),
  panel:     x => R(x, 60, 80, 120, '#D98BA0') + R(x + 8, 70, 64, 10, CRM) + R(x + 8, 90, 64, 4, CRM) + R(x + 8, 102, 64, 50, PAP),
  car:       x => R(x, 160, 170, 34, RED) + R(x + 40, 135, 80, 28, RED) + R(x + 48, 141, 30, 18, SKY) + R(x + 84, 141, 30, 18, SKY) + C(x + 36, 196, 13, K) + C(x + 134, 196, 13, K),
  sink:      x => R(x, 160, 50, 10, CRM) + R(x + 20, 170, 10, 30, CRM) + R(x + 22, 140, 6, 20, K),
  toilet:    x => R(x, 135, 28, 28, CRM) + R(x - 6, 163, 44, 37, CRM),
  tub:       x => R(x, 165, 100, 35, CRM) + R(x - 4, 158, 108, 8, PAP),
};

// A wall panel that shows a real image (see poster() in content.js): a cream frame with the picture inside
const framed = (x, image) => R(x - 4, 32, 120, 112, CRM) + `<image href="${image}" x="${x}" y="36" width="112" height="104" preserveAspectRatio="xMidYMid meet"/>`;

// Builds one room as an SVG picture: roof, back wall, floor, then the objects.
// bare = true is the back wall for the 3D tour: just the wall and its objects (the tour has its own 3D floor and ceiling),
// cut to the same shape as the wall so it fills it edge to edge.
function roomSVG(room, bare) {
  let s = bare
    ? `<svg viewBox="0 -32 400 232" role="img" aria-label="${room.title}"><rect y="-32" width="400" height="232" fill="${room.wall}"/>`
    : `<svg viewBox="0 0 400 240" role="img" aria-label="${room.title}">` +
      `<rect width="400" height="240" fill="${room.wall}"/>` +
      `<rect width="400" height="16" fill="${K}"/>` +
      `<rect y="200" width="400" height="40" fill="${CRM}"/>` +
      `<line x1="0" y1="200" x2="400" y2="200" stroke="${K}" stroke-width="3"/>`;
  room.items.forEach(([type, x, name, , image], i) => {
    const click = name ? ` class="item" tabindex="0" role="button" aria-label="${name}"` : '';
    s += `<g data-i="${i}"${click}>${image ? framed(x, image) : (FURN[type] || (() => ''))(x)}</g>`; // an unknown drawing name is skipped, not a crash
  });
  return s + '</svg>';
}