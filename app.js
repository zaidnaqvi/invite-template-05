'use strict';
const $=id=>document.getElementById(id);
const music=$('music'),sound=$('sound');
let opened=false;
function syncSound(){
 const playing=!music.paused;
 sound.setAttribute('aria-pressed',String(playing));sound.setAttribute('aria-label',playing?'Pause background music':'Play background music');
 $('soundLabel').textContent=playing?'Sound on':'Sound off';
}
function playMusic(){const p=music.play();if(p?.catch)p.catch(syncSound);syncSound();}
music.addEventListener('play',syncSound);music.addEventListener('pause',syncSound);music.addEventListener('error',syncSound);
sound.addEventListener('click',()=>music.paused?playMusic():music.pause());
$('open').addEventListener('click',()=>{
 if(opened)return;opened=true;playMusic();
 $('mosaic').classList.add('assembled');
 $('cover').classList.add('assembling');
 document.body.classList.remove('sealed');$('main').inert=false;$('main').removeAttribute('aria-hidden');window.scrollTo(0,0);
 setTimeout(()=>{$('cover').classList.add('finished');$('cover').setAttribute('aria-hidden','true');const h=$('hero').querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true});},matchMedia('(prefers-reduced-motion:reduce)').matches?80:1820);
});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));
const events={
 majlis:{title:'Majlis-e-Imam Hussain (A.S.)',date:'Friday, 19 February 2027',time:'InshaAllah · 8:00 PM',venue:'Rose Garden Hall, Rajkot',query:'Rose Garden Hall Rajkot',start:'20270219T143000Z',end:'20270219T163000Z',angle:-64},
 nikah:{title:'Nikah',date:'Saturday, 20 February 2027',time:'InshaAllah · 7:00 PM',venue:'Pearl Banquet, Rajkot',query:'Pearl Banquet Rajkot',start:'20270220T133000Z',end:'20270220T153000Z',angle:64}
};
let active='nikah';
function chooseEvent(key){
 const event=events[key];if(!event)return;
 active=key;$('needle').style.transform='rotate('+event.angle+'deg)';
 document.querySelectorAll('[data-event]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.event===key)));
 $('eventDetails').classList.remove('switching');void $('eventDetails').offsetWidth;$('eventDetails').classList.add('switching');
 $('eventDate').textContent=event.date;$('eventTitle').textContent=event.title;$('eventTime').textContent=event.time;$('eventVenue').textContent=event.venue;
 $('directions').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(event.query);
}
document.querySelectorAll('[data-event]').forEach(b=>b.addEventListener('click',()=>chooseEvent(b.dataset.event)));
const nikahTime=new Date('2027-02-20T19:00:00+05:30').getTime();
function countdown(){const v=Math.max(0,nikahTime-Date.now());[Math.floor(v/86400000),Math.floor(v/3600000)%24,Math.floor(v/60000)%60,Math.floor(v/1000)%60].forEach((n,i)=>$(['days','hours','minutes','seconds'][i]).textContent=String(n).padStart(2,'0'));}
countdown();setInterval(countdown,1000);
function saveBlob(blob,name){const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);}
function icsEscape(s){return s.replace(/\\/g,'\\\\').replace(/,/g,'\\,').replace(/;/g,'\\;').replace(/\n/g,'\\n');}
$('calendar').addEventListener('click',()=>{
 const e=events[active];const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
 const title=active==='nikah'?'Aarif & Sana — Nikah':e.title;
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//The Mosaic of Duas//Nikah Invitation//EN','BEGIN:VEVENT','UID:'+active+'-aarif-sana-2027@mosaic','DTSTAMP:'+stamp,'DTSTART:'+e.start,'DTEND:'+e.end,'SUMMARY:'+icsEscape(title),'LOCATION:'+icsEscape(e.venue),'END:VEVENT','END:VCALENDAR'];
 saveBlob(new Blob([lines.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}),active+'.ics');
});
$('saveKeepsake').addEventListener('click',async()=>{
 const button=$('saveKeepsake');button.disabled=true;button.textContent='Preparing…';
 try{
   const img=new Image();img.src='assets/mosaic.webp';await img.decode();if(document.fonts)await document.fonts.ready;
   const c=document.createElement('canvas');c.width=1080;c.height=1920;const ctx=c.getContext('2d');
   const g=ctx.createLinearGradient(0,0,1080,1920);g.addColorStop(0,'#263c37');g.addColorStop(1,'#171f21');ctx.fillStyle=g;ctx.fillRect(0,0,1080,1920);
   ctx.strokeStyle='#d9b57b';ctx.lineWidth=2;ctx.strokeRect(31,31,1018,1858);ctx.strokeStyle='#d9b57b70';ctx.strokeRect(49,49,982,1822);
   const sz=916;ctx.drawImage(img,(1080-sz)/2,170,sz,sz);
   ctx.strokeStyle='#e3b980';ctx.lineWidth=5;ctx.strokeRect(82,170,916,916);
   ctx.textAlign='center';ctx.fillStyle='#dfbe86';ctx.font='600 34px Jost, Arial';ctx.fillText('THE NIKAH OF',540,1227);
   ctx.fillStyle='#fff2d7';ctx.font='126px "Libre Caslon Display", Georgia';ctx.fillText('Aarif & Sana',540,1373);
   ctx.fillStyle='#dfbe86';ctx.font='57px "Libre Caslon Display", Georgia';ctx.fillText('20 February 2027',540,1481);
   ctx.fillStyle='#f4e8d0';ctx.font='38px Jost, Arial';ctx.fillText('Saturday · 7:00 PM',540,1560);ctx.fillText('Pearl Banquet, Rajkot',540,1622);
   ctx.fillStyle='#dfbe86';ctx.font='46px Georgia';ctx.fillText('✳',540,1750);
   const blob=await new Promise(resolve=>c.toBlob(resolve,'image/png'));if(!blob)throw Error('Image unavailable');
   saveBlob(blob,'Aarif_Sana_Nikah_Keepsake.png');$('status').textContent='Keepsake image downloaded.';button.textContent='Save a keepsake';
 }catch(e){$('status').textContent='Keepsake could not be generated in this browser.';button.textContent='Try saving again';}
 finally{button.disabled=false;}
});
$('share').addEventListener('click',async()=>{
 try{
 const data={title:'Aarif & Sana — The Mosaic of Duas',text:'You are invited to celebrate our Nikah.',url:location.href};
 if(navigator.share){await navigator.share(data);}
 else if(navigator.clipboard&&location.protocol!=='file:'){await navigator.clipboard.writeText(location.href);$('share').textContent='Link copied';setTimeout(()=>$('share').textContent='Share invitation',2300);}
 else {$('share').textContent='Copy the page address';$('status').textContent='Please copy the invitation address from your browser.';}
 }catch(e){if(e.name!=='AbortError')$('share').textContent='Copy the page address';}
});
syncSound();
