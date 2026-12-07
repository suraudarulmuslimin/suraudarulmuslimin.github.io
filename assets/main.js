document.getElementById('yr').textContent=new Date().getFullYear();
const nav=document.getElementById('nav');
const onScroll=()=>nav.classList.toggle('scrolled',scrollY>40||document.body.classList.contains('subpage'));
addEventListener('scroll',onScroll);onScroll();
const lb=document.getElementById('lb'),lbImg=document.getElementById('lbImg');
function openLb(src){lbImg.src=src;lb.classList.add('open')}
addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('open')});

// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.documentElement.classList.add('anim');
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
setTimeout(()=>document.querySelectorAll('.rv').forEach(el=>el.classList.add('in')),2500); // fail-safe

// bar kemajuan sumbangan
const bar=document.getElementById('bar');
if(bar)new IntersectionObserver(([e],o)=>{if(e.isIntersecting){bar.style.width=bar.dataset.pct+'%';o.disconnect()}}).observe(bar);
