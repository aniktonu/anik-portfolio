
const projects = [
  {id:'east-west-university',n:'01',title:'East West University',type:'Design',copy:'A complete university experience designed around clear navigation and accessible information.',result:'20+ responsive pages',meta:'UI Design · 2025',tags:['Figma','UI design','Prototype'],url:'https://www.figma.com/proto/1Q1DafFS5NCUIEI9d2Zt5w/EWU?node-id=1104-3192',color:'amber',story:['The university needed a large information-heavy website to feel approachable instead of overwhelming. The challenge was to create a clear path through academic, admission and campus content.','I organized the content into reusable page patterns, established a consistent visual system and connected more than twenty screens into a clickable prototype for review and handoff.']},
  {id:'medicine-reminder',n:'02',title:'Medicine Reminder',type:'Design',copy:'A friendly mobile experience for doses, prescriptions and appointments.',result:'Two complete user flows',meta:'Product Design · 2025',tags:['Mobile app','UX flows','Figma'],url:'https://www.figma.com/proto/ALvhOPexlWXodOHufHkd4r/Team-Pharma-App?node-id=2205-20640',color:'cream',story:['Medicine routines are personal and easy to get wrong. The product needed to support both quick guest access and a deeper registered-user experience without adding friction.','I mapped both user flows, designed scanning and prescription features, and built a prototype covering reminders, dosage schedules and doctor appointments.']},
  {id:'team-pharmaceuticals',n:'03',title:'Team Pharmaceuticals',type:'Development',copy:'A responsive company website built from Figma with structured, editor-friendly content.',result:'Live responsive website',meta:'WordPress Build · 2025',tags:['WordPress','CPT','SMTP'],url:'https://teampharmabd.com/',color:'red',story:['The approved Figma design needed to become a maintainable website without losing its spacing, hierarchy or responsive behavior.','I developed the site in WordPress, created structured post types for company content, configured reliable form delivery and connected newsletter sign-up tools.']},
  {id:'campaign-system',n:'04',title:'Campaign System',type:'Design',copy:'An eight-module campaign platform designed for web, tablet and mobile.',result:'8 product modules',meta:'Product Design · 2025',tags:['Web app','Dashboard','Responsive'],url:'https://www.figma.com/proto/a8qKomEq8kHVmyRClsabi6/JTI-Project?node-id=769-35210',color:'blue',story:['A complex campaign operation had to work across eight connected modules and remain usable on desktop, tablet and mobile.','I defined the system structure, designed data-heavy workflows and created responsive patterns that could scale consistently across every module.']},
  {id:'team-developers',n:'05',title:'Team Developers',type:'Development',copy:'A real estate platform with map popups, schema and performance tuning.',result:'Custom CMS + SEO',meta:'WordPress Build · 2025',tags:['WordPress','SEO','Maps'],url:'https://tdl.com.bd/',color:'cream',story:['The business needed to manage property information as structured content while helping visitors understand project locations and details quickly.','I built custom content types, added interactive map popups, implemented schema and on-page SEO, and optimized caching, files and images for performance.']},
  {id:'intellier-developers',n:'06',title:'Intellier Developers',type:'Development',copy:'An experimental Bricks build created with an MCP-connected AI agent.',result:'AI-assisted build',meta:'Development · 2025',tags:['Bricks','CSS','JavaScript'],url:'https://developers.intellier.com/',color:'amber',story:['This test project explored where an AI-assisted workflow could genuinely speed up a website build without sacrificing quality or control.','I created the design system in Bricks, wrote custom CSS and JavaScript, directed the connected agent and manually reviewed every output before it reached the site.']}
];
const roles=[
 ['JAN 2026 — NOW','Software Engineer, UI/UX','Designing websites, mobile apps and platforms in Figma, then turning approved designs into polished WordPress experiences.'],
 ['JUN 2025 — DEC 2025','Associate Software Engineer','Created scalable interfaces with components, variables and styles, and developed them with custom WordPress content structures.'],
 ['JAN 2024 — MAY 2024','Junior Software Engineer','Built a foundation in interface design, theme customization, CSS and JavaScript while supporting client projects.']
];
const label=(n,t)=>`<div class="label"><span>${t}</span><span>${n}</span></div>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function home(){
 const groups=['Design','Development'];
 return `<div class="site">
<header><a href="#top" class="logo">ANIK<sup>®</sup></a><nav><a href="#about">About</a><a href="#work">Selected work</a><a href="#experience">Experience</a></nav><div class="header-actions"><a class="cv-link" href="files/Anik-Hasan-Ahmed.pdf" target="_blank" rel="noreferrer">View CV ↗</a><a class="talk" href="#contact">Let’s talk ↗</a></div></header>
<main>
<section class="hero" id="top"><div class="hero-title"><p>Hello, I’m Anik Hasan</p><h1>I make <em>useful</em><br>digital things.</h1></div><div class="hero-foot"><p>UI/UX designer with a developer’s mind—turning rough ideas into clear interfaces, design systems and WordPress builds.</p><a href="#work" class="circle">View work<br><b>↓</b></a></div><figure class="hero-portrait"><img src="images/anik-hero.png" alt="Anik Hasan, designer and developer"></figure><i class="glow"></i></section>
<section class="section about" id="about">${label('01','Profile / About')}<div class="about-grid"><p class="statement">I bridge the gap between a good-looking screen and a product that actually <i>ships.</i></p><div class="bio"><p>Based in Bangladesh, I design responsive websites, apps and data-heavy interfaces in Figma, then bring them to life with WordPress, Bricks and custom front-end code.</p><p>My process starts with the real problem—not the screen. I like clear systems, thoughtful details and handoffs that leave no guesswork.</p><small><i></i> Available for select projects</small></div></div>
<div class="principles"><article class="skills-panel"><div class="principles-title"><span>01</span><h3>Main skills</h3></div><ul><li>Figma and design systems <small>Components, styles, variables</small></li><li>Responsive design <small>Mobile, tablet and web</small></li><li>Dashboards and data-heavy interfaces</li><li>Wireframing and prototyping</li><li>Requirements analysis and SRS writing</li><li>WordPress <small>Elementor and Bricks</small></li></ul></article><article class="values-panel"><div class="principles-title"><span>02</span><h3>Values</h3></div><ul><li>Start with the real problem, not the screen</li><li>A design system keeps a product consistent</li><li>A design only counts when it ships</li><li>Review everything, including AI output</li></ul></article></div>
<figure class="about-photo"><div class="photo-mark">✦</div><img src="images/anik-camera.png" alt="Anik Hasan taking a photograph"><figcaption><span>Field notes / 002</span><strong>OFF DUTY / ALWAYS OBSERVING</strong><span>Creative eye, developer mind</span></figcaption></figure></section>
<section class="section work" id="work"><div class="inner">${label('02','Archive / Selected work')}<div class="work-title"><h2>Things I’ve made.</h2><p>From first sketch to finished build.</p></div>
${groups.map((type,index)=>`<div class="work-group"><div class="group-title"><span>0${index+1}</span><h3>${type}</h3><p>${type==='Design'?'Interfaces shaped around real users and clear systems.':'Responsive builds made to perform in the real world.'}</p></div><div class="projects">${projects.filter(p=>p.type===type).map(p=>`<a class="project ${p.color}" href="#project/${p.id}"><div class="card-head"><span>${p.n}</span><span>${p.type}</span><span>↗</span></div><div class="visual"><div class="browser"><i></i><i></i><i></i><span>anik.work/${p.n}</span></div><strong class="visual-title">${p.title.split(' ')[0]}</strong><div class="visual-lines"><i></i><i></i><i></i></div><span class="view-cue">View project ↗</span></div><div class="card-copy"><div class="project-meta"><span>${p.meta}</span><strong>${p.result}</strong></div><h3>${p.title}</h3><p>${p.copy}</p><ul aria-label="${p.title} key skills">${p.tags.map(t=>`<li>${t}</li>`).join('')}</ul></div></a>`).join('')}</div></div>`).join('')}
</div></section>
<section class="section experience" id="experience">${label('03','History / Experience')}<div class="exp-grid"><div><h2>Work, learn,<br>repeat.</h2><p>Always curious. Always checking the final output.</p></div><div class="roles">${roles.map(r=>`<article><small>${r[0]}</small><div><h3>${r[1]}</h3><b>Intellier Limited</b><p>${r[2]}</p></div></article>`).join('')}<article><small>2013 — 2018</small><div><h3>BSc in CSSE</h3><b>American International University-Bangladesh</b></div></article></div></div></section>
</main>
<footer id="contact"><div class="footer-label"><span>04 / Contact</span><span>Have an idea?</span></div><div class="footer-title"><p>Let’s make it</p><a href="mailto:aniktonu@gmail.com">happen.<sup>↗</sup></a></div><div class="details"><div><small>Write me</small><a href="mailto:aniktonu@gmail.com">aniktonu@gmail.com</a><a href="tel:+8801319078897">+88 013 190 788 97</a></div><div><small>Find me</small><a href="https://www.linkedin.com/in/anik-ah/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://dribbble.com/aniktonu" target="_blank" rel="noreferrer">Dribbble ↗</a></div><a href="#top">Back to top ↑</a></div><p class="copy">© ${new Date().getFullYear()} Anik Hasan Ahmed · Designed with intent</p></footer></div>`;
}
function casePage(p){
 const idx=projects.findIndex(x=>x.id===p.id),next=projects[(idx+1)%projects.length],labels=['Desktop overview','Responsive screen','Interface detail'];
 return `<div class="site case-site"><header><a href="#top" class="logo">ANIK<sup>®</sup></a><a href="#work" class="case-back">← All projects</a><a class="cv-link" href="${p.url}" target="_blank" rel="noreferrer">Open project ↗</a></header><main class="case-main"><section class="case-hero"><div class="case-kicker"><span>Case study / ${p.n}</span><span>${p.meta}</span></div><h1>${p.title}</h1><div class="case-intro"><p>${p.copy}</p><strong>${p.result}</strong></div></section><div class="case-art ${p.color}"><div class="browser"><i></i><i></i><i></i><span>anik.work/${p.id}</span></div><strong>${p.title.split(' ')[0]}</strong><div><i></i><i></i><i></i></div></div><section class="case-facts"><div><small>Role / Year</small><p>${p.meta}</p></div><div><small>Outcome</small><p>${p.result}</p></div><div><small>Tools & Skills</small><ul>${p.tags.map(t=>`<li>${t}</li>`).join('')}</ul></div></section><section class="project-gallery">${label('02','Project / Gallery')}<div class="gallery-heading"><h2>Real work, up close.</h2><p>Demo image slots—replace these with final project screens whenever they are ready.</p></div><div class="gallery-grid">${labels.map((t,i)=>`<button type="button" class="gallery-item ${i===0?'gallery-wide':''}" data-gallery="${i}"><span class="gallery-demo ${p.color}"><i>${p.n} / 0${i+1}</i><strong>${p.title.split(' ')[0]}</strong><small>${t}</small></span><span class="gallery-caption"><b>${t}</b><i>View fullscreen ↗</i></span></button>`).join('')}</div></section><section class="case-story">${label('01','Project / Thinking')}<div><h2>The challenge</h2><p>${p.story[0]}</p></div><div><h2>My approach</h2><p>${p.story[1]}</p></div></section><a class="next-project" href="#project/${next.id}"><small>Next case study / ${next.n}</small><span>${next.title} →</span></a></main></div>`;
}
function render(){
 const p=projects.find(x=>location.hash===`#project/${x.id}`);
 document.getElementById('app').innerHTML=p?casePage(p):home();
 window.scrollTo(0,0);
}
function scrollToHash(){
 const id=location.hash.slice(1);
 if(!id)return;
 document.getElementById(id)?.scrollIntoView();
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]');
 if(link){
  const id=link.hash.slice(1);
  const target=id?document.getElementById(id):null;
  if(target){
   e.preventDefault();
   history.pushState(null,'',link.hash);
   target.scrollIntoView({behavior:'smooth'});
   return;
  }
 }
 const btn=e.target.closest('[data-gallery]');
 if(!btn)return;
 const p=projects.find(x=>location.hash===`#project/${x.id}`); if(!p)return;
 const i=Number(btn.dataset.gallery),labels=['Desktop overview','Responsive screen','Interface detail'];
 const overlay=document.createElement('div');overlay.className='gallery-lightbox';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label',`${p.title} ${labels[i]}`);
 overlay.innerHTML=`<button type="button" aria-label="Close image">Close ×</button><div class="lightbox-demo ${p.color}"><i>${p.n} / 0${i+1}</i><strong>${p.title}</strong><small>${labels[i]} · Demo image slot</small></div>`;
 overlay.addEventListener('click',()=>overlay.remove());overlay.querySelector('.lightbox-demo').addEventListener('click',e=>e.stopPropagation());document.body.appendChild(overlay);
});
window.addEventListener('hashchange',()=>{
 const target=location.hash.slice(1)?document.getElementById(location.hash.slice(1)):null;
 if(target){
  target.scrollIntoView();
  return;
 }
 render();
 requestAnimationFrame(scrollToHash);
});
render();
requestAnimationFrame(scrollToHash);
