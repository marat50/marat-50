(()=>{
const hero=document.querySelector('.hero');
const audio=document.querySelector('#song'),control=document.querySelector('#music');
if(audio&&control){audio.addEventListener('play',()=>control.classList.add('playing'));audio.addEventListener('pause',()=>control.classList.remove('playing'));hero?.querySelector('a')?.addEventListener('click',()=>{if(audio.paused)audio.play().then(()=>control.textContent='Ⅱ').catch(()=>{});});}
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
if(hero){for(let i=0;i<45;i++){const dot=document.createElement('i');dot.className='spark';dot.setAttribute('aria-hidden','true');dot.style.left=(5+Math.random()*90)+'%';dot.style.top=(5+Math.random()*90)+'%';dot.style.setProperty('--delay',(-Math.random()*8)+'s');dot.style.setProperty('--duration',(5+Math.random()*6)+'s');dot.style.setProperty('--size',(2+Math.random()*4)+'px');hero.append(dot);}}
if(!('IntersectionObserver' in window))return;
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add(e.target.matches('section')?'section-in':'motion-in');observer.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('main section:not(.hero)').forEach(section=>{observer.observe(section);Array.from(section.children).filter(el=>!el.matches('iframe')).forEach((el,i)=>{el.classList.add('motion-item');el.style.setProperty('--stagger',Math.min(i*150,450)+'ms');observer.observe(el);});});
document.documentElement.classList.add('motion-ready');
})();
document.querySelector('.hero a').addEventListener('click', () => {
    const audio = document.getElementById('song');
    audio.play().catch(console.error);
});