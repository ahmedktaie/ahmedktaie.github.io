const projects = {
  diriyah: {title:"Diriyah", location:"Saudi Arabia · Precast concrete", images:[["diriyah.webp","Aerial view of the Diriyah development"],["diriyah-night.webp","Diriyah development at night"]], summary:"The structural system uses precast concrete columns with corbels supporting precast band beams. Depending on the span, the floor system uses hollow-core slabs or double tees. Some areas incorporate precast U-section beams and planted precast columns.", scope:["Design of precast band beams.","Beam typing on floor framing plans based on design requirements.","General connection details between structural elements."]},
  mosque: {title:"Al-Jahra Mosque",location:"Kuwait · Prestressed concrete",images:[["mosque.webp","Mosque exterior"],["mosque-beam-model.webp","Precast beam and slab connection model"],["mosque-beam-detail.webp","Prestressed I-beam section and detailing"]],summary:"The mosque uses a hybrid structural system of cast-in-situ columns, beams and walls, with hollow-core slabs resting on beam ledges. A 21 m clear span was achieved using four precast prestressed I-beams with 28 strands, supported on 1 m × 1 m cast-in-situ concrete columns with corbels.",scope:["Hybrid precast and cast-in-situ concrete system.","Long-span prestressed precast beams.","Two of the precast beams also support part of the cast-in-situ dome."],note:"21 m clear span · Four precast prestressed I-beams"},
  flagler:{title:"South Flagler House",location:"West Palm Beach, Florida, USA · Precast cladding",images:[["flagler.webp","Waterfront residential towers"],["flagler-evening.webp","South Flagler House at sunset"]],summary:"A mixed-use development comprising 109 residential units, resort-quality amenities, co-working space and retail, located on the waterfront at the southern edge of West Palm Beach’s arts district.",scope:["Structural analysis and design of the precast concrete cladding panels.","Precast exterior panels forming the outside skin of both tower buildings."]},
  teamlab:{title:"teamLab Phenomena",location:"Abu Dhabi, UAE · Complex geometry",images:[["teamlab.webp","Exterior of teamLab Phenomena"],["teamlab-exterior.webp","Architectural form and waterfront setting"],["teamlab-rhino.webp","3D Rhino model of the complex surface geometry"],["teamlab-panels.webp","Cladding panel analysis and computational workflow"]],summary:"Located in the Saadiyat Cultural District alongside major cultural landmarks, teamLab Phenomena combines complex organic geometry with a distinctive architectural experience. Computational design tools were essential to the structural analysis of more than 1,000 complex-geometry cladding panels.",scope:["Structural analysis of GFRC (glass fiber reinforced concrete) wall cladding.","Structural analysis of GRP (glass reinforced polymer) roof cladding panels.","Use of structural and computational design workflows to handle complex panel geometries."],note:"1,000+ complex-geometry cladding panels"},
  palm:{title:"Palm Jebel Ali Beach",location:"Dubai, UAE · Computational design",images:[["palm.webp","Beach development architectural rendering"],["palm-map.webp","Palm Jebel Ali context and masterplan"],["palm-rhino.webp","Rhino geometric model"],["palm-grasshopper.webp","Grasshopper computational model"],["palm-etabs.webp","ETABS structural analysis model"]],summary:"The beach development combines architectural forms with complex geometry. Computational methods facilitate the transfer of architectural geometry into structural workflows and improve communication between design disciplines.",scope:["Computational workflows for complex architectural geometry.","Rhino and Grasshopper modeling.","ETABS structural analysis model development."]},
  area56:{title:"Area 56",location:"Dubai, UAE · Structural coordination",images:[["area-56-rvt.webp","Revit model of the circular structure"],["area-56-etabs.webp","ETABS structural analysis model"],["area-56-envelope.webp","Building-envelope geometry"]],summary:"A cost-driven project characterized by complex circular geometry, requiring careful structural and analytical consideration. The design required substantial detail and extensive coordination with Architecture and MEP teams for integration and constructability.",scope:["Detailed structural analysis and design of complex circular geometry.","Multidisciplinary coordination with architecture and MEP teams.","Enhanced verification and rigorous engineering judgment due to the facility’s highest-risk classification."],note:"Complex geometry · Revit & ETABS · Multidisciplinary coordination"}
};
const menu = document.querySelector('.menu-toggle'), nav = document.querySelector('#site-nav');
const dialog=document.querySelector('#project-dialog'), content=document.querySelector('#dialog-content');
let project=null, slide=0, trigger=null;
function setSlide(i){slide=(i+project.images.length)%project.images.length;const [src,caption]=project.images[slide];const img=content.querySelector('.gallery-main img');img.src='assets/'+src;img.alt=caption;content.querySelector('.gallery-caption').textContent=caption;content.querySelectorAll('.gallery-thumbs button').forEach((button,j)=>{button.classList.toggle('current',j===slide);button.setAttribute('aria-pressed',String(j===slide))})}
function openProject(id,el){project=projects[id];if(!project)return;trigger=el;slide=0;const [src,caption]=project.images[0];content.innerHTML='<div class="dialog-hero"><div class="gallery-main"><img src="assets/'+src+'" alt="'+caption+'"><div class="gallery-nav"><button type="button" aria-label="Previous image">‹</button><button type="button" aria-label="Next image">›</button></div></div><p class="gallery-caption" aria-live="polite">'+caption+'</p><div class="gallery-thumbs">'+project.images.map(([src,cap],i)=>'<button type="button" aria-pressed="'+(i===0)+'" class="'+(i===0?'current':'')+'" aria-label="'+cap+'" data-slide="'+i+'"><img src="assets/'+src+'" alt=""></button>').join('')+'</div></div><div class="detail-copy"><p class="location">'+project.location+'</p><h2 id="dialog-title">'+project.title+'</h2><p>'+project.summary+'</p><h3>Engineering scope</h3><ul>'+project.scope.map(s=>'<li>'+s+'</li>').join('')+'</ul>'+(project.note?'<p class="detail-note">'+project.note+'</p>':'')+'</div>';
 const [prev,next]=content.querySelectorAll('.gallery-nav button');prev.addEventListener('click',()=>setSlide(slide-1));next.addEventListener('click',()=>setSlide(slide+1));content.querySelectorAll('[data-slide]').forEach(b=>b.addEventListener('click',()=>setSlide(Number(b.dataset.slide))));dialog.showModal();document.body.style.overflow='hidden';dialog.querySelector('.dialog-close').focus();dialog.scrollTop=0;
}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openProject(b.dataset.open,b)));
const cards = [...document.querySelectorAll(".project-card")];
cards.forEach(card=>{const b=card.querySelector('.project-image');b.addEventListener('click',()=>openProject(card.dataset.project,b))});
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>{document.body.style.overflow='';trigger?.focus()});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();setSlide(slide-1)}if(e.key==='ArrowRight'){e.preventDefault();setSlide(slide+1)}});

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

const filters = [...document.querySelectorAll('.filter')];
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
