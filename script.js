const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;
// Theme (persisted)
try{const t=localStorage.getItem('theme');if(t)root.dataset.theme=t}catch(e){}
$('#theme').onclick=()=>{
  const dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
  root.dataset.theme=dark?'light':'dark';
  try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}
};
// Mobile menu
$('#menu').onclick=()=>$('#links').classList.toggle('open');
$$('#links a').forEach(a=>a.onclick=()=>$('#links').classList.remove('open'));
// Scroll spy
const links=$$('#links a[href^="#"]');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});
$$('section').forEach(s=>io.observe(s));
// Skills
const skills=[['Mathematics',85],['Physics',75],['Chemistry',70],['Problem solving',80],['HTML & CSS',55],['JavaScript',45]];
$('#tech').innerHTML='<h3>Technical</h3><p style="margin-bottom:14px">Self-assessed proficiency.</p>'+skills.map(([n,v])=>`<div class="skill"><div><span>${n}</span><span>${v}%</span></div><div class="bar"><i style="width:${v}%"></i></div></div>`).join('');
// Projects
const projects=[
 {t:'Expense Tracker',c:'Web app',i:'💸',d:'Track income and expenses with filters, budget limit and category summary. Data saved in localStorage.',s:'JS · localStorage'},




 {t:'Personal Portfolio',c:'Website',i:'👤',d:'Responsive portfolio with dark/light mode, scroll navigation, project filters and a validated contact form.',s:'HTML · CSS · JS'}];
const cats=['All',...new Set(projects.map(p=>p.c))];
$('#filters').innerHTML=cats.map((c,i)=>`<button class="${i?'':'on'}" data-c="${c}">${c}</button>`).join('');
function render(c='All'){$('#plist').innerHTML=projects.filter(p=>c==='All'||p.c===c).map(p=>`<article class="card"><div class="thumb" aria-hidden="true">${p.i}</div><span class="meta">${p.s}</span><h3>${p.t}</h3><p>${p.d}</p></article>`).join('')}
$('#filters').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#filters button').forEach(x=>x.classList.toggle('on',x===b));render(b.dataset.c)};
render();
// Form validation
const rules={n:v=>v.trim().length>=2||'Please enter your name (min 2 characters).',
 e:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())||'Please enter a valid email address.',
 m:v=>v.trim().length>=10||'Message must be at least 10 characters.'};
function check(id){const f=$('#'+id),r=rules[id](f.value);f.nextElementSibling.textContent=r===true?'':r;f.setAttribute('aria-invalid',r!==true);return r===true}
Object.keys(rules).forEach(id=>$('#'+id).addEventListener('input',()=>check(id)));
$('#cf').onsubmit=e=>{e.preventDefault();const ok=Object.keys(rules).map(check).every(Boolean);$('#ok').style.display=ok?'block':'none';if(ok)e.target.reset()};
$('#yr').textContent=new Date().getFullYear();
