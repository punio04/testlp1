document.addEventListener("DOMContentLoaded",()=>{document.querySelector(".paint-bg")?.classList.add("is-on");});
const paintSequence = [
  '.pt-1','.pt-2','.sp-3','.sp-1',
  '.pl-1','.pr-1','.pl-2','.pr-2',
  '.pl-3','.pr-3','.sp-2',
  '.f1','.f2','.f3','.f4','.f5'
];

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduceMotion) {
  document.querySelectorAll('.paint,.splash,.floor,.content-in').forEach(el=>el.classList.add('is-on'));
} else {
  paintSequence.forEach((sel,i)=>{
    const el=document.querySelector(sel);
    if (!el) return;
    setTimeout(()=>el.classList.add('is-on'), 80 + i*115);
  });

  document.querySelectorAll('.content-in').forEach((el,i)=>{
    setTimeout(()=>el.classList.add('is-on'), 380 + i*145);
  });
}

const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));
