// Scroll progress
const progress = document.getElementById('progress');
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight);
  progress.style.width = (scrolled * 100) + '%';
  // header elevate
  const header = document.querySelector('.site-header');
  header.classList.toggle('elevated', window.scrollY > 8);
});

// IntersectionObserver reveal + stagger
const io = new IntersectionObserver((entries)=>{
  entries.forEach((e)=>{
    if(e.isIntersecting){
      e.target.classList.add('revealed');
      io.unobserve(e.target);
    }
  });
},{threshold:0.15});

document.querySelectorAll('.reveal, .card, .pack, .news-card').forEach(el=>io.observe(el));

// Stagger inside containers
document.querySelectorAll('[data-stagger]').forEach(group=>{
  [...group.children].forEach((child,i)=>{
    child.style.setProperty('--i', i);
    child.classList.add('reveal');
  });
});

// Parallax blobs in hero
const blobs = document.querySelectorAll('[data-parallax]');
window.addEventListener('scroll', ()=>{
  const y = window.scrollY;
  blobs.forEach(b=>{
    const speed = parseFloat(b.dataset.speed || '0.2');
    b.style.transform = `translate3d(0, ${y * speed * 0.2}px, 0)`;
  });
},{passive:true});

// Sticky split: swap panels on scroll (simple pin effect)
const swapRoot = document.querySelector('[data-swap]');
if(swapRoot){
  const panels = [...swapRoot.querySelectorAll('.panel')];
  panels.forEach(p => io.observe(p));
}

// Magnetic buttons
document.querySelectorAll('.magnetic').forEach(btn=>{
  btn.addEventListener('mousemove',(e)=>{
    const r = btn.getBoundingClientRect();
    const relX = e.clientX - r.left - r.width/2;
    const relY = e.clientY - r.top - r.height/2;
    btn.style.transform = `translate(${relX*0.1}px, ${relY*0.1}px)`;
  });
  btn.addEventListener('mouseleave',()=> btn.style.transform = 'translate(0,0)');
});

// Tilt cards by cursor
document.querySelectorAll('.tilt').forEach(card=>{
  const max = 6;
  card.addEventListener('mousemove',(e)=>{
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left)/r.width - .5;
    const y = (e.clientY - r.top)/r.height - .5;
    card.style.transform = `rotateX(${(-y*max)}deg) rotateY(${(x*max)}deg)`;
  });
  card.addEventListener('mouseleave',()=>{
    card.style.transform = 'rotateX(0) rotateY(0)';
  });
});

// Mask reveal for news cards
document.querySelectorAll('.news-card').forEach(n=>{
  n.classList.add('reveal');
});

// prefers-reduced-motion
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce){
  // disable parallax/tilt/magnetic for accessibility
  blobs.forEach(b=> b.style.transform = 'none');
  document.querySelectorAll('.tilt, .magnetic').forEach(el=> el.style.transform='none');
}
