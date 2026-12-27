const song = document.getElementById('song');
const music = document.getElementById('music');

if (song && music) {
    music.onclick = async () => {
        if (!song.paused) {
            song.pause();
            music.textContent = '♫';
            return;
        }

        try {
            await song.play();
            music.textContent = 'Ⅱ';
        } catch {
            alert('Музыка жүктелмеді');
        }
    };
}
const calendar=document.querySelector('#calendar');['Дс','Сс','Ср','Бс','Жм','Сб','Жс',...Array.from({length:28},(_,i)=>i+1)].forEach(n=>{const d=document.createElement('div');d.textContent=n;if(n===5)d.className='selected';calendar.append(d)});function tick(){let s=Math.max(0,Math.floor((new Date('2027-02-05T19:00:00+05:00')-Date.now())/1000));const values=[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60];document.querySelector('#count').innerHTML=values.map((v,i)=>`<div><strong>${String(v).padStart(2,'0')}</strong><small>${['күн','сағат','минут','секунд'][i]}</small></div>`).join('')}tick();setInterval(tick,1000);if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('section:not(.hero)').forEach(s=>{s.classList.add('reveal');io.observe(s)})}

const RSVP_URL = 'https://script.google.com/macros/s/AKfycbzB0957Q_y5RRrLEgVgF9szk_Pgok-oxAsWFgrb3W3ioSBBUxHFkxviCptfnPkwY33B/exec';
const form = document.querySelector('#rsvp-form'), statusText = document.querySelector('#rsvp-status'), submit = form.querySelector('button');
let pending = null, timeout;
form.addEventListener('submit', e => {
 e.preventDefault();
 if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(RSVP_URL)) {statusText.textContent='Google Sheets әлі қосылмаған.';return;}
 pending = crypto.randomUUID();
 const data = new FormData(form); data.set('requestId',pending);
 const post = document.createElement('form'); post.method='POST';post.action=RSVP_URL;post.target='rsvp-target';post.hidden=true;
 for(const [key,value] of data){const input=document.createElement('input');input.name=key;input.value=value;post.append(input);}
 document.body.append(post);submit.disabled=true;statusText.textContent='Жіберілуде…';post.submit();post.remove();
 timeout=setTimeout(()=>{pending=null;submit.disabled=false;statusText.textContent='Жауап расталмады. Қайта жібермес бұрын ұйымдастырушыға хабарласыңыз.';},30000);
});
window.addEventListener('message',e=>{
 if(!/^https:\/\/([a-z0-9-]+\.)?googleusercontent\.com$/.test(e.origin)&&e.origin!=='https://script.google.com')return;
 if(!pending||e.data?.requestId!==pending)return;
 clearTimeout(timeout);pending=null;submit.disabled=false;
 if(e.data.ok){form.reset();statusText.textContent='Рақмет! Жауабыңыз қабылданды.';}else{statusText.textContent='Қате орын алды. Қайта көріңіз.';}
});
