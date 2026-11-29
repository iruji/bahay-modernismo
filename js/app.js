/* ============================================================
   How the site works (read top to bottom):
   1. build the pages from content.js
   2. show one page at a time when the #address changes
   3. run the tour (rooms you can look around in 3D)
   ============================================================ */
const $ = (s) => document.querySelector(s);
const PAGES = ['home', 'about', 'exhibit', 'contact', 'tour'];

/* ---------- 1. Build the pages ---------- */
// The Exhibit page: one section per floor, with its coloured plan and an article for every room on it.
// It reads the same ROOMS list as the tour (data.js), so a room edited for the tour shows up here too.
const planFor = (f) => { const rs = ROOMS.filter((r) => r.floor === f.id && r.plan);
  return rs.length ? `<div class="plan">${rs.map((r) => `<a class="cell" href="#tour/${r.id}"
    style="grid-column:${r.plan[0]} / span ${r.plan[2]};grid-row:${r.plan[1]} / span ${r.plan[3]};background:${r.color}"><span>${r.number || ''}</span><b>${r.title}</b></a>`).join('')}</div>` : ''; };
const article = (r, i) => `<article class="ex${i % 2 ? ' flip' : ''}" id="ex-${r.id}"><div class="ex-pic">${pic(r, `images/${r.id}-1.jpg`)}</div>
  <div class="ex-txt"><p class="eyebrow">${[r.floorLevel, r.number].filter(Boolean).join(' · ')}</p><h2>${r.title}</h2>${r.theme ? `<p><em>${r.theme}</em></p>` : ''}<p>${r.blurb}</p>
    ${r.items.some((o) => o.name) ? `<h3 style="margin-top:14px">In this room</h3>
    <ul class="objs">${r.items.filter((o) => o.name).slice(0, 4).map((o) => `<li><b>${o.name}</b>${o.story || TODO}</li>`).join('')}</ul>` : ''}
    <p><a href="#tour/${r.id}">Walk through this room</a></p></div></article>`;
// The rooms come first (the house, then the galleries floor by floor), the floor plans after them.
const exhibitRooms = () => { let n = 0;
  const order = [...FLOORS.filter((f) => f.id === 'house'), ...FLOORS.filter((f) => f.id !== 'house')];
  return order.map((f) => ROOMS.filter((r) => r.floor === f.id && r.exhibit !== false).map((r) => article(r, n++)).join('')).join(''); };
const floorPlans = () => `<h2>The floor plans</h2>
  <p class="block">Pick a room on a plan to step inside the virtual tour.</p>
  ${FLOORS.filter((f) => ROOMS.some((r) => r.floor === f.id && r.plan)).map((f) => `<h3 style="margin-top:20px">${f.level}: ${f.name}</h3>${planFor(f)}`).join('')}`;

// A room picture: the drawing from furniture.js, with the photo laid over it when the photo exists.
const pic = (r, src) => { const p = src || r.img;
  return `<div class="pic">${roomSVG(r)}${p ? `<img src="${p}" alt="" onerror="this.remove()">` : ''}</div>`; };
const social = () => SITE.social.filter((s) => s.href)
  .map((s) => `<a href="${s.href}" target="_blank" rel="noreferrer">${s.label}</a>`).join(' · ');

// Photos are found by name: images/<room id>-1.jpg, -2.jpg, ... (up to 6, no gaps). Add a file and it appears; nothing to edit.
function findPhotos(id) {
  return new Promise((done) => {
    const found = [], next = (n) => {
      if (n > 6) return done(found);
      const im = new Image(), src = `images/${id}-${n}.jpg`;
      im.onload = () => { found.push(src); next(n + 1); };
      im.onerror = () => done(found);
      im.src = src;
    };
    next(1);
  });
}
// More than one photo: small buttons under the big one swap it.
function addThumbs(r) {
  findPhotos(r.id).then((p) => {
    const box = $('#ex-' + r.id + ' .ex-pic');
    if (p.length < 2 || !box) return;
    box.insertAdjacentHTML('beforeend', `<div class="thumbs">${p.map((src, k) =>
      `<button class="${k ? '' : 'on'}" data-src="${src}" aria-label="Photo ${k + 1} of ${r.title}"><img src="${src}" alt=""></button>`).join('')}</div>`);
  });
}

function buildPages() {
  $('#topbar').innerHTML = `<span>Open ${SITE.hours}</span><span>Admission: ${SITE.admission}</span>`;

  $('#home').innerHTML = `
    <div class="hero"><img class="hero-img" src="images/hero.jpg" alt="Artist’s rendering of Bahay Modernismo from the street: a single-storey house with a dark roof, a white perforated screen with the museum logo, and a yellow front door." onerror="this.parentNode.classList.add('noimg');this.remove()"><div class="hero-txt"><p class="script">Welcome to</p><h1>${SITE.name}</h1>
      <p class="lead">${SITE.tagline}</p>
      <p class="acts"><a class="btn red" href="#tour">Start virtual tour</a><a class="btn" href="#about">About</a></p></div></div>
    <div class="rings"></div>
    <div class="wrap"><p class="script">Tungkol sa Museo</p><h2 class="first">About the museum</h2>
      <p class="block">${SITE.intro}</p><p><a href="#about">Read the full story</a></p>
      <h2>Explore the house</h2>
      <div class="cards">${ROOMS.filter((r) => r.home).map((r) => `<a class="room-card" href="#exhibit/${r.id}" style="--c:${r.wall}">${pic(r, `images/${r.id}-1.jpg`)}
        <div><h3>${r.title}</h3><p>${r.blurb}</p></div></a>`).join('')}</div></div>
    <div class="wrap"><div class="ticket"><div><h3>Hours</h3><p>${SITE.hours}</p></div><div><h3>Admission</h3><p>${SITE.admission}</p></div>
      <div><h3>Find us</h3><p>${SITE.address}</p></div></div></div>`;

  $('#about').innerHTML = `<div class="wrap"><p class="script">Tungkol sa Museo</p><h1>About</h1>
    <div class="about">${SITE.about.map((a) => `<div class="block"><h2>${a.h}</h2><p>${a.t}</p></div>`).join('')}</div>
    <p><a class="btn red" href="#tour">Start virtual tour</a></p></div>`;

  $('#exhibit').innerHTML = `<div class="wrap"><p class="script">The house, room by room</p><h1>Exhibit</h1>
    <p class="block">The rooms of the museum and what is in them. The floor plans are at the bottom of the page. Start the virtual tour to walk through every room.</p>
    ${exhibitRooms()}
    ${floorPlans()}
    <p><a class="btn red" href="#tour">Start virtual tour</a></p></div>`;

  $('#contact').innerHTML = `<div class="wrap"><h1>Visit</h1><div class="contact"><div>
    <h3>Location</h3><p>${SITE.address}</p>
    <h3>Hours</h3><p>${SITE.hours}<br>Admission: ${SITE.admission}</p>
    <h3>Email</h3><p><a href="mailto:${SITE.email}">${SITE.email}</a></p>
    <h3>Phone</h3><p>${SITE.phone}</p>
    ${social() ? `<h3>Follow us</h3><p>${social()}</p>` : ''}</div>
    <iframe title="Map" src="${SITE.map}" loading="lazy"></iframe></div>
    <h2>Visitor guidelines</h2><ul class="guide">${SITE.guidelines.map((g) => `<li>${g}</li>`).join('')}</ul></div>`;

  $('#tour').innerHTML = `
    <div class="view" id="view"><div class="scene" id="scene"></div>
      <div class="hud"><div class="plaque"><p class="script" id="t-count"></p><h1 id="t-title"></h1></div><div class="hud-r"><span class="facing" id="facing"></span><a class="exit" href="#home">Exit tour</a></div></div>
      <button class="turn l" id="tl" aria-label="Turn left">‹</button><button class="turn r" id="tr" aria-label="Turn right">›</button>
      <div class="tag" id="tag" hidden></div>
      <p class="vhint">Drag or use the arrows to turn · doors are on the walls · tap an object to read about it</p></div>
    <div class="wrap"><h2 class="first">About this room</h2><p class="block" id="t-blurb"></p>
      <h3 style="margin-top:20px">Walk to another room</h3>
      <div class="chips" id="chips">${ROOMS.map((r, i) => `<button data-go="${i}">${r.title}</button>`).join('')}</div></div>`;

  $('#foot').innerHTML = `<div><strong>${SITE.name}</strong><p>${SITE.address}</p></div>
    <div><strong>Hours</strong><p>${SITE.hours}</p><p>Admission: ${SITE.admission}</p></div>
    <div><strong>Contact</strong><p>${SITE.email}</p><p>${SITE.phone}</p></div>`;
}

/* ---------- 2. Showing one page at a time ---------- */
let cur = 'home';

// The address is the source of truth: #about, #tour, #tour/kitchen ...
function route() {
  const [first, arg] = location.hash.slice(1).split('/');
  const name = first === 'galleries' ? 'exhibit' : first; // old #galleries links now open the Exhibit page
  const prev = cur;
  cur = PAGES.includes(name) ? name : 'home';
  PAGES.forEach((id) => { $('#' + id).hidden = id !== cur; });
  document.querySelectorAll('#nav a').forEach((a) => a.classList.toggle('on', a.hash === '#' + cur));
  $('#nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false');
  window.scrollTo(0, 0);
  if (cur === 'exhibit' && arg) requestAnimationFrame(() => { const t = $('#ex-' + arg); if (t) window.scrollTo(0, t.getBoundingClientRect().top + window.scrollY - 110); });
  if (cur !== prev) { const el = $('#' + cur); el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); } // fade the new page in
  if (cur === 'tour') showRoom(Math.max(0, ROOMS.findIndex((r) => r.id === arg)));
}

/* ---------- 3. The tour: a 3D room you drag to look around ----------
   The room is a box of six flat sides placed with CSS 3D transforms.
   The camera sits in the middle; "yaw" turns it left/right, "pitch" up/down. */
const FACING = ['Front wall', 'Right wall', 'Back wall', 'Left wall'];
let room = 0, yaw = 0, pitch = 0;

// Floor and ceiling are a 4 x 4 grid of tiles (one 1000px panel passing under the camera glitches when you look down,
// but hundreds of tiny ones make it slow). Tiles overlap by 4px so no seams show.
function tiles() {
  let h = '';
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const cx = -375 + i * 250, cz = -375 + j * 250, off = (((cx - 127 + 500) % 125) + 125) % 125;
    h += `<div class="ft" style="transform:translate3d(${cx}px,300px,${cz}px) rotateX(90deg);background-position:-${off}px 0"></div>` +
         `<div class="ct" style="transform:translate3d(${cx}px,-300px,${cz}px) rotateX(-90deg)"></div>`;
  }
  return h;
}

// Draws the six sides. Each doorway sits on the wall the museum plan says (front, right, back or left).
function drawRoom() {
  const r = ROOMS[room], doors = getDoors(r.id);
  const on = (wall) => doors.filter((d) => d.wall === wall)
    .map((d) => `<button class="door d-${wall}" data-to="${d.exit ? 'exit' : d.to}"><b>↑</b>${d.label}</button>`).join('');
  const wallHTML = (w) => `<div class="w ${w}" style="background:${r.wall}"><div class="art">${roomSVG(r, true, w)}</div>${w === 'back' ? `<p class="sign">${r.title}</p>` : ''}${on(w)}</div>`;
  $('#scene').innerHTML = `
    ${['front', 'right', 'back', 'left'].map(wallHTML).join('\n    ')}
    ${tiles()}`;
}

// Camera distance. The front wall is drawn at scale p / 500, so pick the scale first:
// the wall should fill about 65% of the view's height (or 120% of its width on a phone), leaving the side walls and floor in sight.
const persp = (v) => 500 * Math.max(0.4, Math.min(v.clientHeight * 0.65 / 600, v.clientWidth * 1.2 / 1000));

// Points the camera. A smaller perspective number = a wider field of view.
let lastP = 0, lastFace = '', raf = 0;
function aim(animate) {
  const v = $('#view'), sc = $('#scene'), p = persp(v);
  if (p !== lastP) { v.style.perspective = p + 'px'; lastP = p; }
  // Paint the area behind the room ceiling-coloured above the horizon and floor-coloured below it, so a tile the browser fails to draw is invisible.
  v.style.setProperty('--hz', (v.clientHeight / 2 + p * Math.tan(pitch * Math.PI / 180)) + 'px');
  sc.style.transition = animate ? 'transform .4s ease' : 'none';
  sc.style.transform = `translateZ(${p}px) rotateX(${pitch}deg) rotateY(${yaw}deg)`;
  const f = FACING[Math.round((((yaw % 360) + 360) % 360) / 90) % 4];
  if (f !== lastFace) { $('#facing').textContent = f; lastFace = f; }
}
// While dragging, update the camera at most once per screen refresh.
const queueAim = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; aim(false); }); };

function showRoom(n) {
  room = Math.max(0, Math.min(ROOMS.length - 1, n));
  yaw = 0; pitch = 0;
  drawRoom(); aim(false);
  document.querySelectorAll('#chips button').forEach((b, i) => b.classList.toggle('on', i === room));
  const chips = $('#chips'), on = $('#chips .on'); // centre the active chip without scrolling the page
  chips.scrollLeft = on.offsetLeft - (chips.clientWidth - on.clientWidth) / 2;
  $('#t-count').textContent = `Room ${room + 1} of ${ROOMS.length}`;
  $('#t-title').textContent = ROOMS[room].title;
  $('#t-blurb').textContent = [ROOMS[room].theme, ROOMS[room].blurb].filter(Boolean).join('. ');
  $('#tag').hidden = true;
}

// Move to another room: zoom toward the door (when walking through one), fade out, switch rooms, fade in.
let moving = false;
function travel(to, zoom) {
  if (moving || to === room) return;
  moving = true;
  const v = $('#view'), s = $('#scene');
  if (zoom) { // push the camera forward, like walking at the door
    s.style.transition = 'transform .7s ease-in';
    s.style.transform = `translateZ(${persp(v) + 420}px) rotateX(${pitch}deg) rotateY(${yaw}deg)`;
  }
  v.classList.add('fade');
  setTimeout(() => { showRoom(to); v.classList.remove('fade'); moving = false; }, zoom ? 700 : 600);
}
function walk(to) { // a door was tapped: 'exit' leaves the tour
  if (to === 'exit') { location.hash = '#home'; return; }
  travel(ROOMS.findIndex((r) => r.id === to), true);
}

function showTag(g) {
  const o = ROOMS[room].items[g.dataset.i];
  if (o.panel) return openPanel(o.panel, o.name);          // a wall panel opens full size so it can be read
  if (o.img) return openPanel(o.img, o.name, o.story);      // so does a picture of your own (it needs a name to be tappable)
  $('#tag').innerHTML = `<button class="x" aria-label="Close">×</button><h3>${o.name}</h3><p>${o.story || TODO}</p>`;
  $('#tag').hidden = false;
}

// Dragging the room looks around; a tiny drag still counts as a tap.
function setupLook() {
  const v = $('#view'); let x0 = 0, y0 = 0, drag = false, moved = 0;
  v.addEventListener('pointerdown', (e) => { drag = true; moved = 0; x0 = e.clientX; y0 = e.clientY; });
  window.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    x0 = e.clientX; y0 = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    yaw -= dx * 0.25; pitch = Math.max(-28, Math.min(28, pitch + dy * 0.25)); queueAim();
  });
  window.addEventListener('pointerup', () => (drag = false));
  window.addEventListener('pointercancel', () => (drag = false)); // the phone took over to scroll the page
  $('#tag').addEventListener('pointerdown', (e) => e.stopPropagation());
  $('#tag').addEventListener('click', (e) => { if (e.target.closest('.x')) $('#tag').hidden = true; });
  v.addEventListener('click', (e) => { if (moved > 6) { e.stopPropagation(); e.preventDefault(); } }, true);
}

/* ---------- Reading a wall panel (a full-screen viewer) ---------- */
function openPanel(src, title, caption) {
  $('#lb-title').textContent = title;
  const im = $('#lb-img');   // remember the picture's real width so the viewer never stretches it (stretching is what makes it blurry)
  $('#lb').style.removeProperty('--nat');
  im.onload = () => {
    $('#lb').style.setProperty('--nat', im.naturalWidth + 'px');
    const more = im.naturalWidth > im.getBoundingClientRect().width + 20;       // is there more detail to zoom into?
    $('#lb').classList.toggle('nozoom', !more);
    $('#lb-hint').textContent = more ? 'Tap the panel to zoom in or out. Scroll to read.' : 'This picture is shown at its full size.';
  };
  im.src = src; if (im.complete && im.naturalWidth) im.onload();
  $('#lb-img').alt = title;
  $('#lb-cap').textContent = caption && caption !== TODO ? caption : '';   // the story is shown under the picture
  $('#lb-cap').hidden = !$('#lb-cap').textContent;
  $('#lb').classList.remove('zoom');
  $('#lb').hidden = false;
  document.body.style.overflow = 'hidden'; // keep the page behind from scrolling
  $('#lb-x').focus();
}
function closePanel() { $('#lb').hidden = true; document.body.style.overflow = ''; }

/* ---------- Wiring ---------- */
// Friendly warnings in the browser console (press F12) if a room in content.js is set up wrong
function checkRooms() {
  const seen = new Set(), taken = {};
  ROOMS.forEach((r) => {
    if (seen.has(r.id)) console.warn(`Two rooms share the id "${r.id}". Every id must be different.`);
    seen.add(r.id);
    r.items.forEach((o) => { if (o.draw && !o.img && !o.panel && !FURN[o.draw]) console.warn(`"${r.title}": there is no drawing called "${o.draw}".`); });
    if (r.plan) for (let c = r.plan[0]; c < r.plan[0] + r.plan[2]; c++) for (let w = r.plan[1]; w < r.plan[1] + r.plan[3]; w++) {
      const k = `${r.floor}:${c}:${w}`; if (taken[k]) console.warn(`On the plan, "${r.title}" overlaps "${taken[k]}".`); taken[k] = r.title; }
  });
  CONNECTIONS.forEach(([a, , b]) => [a, b].forEach((id) => { if (!room$(id)) console.warn(`A door points to "${id}", which is not a room.`); }));
}

function start() {
  checkRooms();
  buildPages();
  document.body.insertAdjacentHTML('beforeend', `<div class="lb" id="lb" hidden role="dialog" aria-label="Wall panel">
    <div class="lb-bar"><span id="lb-title"></span><button id="lb-x" aria-label="Close">×</button></div>
    <div class="lb-body"><img id="lb-img" alt=""></div>
    <p class="lb-cap" id="lb-cap" hidden></p>
    <p class="lb-hint" id="lb-hint">Tap the panel to zoom in or out. Scroll to read.</p></div>`);
  $('#lb-x').onclick = closePanel;
  $('#lb-img').onclick = () => { if (!$('#lb').classList.contains('nozoom') || $('#lb').classList.contains('zoom')) $('#lb').classList.toggle('zoom'); };
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#lb').hidden) closePanel(); });
  ROOMS.forEach(addThumbs);
  $('#exhibit').addEventListener('click', (e) => { // small photo buttons swap the big photo
    const b = e.target.closest('.thumbs button'); if (!b) return;
    const box = b.closest('.ex-pic'); box.querySelector('.pic img').src = b.dataset.src;
    box.querySelectorAll('.thumbs button').forEach((x) => x.classList.toggle('on', x === b));
  });
  $('#menu').onclick = () => $('#menu').setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
  setupLook();
  $('#tl').onclick = () => { yaw -= 90; aim(true); };
  $('#tr').onclick = () => { yaw += 90; aim(true); };
  $('#chips').onclick = (e) => e.target.dataset.go && travel(+e.target.dataset.go, false);
  $('#scene').addEventListener('click', (e) => {
    const d = e.target.closest('[data-to]');
    if (d) return walk(d.dataset.to);
    const g = e.target.closest('.item');
    if (g) showTag(g);
  });
  $('#scene').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.classList.contains('item')) showTag(e.target);
  });
  window.addEventListener('keydown', (e) => { // arrow keys turn the camera
    if (cur !== 'tour' || !/^Arrow(Left|Right)$/.test(e.key)) return;
    yaw += e.key === 'ArrowLeft' ? -90 : 90; aim(true);
  });

  window.addEventListener('hashchange', route);
  window.addEventListener('resize', () => cur === 'tour' && aim(false));
  route();
}
start();