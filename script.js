const projects = {
  diriyah: {
    images: [
      ["diriyah.webp", "Aerial view of the Diriyah development"],
      ["diriyah-night.webp", "Diriyah development at night"]
    ],
    title: 'Diriyah',
    fact: ['Band beams', 'Precast framing'],
    summary: 'Corbels on precast columns support the band beams. The floor system uses hollow-core slabs or double tees depending on the span.',
    scope: ['Designed precast band beams.', 'Assigned beam types on floor framing plans to meet design requirements.', 'Detailed connections between structural elements.']
  },
  mosque: {
    images: [
      ["mosque.webp", "Mosque exterior"],
      ["mosque-beam-model.webp", "Precast beam and slab connection model"],
      ["mosque-beam-detail.webp", "Prestressed I-beam section and detailing"]
    ],
    title: 'Al-Jahra Mosque',
    fact: ['21 m', 'Clear span'], heading: 'Structural system',
    summary: 'Four prestressed concrete I-beams span the hall. Two of them also carry part of the cast-in-place dome.',
    scope: ['The precast beams rest on corbels on 1 m × 1 m cast-in-place columns.', 'Hollow-core slabs sit on ledges along the beams.', 'Cast-in-place walls and beams complete the hybrid concrete structure.']
  },
  flagler: {
    images: [
      ["flagler.webp", "Waterfront residential towers"],
      ["flagler-evening.webp", "South Flagler House at sunset"]
    ],
    title: 'South Flagler House',
    fact: ['109', 'Residential units'],
    summary: 'Precast concrete panels form the façades of two waterfront towers at the southern edge of the arts district.',
    scope: ['Analyzed and designed the architectural precast panels for both towers.', 'The development combines residential units with shared amenities, co-working space and retail.']
  },
  teamlab: {
    images: [
      ["teamlab.webp", "Exterior of teamLab Phenomena"],
      ["teamlab-exterior.webp", "Architectural form and waterfront setting"],
      ["teamlab-rhino.webp", "3D Rhino model of the complex surface geometry"],
      ["teamlab-panels.webp", "Cladding panel analysis and computational workflow"]
    ],
    title: 'teamLab Phenomena',
    fact: ['1,000+', 'Complex cladding panels'],
    summary: 'The curved envelope of this Saadiyat Cultural District building combines two cladding materials across its walls and roof.',
    scope: ['Analyzed glass fiber reinforced concrete (GFRC) wall panels.', 'Checked glass reinforced polymer (GRP) roof panels.', 'Used computational models to analyze complex panel shapes.']
  },
  palm: {
    images: [
      ["palm.webp", "Beach development architectural rendering"],
      ["palm-map.webp", "Palm Jebel Ali context and masterplan"],
      ["palm-rhino.webp", "Rhino geometric model"],
      ["palm-grasshopper.webp", "Grasshopper computational model"],
      ["palm-etabs.webp", "ETABS structural analysis model"]
    ],
    title: 'Palm Jebel Ali Beach',
    fact: ['Rhino to ETABS', 'Model transfer'],
    summary: 'The beach development’s curved architectural forms required a workflow for translating complex geometry into a structural analysis model.',
    scope: ['Modeled architectural geometry in Rhino.', 'Used Grasshopper to develop the computational model.', 'Developed the structural analysis model in ETABS.']
  },
  area56: {
    images: [
      ["area-56-rvt.webp", "Revit model of the circular structure"],
      ["area-56-etabs.webp", "ETABS structural analysis model"],
      ["area-56-envelope.webp", "Building-envelope geometry"]
    ],
    title: 'Area 56',
    fact: ['Revit & ETABS', 'Circular structure'],
    summary: 'The circular geometry required close coordination between structural, architectural and building services teams to keep the design practical to build.',
    scope: ['Analyzed and designed the circular structure.', 'Coordinated the structure with architectural and MEP systems.', 'Performed additional verification for the facility’s high risk classification.']
  }
};

const menu = document.querySelector('.menu-toggle'), nav = document.querySelector('#site-nav');
const dialog=document.querySelector('#project-dialog'), content=document.querySelector('#dialog-content');
const cards = [...document.querySelectorAll('.project-card')];
const filters = [...document.querySelectorAll('.filter')];
function categoryTags(card) {
  const group = document.createElement('div');
  group.className = 'project-tags';
  for (const key of card.dataset.categories.split(' ')) {
    const filter = filters.find(button => button.dataset.filter === key);
    if (!filter) continue;
    const tag = document.createElement('button');
    tag.type = 'button';
    tag.textContent = filter.textContent;
    tag.setAttribute('aria-label', 'Show ' + tag.textContent + ' projects');
    tag.onclick = () => {
      if (dialog.open) {
        trigger = filter;
        returnHash = '#projects';
        dialog.close();
      }
      history.replaceState(history.state, '', '#projects');
      filter.click();
      filter.focus({preventScroll:true});
      document.querySelector('#projects').scrollIntoView();
    };
    group.append(tag);
  }
  return group;
}
cards.forEach(card => card.querySelector('h3').after(categoryTags(card)));

const projectIds = cards.map(card => card.dataset.project);
const viewer = document.createElement('dialog');
viewer.id = 'image-viewer';
viewer.setAttribute('aria-label', 'Full-size project image');
document.body.append(viewer);

const arrows = '<button aria-label="Previous image" data-step="-1">←</button><button aria-label="Next image" data-step="1">→</button>';
viewer.innerHTML = `
  <div class="tools">
    <button aria-label="Zoom out" data-zoom="-1">−</button>
    <button aria-label="Reset zoom" class="scale">100%</button>
    <button aria-label="Zoom in" data-zoom="1">+</button>
    <button class="exit" aria-label="Close image viewer" autofocus>×</button>
  </div>
  <div class="canvas"><img alt="" draggable="false"></div>
  <div class="image-bar"><span aria-live="polite"></span>${arrows}</div>`;
content.innerHTML = `
  <div class="case-title" aria-live="polite">
    <p class="location"></p><h2 id="dialog-title"></h2>
    <div class="project-tags"></div>
    <div class="fact"><strong></strong><span></span></div>
  </div>
  <div class="gallery">
    <button class="preview" aria-label="Open full-size image">
      <img alt="" draggable="false">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/></svg>
    </button>
    <div class="image-bar"><b></b><span aria-live="polite"></span>${arrows}</div>
    <div class="thumbs"></div>
  </div>
  <div class="scope"><p></p><h3></h3><ul></ul></div>
  <div class="case-nav">
    <button data-project-step="-1">← Previous project</button>
    <button data-project-step="1">Next project →</button>
  </div>`;

const part = selector => content.querySelector(selector);
const preview = part('.preview');
const canvas = viewer.querySelector('.canvas');
const large = canvas.querySelector('img');
let activeId, slide, trigger, returnHash;
let scale = 1, x = 0, y = 0;

function transformImage() {
  // Clamp against the actual contained picture, including portrait images.
  const fit = Math.min(canvas.clientWidth / (large.naturalWidth || 1),
    canvas.clientHeight / (large.naturalHeight || 1));
  const limit = (value, size) => Math.min(Math.max(0, size), Math.max(-Math.max(0, size), value));
  x = limit(x, (large.naturalWidth * fit * scale - canvas.clientWidth) / 2);
  y = limit(y, (large.naturalHeight * fit * scale - canvas.clientHeight) / 2);
  large.style.transform = `translate(${x}px,${y}px) scale(${scale})`;
  viewer.querySelector('.scale').textContent = Math.round(scale * 100) + '%';
}
function zoom(value) {
  scale = Math.min(6, Math.max(1, value));
  if (scale === 1) x = y = 0;
  transformImage();
}
viewer.querySelectorAll('[data-zoom]').forEach(b => {
  b.onclick = () => zoom(scale + Number(b.dataset.zoom) * 0.5);
});
viewer.querySelector('.scale').onclick = () => zoom(1);
viewer.querySelector('.exit').onclick = () => viewer.close();
canvas.ondblclick = () => zoom(scale === 1 ? 2 : 1);
canvas.addEventListener('wheel', e => {
  if (e.ctrlKey) return;
  e.preventDefault();
  zoom(scale - Math.sign(e.deltaY) * 0.25);
}, {passive:false});
window.addEventListener('resize', () => { if (viewer.open) transformImage(); });

function setSlide(index) {
  const images = projects[activeId].images;
  slide = (index + images.length) % images.length;
  const [filename, caption] = images[slide];
  const count = [slide + 1, images.length].map(n => String(n).padStart(2,'0')).join(' / ');
  for (const img of [preview.querySelector('img'), large]) {
    img.src = 'assets/' + filename;
    img.alt = caption;
  }
  preview.classList.toggle('technical', activeId === 'area56' ||
    (slide > 0 && !['diriyah-night.webp','flagler-evening.webp','teamlab-exterior.webp'].includes(filename)));
  part('.image-bar b').textContent = count;
  part('.image-bar span').textContent = caption;
  viewer.querySelector('.image-bar span').textContent = count + ' · ' + caption;
  content.querySelectorAll('[data-slide]').forEach((b,i) => b.setAttribute('aria-pressed',i === slide));
  zoom(1);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    (viewer.open ? large : preview.querySelector('img')).animate([{opacity:.45},{opacity:1}],180);
  }
}
function openProject(id, origin) {
  if (!projectIds.includes(id)) return;
  if (!dialog.open) {
    trigger = origin;
    returnHash = location.hash.startsWith('#project/') ? '#projects' : location.hash;
  }
  activeId = id;
  const item = projects[id];
  const card = cards.find(card => card.dataset.project === id);
  part('.location').textContent = card.querySelector('.location').textContent;
  part('.project-tags').replaceWith(categoryTags(card));
  part('h2').textContent = item.title;
  part('.fact strong').textContent = item.fact[0];
  part('.fact span').textContent = item.fact[1];
  part('.scope p').textContent = item.summary;
  part('h3').textContent = item.heading || 'Engineering scope';
  part('ul').replaceChildren(...item.scope.map(text => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  }));
  part('.thumbs').replaceChildren(...item.images.map(([filename, caption],i) => {
    const b = document.createElement('button');
    b.dataset.slide = i;
    b.setAttribute('aria-label',caption);
    const img = new Image();
    img.src = 'assets/' + filename;
    img.alt = '';
    b.append(img);
    b.onclick = () => setSlide(i);
    return b;
  }));
  setSlide(0);
  if (!dialog.open) {
    dialog.showModal();
    document.body.style.overflow = 'hidden';
  }
  content.scrollTop = 0;
  history.replaceState(history.state,'','#project/' + id);
}
function readProjectHash() {
  const id = location.hash.split('#project/')[1];
  if (viewer.open) viewer.close();
  if (projectIds.includes(id)) openProject(id);
  else if (dialog.open) dialog.close();
}
window.addEventListener('hashchange',readProjectHash);
document.querySelectorAll('[data-open]').forEach(b => b.onclick = () => openProject(b.dataset.open,b));
cards.forEach(card => {
  const b = card.querySelector('.project-image');
  b.onclick = () => openProject(card.dataset.project,b);
});
content.querySelectorAll('[data-project-step]').forEach(b => {
  b.onclick = () => {
    const visible = cards.filter(card => !card.hidden).map(card => card.dataset.project);
    const ids = visible.includes(activeId) && trigger?.closest('.project-card') ? visible : projectIds;
    const i = ids.indexOf(activeId) + Number(b.dataset.projectStep);
    openProject(ids[(i + ids.length) % ids.length]);
  };
});
dialog.querySelector('.dialog-close').onclick = () => dialog.close();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
dialog.onclose = () => {
  document.body.style.overflow = '';
  if (location.hash.startsWith('#project/')) {
    history.replaceState(history.state,'',location.pathname + location.search + returnHash);
  }
  if (trigger) trigger.focus({preventScroll:true});
  else document.querySelector('#projects').scrollIntoView();
};
[viewer,dialog].forEach(panel => {
  panel.querySelectorAll('[data-step]').forEach(b => b.onclick = () => setSlide(slide + Number(b.dataset.step)));
  panel.onkeydown = event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      setSlide(slide + (event.key === 'ArrowRight' ? 1 : -1));
    }
  };
});

// A horizontal swipe turns the page at fit size. Dragging a magnified image pans it.
for (const surface of [preview, canvas]) {
  let start, swiped;
  surface.onpointerdown = e => {
    if (!e.isPrimary) return;
    start = {x:e.clientX,y:e.clientY,left:x,top:y};
    swiped = false;
    surface.setPointerCapture(e.pointerId);
  };
  surface.onpointermove = e => {
    if (!start || !e.isPrimary || surface !== canvas || scale === 1) return;
    x = start.left + e.clientX - start.x;
    y = start.top + e.clientY - start.y;
    transformImage();
  };
  surface.onpointercancel = () => { start = null; };
  surface.onpointerup = e => {
    if (!start || !e.isPrimary) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    swiped = Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy);
    if (swiped && (surface === preview || scale === 1)) setSlide(slide + (dx < 0 ? 1 : -1));
    start = null;
  };
  if (surface === preview) surface.onclick = e => {
    if (swiped && e.detail) return;
    viewer.showModal();
    zoom(1);
  };
}
readProjectHash();

const header = document.querySelector('header');
const links = [...nav.querySelectorAll('a')];
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  header.classList.toggle('expanded', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) toggleMenu(false);
});

const sections = [...links, header.querySelector('.contact-link')].map(a => document.querySelector(a.hash));
function updateHeader() {
  header.classList.toggle('solid', scrollY > 24);
  const active = sections.filter(section => section.getBoundingClientRect().top <= 110).pop();
  links.forEach(link => {
    if (link.hash === '#' + active?.id) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateHeader, {passive:true});
updateHeader();

filters.forEach(btn => btn.addEventListener('click', () => {
  filters.forEach(b => {
    b.classList.toggle('active', b === btn);
    b.setAttribute('aria-pressed', String(b === btn));
  });
  const category = btn.dataset.filter;
  cards.forEach(card => {
    card.hidden = category !== 'all' && !card.dataset.categories.split(' ').includes(category);
  });
}));

const highlights = ['teamlab', 'diriyah', 'palm', 'flagler'];
const featured = document.querySelector('.featured');
const backdrop = document.querySelector('.backdrop');
let current = 0;
function cycle(step) {
  current = (current + step + highlights.length) % highlights.length;
  const key = highlights[current];
  const item = projects[key];
  backdrop.src = 'assets/' + item.images[0][0];
  featured.dataset.open = key;
  featured.querySelector('strong').textContent = item.title;
  featured.querySelector('small').textContent = document.querySelector('[data-project="' + key + '"] .location').textContent;
  document.querySelector('.counter b').textContent = String(current + 1).padStart(2,'0');
  document.querySelector('.track').style.setProperty('--offset', current * 100 + '%');
}
const [previous, next] = document.querySelectorAll('.controls > button');
previous.addEventListener('click', () => cycle(-1));
next.addEventListener('click', () => cycle(1));
