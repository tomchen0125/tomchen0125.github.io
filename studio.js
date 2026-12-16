const model=document.querySelector('#model'),render=model.src,buttons=document.querySelectorAll('button')
buttons.forEach((b,i)=>b.onclick=()=>{model.src=i?render:'assets/forest-character-sketch.webp';model.alt=i?'Orange character with oversized ears beneath a tree':'Pencil sketch of a character with pointed ears';buttons.forEach(t=>t.setAttribute('aria-pressed',t===b))})
const links=[...document.querySelectorAll('nav a')],sections=[...document.querySelectorAll('section:not(#resume)')]
function track(){const current=innerHeight+scrollY>=document.documentElement.scrollHeight-2?4:Math.max(0,sections.findLastIndex(s=>s.getBoundingClientRect().top<105));links.forEach((a,i)=>i===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))}
addEventListener('scroll',track,{passive:true});track()
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');observer.unobserve(e.target)}}),{rootMargin:'50px'});document.querySelectorAll('.enter').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('waiting');observer.observe(el)}})}

const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const hero=document.querySelector('#campaigns .feature'),disc=document.querySelector('.record')
let frame=0
function animate(){
 frame=0
 const h=innerHeight,top=hero.offsetTop+hero.offsetParent.getBoundingClientRect().top,y=disc.getBoundingClientRect().top
 const clamp=n=>Math.min(1,Math.max(0,n))
 const t=reduce.matches?1:clamp((Math.min(690,h*.85)-top)/Math.max(180,Math.min(690,h*.85)-125))
 const smooth=t*t*(3-2*t)
 hero.style.setProperty('--zoom',.90+.10*smooth)
 hero.style.setProperty('--crop',1.12-.12*smooth)
 disc.style.setProperty('--spin',(reduce.matches?0:clamp((h-y)/h)*135)+'deg')
}
function schedule(){if(!frame)frame=requestAnimationFrame(animate)}
addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',schedule)
reduce.addEventListener('change',schedule)
document.querySelector('details').addEventListener('toggle',schedule)
animate()
