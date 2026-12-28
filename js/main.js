const $=id=>document.getElementById(id), root=document.documentElement;

// Theme
const setTheme=light=>{root.classList.toggle('light',light);$('themeBtn').setAttribute('aria-label',light?'Switch to dark theme':'Switch to light theme');document.querySelector('meta[name=theme-color]').content=light?'#f4f7fd':'#050914'};
let saved;try{saved=localStorage.getItem('theme')}catch(e){}
setTheme(saved==='light');
$('themeBtn').onclick=()=>{const l=!root.classList.contains('light');setTheme(l);try{localStorage.setItem('theme',l?'light':'dark')}catch(e){}};

// Menu
const menu=open=>{$('nav').classList.toggle('open',open);$('menuBtn').setAttribute('aria-expanded',open)};
$('menuBtn').onclick=e=>{e.stopPropagation();menu(!$('nav').classList.contains('open'))};
document.addEventListener('click',()=>menu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

// Contact form
const form=$('form'), fields=['name','email','subject','message'].map($), status=$('status');
form.noValidate=true;
const check=f=>{const v=f.value.trim();const m=!v?'This field is required.':f.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?'Enter a valid email, like name@example.com.':'';$(f.id+'-e').textContent=m;f.setAttribute('aria-invalid',!!m);f.setAttribute('aria-describedby',f.id+'-e');return !m};
fields.forEach(f=>f.oninput=()=>{if(f.getAttribute('aria-invalid')==='true')check(f)});
let sending=false;
form.onsubmit=async e=>{e.preventDefault();if(sending)return;
 const bad=fields.filter(f=>!check(f));if(bad.length){bad[0].focus();return}
 const btn=form.querySelector('button');sending=true;btn.disabled=true;btn.textContent='Sending…';status.textContent='';
 try{const r=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'},signal:AbortSignal.timeout(15000)});if(!r.ok)throw 0;form.reset();status.textContent='Message sent. Thank you.'}
 catch(err){status.textContent='Your message wasn’t sent. Try again, or email me directly.'}
 sending=false;btn.disabled=false;btn.textContent='Send message'};

// Skill tabs (all panels stay visible without JavaScript)
const tabs=[...document.querySelectorAll('.tabs button')];
const pick=t=>tabs.forEach(b=>{const on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;$(b.getAttribute('aria-controls')).hidden=!on});
document.querySelector('.tabs').setAttribute('role','tablist');
tabs.forEach((b,i)=>{b.setAttribute('role','tab');$(b.getAttribute('aria-controls')).setAttribute('role','tabpanel');$(b.getAttribute('aria-controls')).setAttribute('aria-labelledby',b.id);
 b.onclick=()=>pick(b);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=tabs[(i+d+tabs.length)%tabs.length];pick(n);n.focus()}}});
pick(tabs[0]);

// Reveal on scroll and active section
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
if('IntersectionObserver' in window){root.classList.add('js');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));
 document.querySelectorAll('.rv').forEach(el=>io.observe(el));
 const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+e.target.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-40% 0px -55%'});
 document.querySelectorAll('main section').forEach(s=>spy.observe(s))}

// Hero network: runs only while visible
const cv=$('net'), g=cv.getContext('2d');let pts=[],raf=0,seen=true,mx=0,my=0;
const draw=()=>{g.clearRect(0,0,cv.width,cv.height);g.fillStyle=g.strokeStyle=getComputedStyle(root).getPropertyValue('--c');
 pts.forEach((p,i)=>{const x=p.x+mx*p.z*24,y=p.y+my*p.z*24;g.globalAlpha=.25+p.z*.5;g.fillRect(x,y,1+p.z*2,1+p.z*2);
  for(let j=i+1;j<pts.length;j++){const q=pts[j],qx=q.x+mx*q.z*24,qy=q.y+my*q.z*24,d=Math.hypot(x-qx,y-qy);if(d<120){g.globalAlpha=(1-d/120)*.28;g.beginPath();g.moveTo(x,y);g.lineTo(qx,qy);g.stroke()}}})};
const step=()=>{pts.forEach(p=>{p.x=(p.x+p.dx+cv.width)%cv.width;p.y=(p.y+p.dy+cv.height)%cv.height});draw();raf=requestAnimationFrame(step)};
const run=()=>{cancelAnimationFrame(raf);if(seen&&!document.hidden&&!still)raf=requestAnimationFrame(step)};
const size=()=>{cv.width=cv.clientWidth;cv.height=cv.clientHeight;pts=Array.from({length:innerWidth<760?28:70},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,z:Math.random(),dx:Math.random()*.3-.15,dy:Math.random()*.3-.15}));draw();run()};
new ResizeObserver(size).observe(cv);
new IntersectionObserver(([e])=>{seen=e.isIntersecting;run()}).observe(cv);
document.addEventListener('visibilitychange',run);
if(!still&&matchMedia('(pointer:fine)').matches)addEventListener('pointermove',e=>{if(!seen)return;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;$('portrait').style.translate=`${mx*8}px ${my*5}px`},{passive:true});
