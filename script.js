(function() {
'use strict';

/* ── CURSOR ── */
const dot  = document.getElementById('cur-dot');
const ring = document.getElementById('cur-ring');
let mx=0,my=0,rx=0,ry=0;

document.addEventListener('mousemove', e => {
  mx=e.clientX; my=e.clientY;
  dot.style.left=mx+'px'; dot.style.top=my+'px';
});
(function animRing(){
  rx+=(mx-rx)*.09; ry+=(my-ry)*.09;
  ring.style.left=rx+'px'; ring.style.top=ry+'px';
  requestAnimationFrame(animRing);
})();

document.querySelectorAll('a,button,.bt,input,select,textarea').forEach(el=>{
  el.addEventListener('mouseenter',()=>document.body.classList.add('hovering'));
  el.addEventListener('mouseleave',()=>document.body.classList.remove('hovering'));
});
document.addEventListener('mousedown',()=>document.body.classList.add('clicking'));
document.addEventListener('mouseup',  ()=>document.body.classList.remove('clicking'));

/* ── NAVBAR ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll',()=>{
  navbar.classList.toggle('scrolled', window.scrollY > 60);
},{passive:true});

/* ── MOBILE MENU ── */
const burger = document.getElementById('navBurger');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

if(burger){
  burger.addEventListener('click',()=>{
    menuOpen=!menuOpen;
    mobileMenu.classList.toggle('open',menuOpen);
    const s=burger.querySelectorAll('span');
    s[0].style.transform=menuOpen?'rotate(45deg) translate(4px,4px)':'';
    s[1].style.transform=menuOpen?'rotate(-45deg) translate(4px,-4px)':'';
  });
  document.querySelectorAll('.mm-link').forEach(l=>{
    l.addEventListener('click',()=>{
      menuOpen=false; mobileMenu.classList.remove('open');
      burger.querySelectorAll('span').forEach(s=>s.style.transform='');
    });
  });
}

/* ── SCROLL REVEAL ── */
const revEls = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver((entries)=>{
  entries.forEach((entry,i)=>{
    if(entry.isIntersecting){
      const delay = parseFloat(entry.target.style.getPropertyValue('--rd')||0)*1000 || (i%5)*90;
      setTimeout(()=>entry.target.classList.add('in'), delay);
      obs.unobserve(entry.target);
    }
  });
},{threshold:0.08, rootMargin:'0px 0px -60px 0px'});
revEls.forEach(el=>obs.observe(el));

/* ── HERO PARALLAX (muy sutil) ── */
const heroImg = document.querySelector('.hero-img');
window.addEventListener('scroll',()=>{
  if(heroImg && window.innerWidth>900){
    const y = window.scrollY * .15;
    heroImg.style.transform=`translateY(${y}px) scale(1.03)`;
  }
},{passive:true});

/* ── FORM ── */
const form = document.getElementById('resForm');
if(form){
  // Label focus effect
  form.querySelectorAll('input,select,textarea').forEach(inp=>{
    const label=inp.closest('.rf-group')?.querySelector('label');
    inp.addEventListener('focus',()=>{ if(label) label.classList.add('focused'); });
    inp.addEventListener('blur', ()=>{ if(label) label.classList.remove('focused'); });
  });

  form.addEventListener('submit',e=>{
    e.preventDefault();
    const btn=form.querySelector('.bs-text');
    const orig=btn.textContent;
    btn.textContent='Consulta confirmada ✓';
    form.querySelector('.btn-submit').style.background='#7a9e7e';
    setTimeout(()=>{
      btn.textContent=orig;
      form.querySelector('.btn-submit').style.background='';
      form.reset();
    },3500);
  });
}

/* ── SMOOTH ANCHORS ── */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const target=document.querySelector(a.getAttribute('href'));
    if(target){
      e.preventDefault();
      window.scrollTo({top:target.getBoundingClientRect().top+window.scrollY-80,behavior:'smooth'});
    }
  });
});

})();
