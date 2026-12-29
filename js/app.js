/* Audio Ally: search, player, beat maker, game, stage mode and profiles. No libraries. */
(()=>{
'use strict';
const $=i=>document.getElementById(i), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const mmss=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

/* ---------- Icons ---------- */
const st=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const fl=d=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${d}</svg>`;
const I={
 play:fl('<path d="M7 4.5v15a1 1 0 0 0 1.5.8l12-7.5a1 1 0 0 0 0-1.6l-12-7.5A1 1 0 0 0 7 4.5z"/>'),
 pause:fl('<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>'),
 next:fl('<path d="M4 4.5v15L16 12zM17 4.5h3v15h-3z"/>'),prev:fl('<path d="M20 4.5v15L8 12zM4 4.5h3v15H4z"/>'),
 shuffle:st('<path d="M2 6h4l10 12h5M2 18h4l3-3.6M13 9.6 16 6h5M18 3l3 3-3 3M18 15l3 3-3 3"/>'),
 repeat:st('<path d="M12 12c-2-3-3.500-4.500-6-4.500a4.500 4.500 0 0 0 0 9c2.500 0 4-1.500 6-4.500s3.500-4.500 6-4.500a4.500 4.500 0 1 1-4 6.500"/>'),
 share:st('<circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.700 10.500 6.600-4M8.700 13.500l6.600 4"/>'),
 plus:st('<circle cx="12" cy="12" r="9.500"/><path d="M12 7v10M7 12h10"/>'),check:st('<circle cx="12" cy="12" r="9.500"/><path d="m7.500 12.300 3 3 6-6.300"/>'),
 back:st('<path d="m15 4-8 8 8 8"/>'),down:st('<path d="m4 9 8 8 8-8"/>'),list:st('<path d="M4 6h16M4 12h16M4 18h9"/>'),
 bolt:fl('<path d="M14 1 4 14h7l-1 9 10-13h-7z"/>'),heart:fl('<path d="M12 21S2 14.500 2 8a5.300 5.300 0 0 1 10-2.500A5.300 5.300 0 0 1 22 8c0 6.500-10 13-10 13z"/>'),
 clock:st('<path d="M3 12a9 9 0 1 0 3-6.700L3 8M3 3v5h5M12 7v5l3.500 2"/>'),
 cloud:st('<path d="M7 19a5 5 0 0 1-.6-10 6 6 0 0 1 11.400 1.300A4.400 4.400 0 0 1 17.500 19M12 21v-9M8.500 15 12 11.500l3.500 3.500"/>'),
 gear:st('<circle cx="12" cy="12" r="3.500"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'),
 dots:fl('<circle cx="5" cy="12" r="2.200"/><circle cx="12" cy="12" r="2.200"/><circle cx="19" cy="12" r="2.200"/>'),game:st('<rect x="2" y="6" width="20" height="12" rx="6"/><path d="M8 9.500v5M5.500 12h5M15.500 11h.01M18 13.500h.01"/>'),rain:st('<path d="M7 15a4.500 4.500 0 0 1-.4-9 6 6 0 0 1 11.200 1.500A3.800 3.800 0 0 1 17.500 15M8 18l-1 3M12.500 18l-1 3M17 18l-1 3"/>'),pads:fl('<path d="M3 3h5v5H3zM10 3h4v5h-4zM16 3h5v5h-5zM3 10h5v4H3zM10 10h4v4h-4zM16 10h5v4h-5zM3 16h5v5H3zM10 16h4v5h-4zM16 16h5v5h-5z"/>'),full:st('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),up:st('<path d="m5 15 7-7 7 7"/>'),user:st('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>'),
 out:st('<path d="M14 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8M10 12h11M17 8l4 4-4 4"/>'),
 disc:st('<circle cx="12" cy="12" r="9.500"/><circle cx="12" cy="12" r="3"/><path d="M6 12a6 6 0 0 1 6-6"/>'),fx:st('<path d="M5 3v8M5 15v6M12 3v3M12 10v11M19 3v11M19 18v3M2.500 13h5M9.500 8h5M16.500 16h5"/>'),spark:fl('<path d="M12 2l2.600 7.400L22 12l-7.400 2.600L12 22l-2.600-7.400L2 12l7.400-2.600z"/>'),grid:fl('<path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/>'),bars:fl('<path d="M3 12h4v9H3zM10 4h4v17h-4zM17 9h4v12h-4z"/>'),pen:st('<path d="m4 20 1-5L16 4l4 4L9 19z"/>'),
 x:st('<path d="m5 5 14 14M19 5 5 19"/>')};
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=I[e.dataset.i]);

/* ---------- Cover art, drawn in code: [sky, far, near, accent, light] ---------- */
let gid=0;
const BW=['#8b8b8b','#565656','#161616','#cfcfcf','#f3f3f3'];
const scenes={
 hills:(a,b,c,d,e)=>`<circle cx="138" cy="62" r="30" fill="${d}"/><path d="M0 118C34 78 60 82 92 108S158 88 200 104V200H0z" fill="${b}"/><path d="M0 150C40 112 78 122 108 146S168 134 200 126V200H0z" fill="${c}"/><path d="M0 178c60-22 130-18 200-6v28H0z" fill="${b}"/><g stroke="${e}" stroke-width="2" stroke-linecap="round" opacity=".8">${[...Array(22)].map((_,i)=>{const x=(i*47)%210,y=(i*71)%170;return`<path d="M${x} ${y}l-6 19"/>`}).join('')}</g>`,
 tram:(a,b,c,d,e)=>`<path d="M0 80h24V54h30v30h16V38h32v42h38V58h28v26h32v116H0z" fill="${b}"/><path d="M0 34 200 14M100 24v30" stroke="${c}" stroke-width="2"/><path d="M58 200 82 172h36l24 28z" fill="${c}"/><rect x="58" y="54" width="84" height="122" rx="16" fill="${d}"/><path d="M100 54h26a16 16 0 0 1 16 16v90a16 16 0 0 1-16 16h-26z" fill="${c}" opacity=".22"/><rect x="67" y="74" width="66" height="44" rx="7" fill="${c}"/><path d="m74 112 22-32h14l-22 32z" fill="${e}" opacity=".45"/><rect x="80" y="60" width="40" height="9" rx="3" fill="${e}"/><circle cx="76" cy="146" r="9" fill="${e}"/><circle cx="124" cy="146" r="9" fill="${e}"/>`,
 comet:(a,b,c,d,e)=>`<circle cx="36" cy="196" r="98" fill="${b}"/><path d="M36 98a98 98 0 0 1 98 98H92A98 98 0 0 0 36 98z" fill="${c}" opacity=".55"/><path d="M200 8C160 30 128 58 104 96l18 14C140 74 166 40 200 8z" fill="${e}" opacity=".55"/><path d="M200 0C156 34 130 60 110 94l8 8C140 66 168 32 200 0z" fill="${e}"/><circle cx="111" cy="102" r="15" fill="${d}"/><g fill="${e}">${[[22,30],[60,62],[90,20],[176,92],[160,150],[186,176],[40,84],[130,14]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${1.4+i%3*.7}"/>`).join('')}</g>`,
 iron:(a,b,c,d,e)=>`<path d="M-10 176 210 24" stroke="${e}" stroke-width="13"/><circle cx="100" cy="100" r="74" fill="${c}"/><circle cx="100" cy="100" r="60" fill="${b}"/><path d="M100 26a74 74 0 0 1 74 74h-14a60 60 0 0 0-60-60z" fill="${e}" opacity=".35"/><circle cx="100" cy="100" r="40" fill="${c}"/><circle cx="100" cy="100" r="24" fill="${d}"/><circle cx="100" cy="100" r="9" fill="${e}"/>`,
 wave:(a,b,c,d,e)=>[26,58,96,140,84,120,60,34].map((h,i)=>`<rect x="${20+i*21}" y="${100-h/2}" width="13" height="${h}" rx="6.500" fill="${i%3?e:d}"/>`).join('')};
const art=(k,p,v,cls='')=>{const g='g'+gid++;return`<svg class="${cls}" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${g}" x2="0" y2="1"><stop stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient></defs><rect width="200" height="200" fill="url(#${g})"/><g${v?' transform="matrix(-1.250 0 0 1.250 225 -30)"':''}>${scenes[k](...p)}</g></svg>`};

/* Stage portraits for the sample artists: one figure, four looks, lit from the left */
const FIG=[
 {h:'<path fill-rule="evenodd" d="M72 84C66 40 82 32 101 32s36 8 30 52l-8 24H80zM85 68c0 16 7 25 16 25s16-9 16-25-6-22-16-22-16 6-16 22z"/>',sh:1},
 {h:'<path d="M80 66c-4-30 8-38 21-38 14 0 27 8 23 42l4 34-14 4c6-16 4-34-2-50-10 2-20 0-26-6-4 16-4 38 0 56l-12-4z"/>',lip:1},
 {h:'<path d="M82 60c-2-24 8-28 19-28s22 5 19 28c-6-8-12-10-19-10s-14 2-19 10z"/>',ph:1,sh:1},
 {h:'<path d="M81 56c0-20 9-27 21-27s20 7 20 27c-12-5-28-5-41 0z"/><path d="M62 57c14-8 32-8 44-3l-4 5c-14-3-28-2-40-2z"/>',beard:1},
 {h:'<g><circle cx="82" cy="52" r="9"/><circle cx="88" cy="41" r="10"/><circle cx="100" cy="35" r="11"/><circle cx="113" cy="40" r="10"/><circle cx="120" cy="51" r="9"/><circle cx="101" cy="45" r="10"/></g>',gl:1,lip:1}];
const fig=(i,crop,cls='')=>{const f=FIG[i],k=gid++,g='g'+k,q='f'+k,torso='<path d="M30 202C34 154 48 130 86 117l3-26h24l3 26c38 13 50 37 54 85z"/>';
return`<svg class="${cls}" viewBox="${crop?'51 20 100 100':'18 14 166 166'}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${g}" cx=".32" cy=".3" r=".8"><stop stop-color="${crop?'#d4d4d4':'#4d4d4d'}"/><stop offset="1" stop-color="${crop?'#4a4a4a':'#0c0c0c'}"/></radialGradient><linearGradient id="${q}"><stop stop-color="#dedede"/><stop offset=".55" stop-color="#8a8a8a"/><stop offset="1" stop-color="#262626"/></linearGradient></defs><rect width="202" height="202" fill="url(#${g})"/><g fill="#ededed" transform="translate(-2 -1)">${torso}${f.h}</g><g fill="#191919">${torso}</g><path d="M90 88h22l2 24c-8 8-18 8-26 0z" fill="#4c4c4c"/><ellipse cx="101" cy="67" rx="17.500" ry="24" fill="url(#${q})"/>${f.beard?'<path d="M84 70c2 4 6 6 10 5 5-2 9-2 14 0 4 1 8-1 10-5 1 16-7 24-17 24s-18-8-17-24z" fill="#1c1c1c"/>':''}<path d="M100 65l-3.500 11q3.500 2 7 0" fill="none" stroke="#3a3a3a" stroke-width="1.600" stroke-linecap="round"/><path d="M94.500 82q6.500 ${f.lip?'-3':'1'} 13 0-6.500 ${f.lip?5:3}-13 0z" fill="${f.beard?'#8a8a8a':'#333'}"/>${f.sh?'<path d="M85 59h13.500v5q-1 6-6.500 6-6 0-7-7zM103 59h14.500l-.5 4q-1 7-7 7-6 0-7-6z" fill="#0b0b0b"/><path d="M98 61h6M87 61.500h5" stroke="#cfcfcf" stroke-width="1.200"/>':'<path d="M88 63q4.500-3.500 9 0M105 63q4.500-3.500 9 0" fill="none" stroke="#1a1a1a" stroke-width="2.200" stroke-linecap="round"/><path d="M87 57.500q5-3 10-1M105 56.500q5-2 10 1" fill="none" stroke="#2a2a2a" stroke-width="1.800" stroke-linecap="round"/>'}<g fill="#191919">${f.h}</g>${f.gl?'<g fill="none" stroke="#111" stroke-width="2.200"><circle cx="92" cy="63" r="7.500"/><circle cx="110" cy="63" r="7.500"/><path d="M99.500 62q1.500-1.500 3 0"/></g>':''}${f.ph?'<path d="M81 66c-3-46 43-46 40 0" fill="none" stroke="#efefef" stroke-width="4.500"/><rect x="76" y="58" width="10" height="21" rx="5" fill="#efefef"/><rect x="116" y="58" width="10" height="21" rx="5" fill="#7a7a7a"/>':''}</svg>`};
const burl=new WeakMap(),pic=(b,cls='')=>{if(!burl.has(b))burl.set(b,URL.createObjectURL(b));return`<svg class="${cls}" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="${burl.get(b)}" width="200" height="200" preserveAspectRatio="xMidYMid slice"/></svg>`};

/* ---------- Sample catalogue. Swap this block for an API later. ---------- */
const ARTISTS={
 monsoon:{a:'monsoon',b:'dial',region:'Asia',k:'hills',rank:9,bio:'Monsoon Dial records in the wettest three months of the year and releases in the driest. The songs start with whatever the weather is doing and build slowly from there: soft keys, a patient beat, and a lot of room between the notes. Headphones suit them better than speakers.'},
 velvet:{a:'velvet',b:'tram',region:'Europe',k:'tram',rank:21,bio:'Velvet Tram writes for the last ride home. Warm bass, brushed drums and melodies that take their time at every stop. Two albums in, the duo still works from one small room above a depot, and you can hear it.'},
 paper:{a:'paper',b:'comet',region:'Americas',k:'comet',rank:34,bio:'Paper Comet makes quiet electronic music for long stretches of concentration. Patterns repeat, drift a little, and return changed. Nothing shouts. It is the kind of record you notice when it stops.'},
 iron:{a:'iron',b:'lanes',region:'Africa',k:'iron',rank:12,bio:'Iron Lanes keeps the tempo high and the arrangement bare. Built for the last set and the final kilometre, every track is drums first and everything else second.'}};
const ALBUMS={
 wet:{n:'Wet Season',ar:'monsoon',p:['#2f7f74','#1c5a57','#0d2f33','#f2c14e','#dff3ea']},
 tin:{n:'Tin Roof',ar:'monsoon',p:['#c65a3a','#7c2f2a','#33131b','#ffd9a0','#ffe9d2'],v:1},
 last:{n:'Last Stop',ar:'velvet',p:['#753184','#4a1c5c','#1d0b29','#e8433c','#ffe3b8']},
 fares:{n:'Night Fares',ar:'velvet',p:['#1949a5','#12306b','#0a1736','#ffb52e','#fff3cf'],v:1},
 orb:{n:'Small Orbits',ar:'paper',p:['#262935','#3f486b','#11131c','#ff6a3d','#f4efe2']},
 moons:{n:'Paper Moons',ar:'paper',p:['#8f1d4c','#600229','#2c0014','#ffd24d','#ffe7ea'],v:1},
 heavy:{n:'Heavy Weather',ar:'iron',p:['#d62828','#8d1414','#1a0a0a','#ffcf33','#f2f2f2']},
 fifth:{n:'Fifth Set',ar:'iron',p:['#38b923','#1f7a14','#0b2a08','#ffffff','#eaffdf'],v:1}};
/* bpm, root MIDI note, chords as scale steps, style, mood tags, lyrics (original) */
const T=(id,n,al,bpm,root,ch,sty,tags,ly)=>({id,n,al,bpm,root,ch,sty,tags,ly,ar:ALBUMS[al].ar});
let TR=[
 T('rain','First Rain','wet',84,57,[0,5,3,4],'soft',['Romance','Rain'],['The street goes dark before the sky','You run the clothes in, two at a time','And every tap on every tin','Is someone asking to come in','Stay, it is only the first rain']),
 T('hill','Hill Road','wet',92,55,[0,3,5,4],'soft',['Rain','Focus'],['Second gear and a window down','Fog has eaten half the town','Every bend I think I know','Turns to somewhere else to go','Hold on, the hill road is slow']),
 T('cut','Power Cut','tin',76,52,[0,4,5,3],'soft',['Romance','Night'],['All the fans run down to still','Candle on the window sill','We had plans, the lights had not','Tell me what you nearly forgot','I like you better in the dark']),
 T('line','Night Line','last',100,50,[0,5,2,4],'groove',['Night','Romance'],['Last one out and the doors are slow','Yellow lamps in a yellow row','You fall asleep on a stranger’s song','I count the stops you have got wrong','Night line, carry us along']),
 T('seat','Window Seat','last',96,53,[0,2,5,4],'groove',['Focus','Night'],['I take the side that sees the river','You take the side that sees me','Nine quiet stops, one loud idea','A window seat for company','Ride it to the end with me']),
 T('plat','Empty Platform','fares',104,48,[5,3,0,4],'groove',['Night'],['Clock says two and the board says none','Somebody swept up everyone','I keep a coin for the phone that is gone','An empty platform hums along','Wait with me, it won’t be long']),
 T('slow','Slow Comet','orb',72,57,[0,4,3,5],'air',['Focus','Night'],['Seventy years to come around','You do not make a single sound','I set the kettle, I set the chair','I look up and you are there','Slow comet, no hurry']),
 T('sat','Satellite Letters','orb',80,59,[0,3,4,3],'air',['Focus'],['I wrote you small so it would fly','It crossed the whole of someone’s sky','If it is late, it is still true','It only had to go past you','Read it when the signal clears']),
 T('fold','Fold Twice','moons',88,54,[0,5,4,3],'air',['Romance','Focus'],['Fold it once and it is a boat','Fold it twice, a paper coat','Fold it small enough to keep','Underneath you while you sleep','Open it when morning comes']),
 T('rep','One More Rep','heavy',138,45,[0,0,5,4],'hard',['Gym'],['Chalk on the bar and the clock on me','Count it down, five, four, three','Legs say no but the floor says stand','One more rep with an open hand','Again, again, again']),
 T('chalk','Chalk Hands','fifth',128,47,[0,3,0,4],'hard',['Gym'],['White on the palms and red on the wall','I came here to be ten feet tall','Nobody claps in an empty room','I hear it anyway, boom, boom','Chalk hands, hold the line'])];
const REG={Asia:'#ff2d2d,#8f1616',Europe:'#2f97ff,#1949a5',Americas:'#a04bb5,#4a1c5c',Africa:'#2f9e1d,#14520b'};
const CATS={Romance:'radial-gradient(circle,#e0067e,#600229)',Gym:'linear-gradient(140deg,#3a3a3a,#0c0c0c)',Rain:'linear-gradient(#1949a5,#262935)',Focus:'linear-gradient(140deg,#753184,#2b1033)',Night:'linear-gradient(#262935,#0c0c0c)'};
const by=id=>TR.find(t=>t.id===id), up=t=>!!t.blob;
const albumN=t=>up(t)?(t.alb||'Your uploads'):ALBUMS[t.al].n, artistN=t=>up(t)?(t.arn||'Your upload'):name(ARTISTS[t.ar]);
const name=a=>a.nm||a.a[0].toUpperCase()+a.a.slice(1)+' '+a.b[0].toUpperCase()+a.b.slice(1);
const cover=(t,c)=>t.img?pic(t.img,c):up(t)?art('wave',t.beat?['#753184','#600229','#0c0c0c','#ffffff','#e9b8ff']:['#262935','#191919','#0c0c0c','#38b923','#d9d9d9'],0,c):art(ARTISTS[t.ar].k,ALBUMS[t.al].p,ALBUMS[t.al].v,c);
/* Uploaded artists get the same pages as the sample ones */
const UA={},splitN=n=>{const w=n.trim().split(/\s+/);if(w.length>1){const b=w.pop();return{a:w.join(' '),b,nm:n}}const m=Math.ceil(n.length/2);return{a:n.slice(0,m),b:n.slice(m),nm:n}};
const upArtists=()=>[...new Set(TR.filter(up).map(t=>t.arn).filter(Boolean))].map(n=>['u:'+n,splitN(n)]),allA=()=>[...upArtists(),...Object.entries(ARTISTS)];
const keyOf=t=>up(t)?'u:'+(t.arn||''):t.ar,aimg=(k,crop,c)=>k.startsWith('u:')?(UA[k.slice(2)]?.photo?pic(UA[k.slice(2)].photo,c):fig(4,crop,c)):fig(Object.keys(ARTISTS).indexOf(k),crop,c);
const albsOf=k=>{if(!k.startsWith('u:'))return Object.entries(ALBUMS).filter(([,x])=>x.ar===k).map(([i,x])=>({n:x.n,h:art(ARTISTS[k].k,x.p,x.v),l:TR.filter(t=>t.al===i)}));const m={};TR.filter(t=>keyOf(t)===k).forEach(t=>(m[t.alb||'Singles']??=[]).push(t));return Object.entries(m).map(([n,l])=>({n,h:cover(l.find(t=>t.img)||l[0]),l}))};
const mark=a=>`<i>${esc(a.a.toLowerCase())}</i>${esc(a.b.toLowerCase())}.`;

/* ---------- Saved state ---------- */
/* Profiles: the owner keeps the plain keys, everyone else gets their own prefix */
const OWNER='Jiss Abraham',norm=n=>n.normalize('NFC').trim().replace(/\s+/g,' ').toLowerCase(),SHARED=['intro','session','profiles','logins'];let uid='',user='',auth=false;
const key=k=>'aa-'+(uid&&!SHARED.includes(k)?uid+'/':'')+k;
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(key(k)))??d}catch{return d}}, save=(k,v)=>{try{localStorage.setItem(key(k),JSON.stringify(v))}catch{}};
let likes=load('likes',[]),hist=load('hist',[]),mode=load('mode','dark'),vizOn=load('viz','bars'),vinyl=load('vinyl',false),fx={p:'Flat',b:0,m:0,t:0,lp:0,d8:false,rate:1,pitch:true,...load('fx',{})},log=load('log',{}),beat=load('beat',null),pls=load('pls',[]),best=load('best',0),intro=load('intro',true),land=false,ab=null,stg=false,shuffle=false,repeat=false,sleep=0,sleepT;
if(vizOn===true)vizOn='bars';
let cur=by(load('last','rain'))||TR[0],queue=TR.map(t=>t.id),stack=[{v:'home'}],q='',cardC=0,sheet='';
const idb=fn=>new Promise((ok,no)=>{let r;try{r=indexedDB.open('audio-ally',1)}catch(e){return no(e)}r.onupgradeneeded=()=>r.result.createObjectStore('songs',{keyPath:'id'});r.onerror=()=>no(r.error);r.onsuccess=()=>{try{const x=r.result.transaction('songs','readwrite'),rq=fn(x.objectStore('songs'));x.oncomplete=()=>ok(rq?.result);x.onerror=x.onabort=()=>no(x.error)}catch(e){no(e)}}});

/* ---------- Sample songs, synthesised once and played as ordinary audio files ---------- */
const SR=32000,urls={};
async function synth(t){
 const beat=60/t.bpm,bars=t.sty==='hard'?28:16,dur=bars*4*beat+2,ac=new OfflineAudioContext(1,Math.ceil(dur*SR),SR);
 let seed=[...t.id].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7);const rnd=()=>((seed=Math.imul(seed,1103515245)+12345|0)>>>16&32767)/32768;
 const minor=[0,2,3,5,7,8,10],nt=(s,o=0)=>440*2**((t.root+12*(o+Math.floor(s/7))+minor[(s%7+7)%7]-69)/12);
 const comp=ac.createDynamicsCompressor(),out=ac.createGain();out.gain.value=.8;out.connect(comp);comp.connect(ac.destination);
 const dl=ac.createDelay(2),fb=ac.createGain(),wet=ac.createGain();dl.delayTime.value=beat*.75;fb.gain.value=.38;wet.gain.value=.4;dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(out);
 const tone=(type,f,at,len,vol,cut,echo,atk=.01)=>{const o=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter();o.type=type;o.frequency.value=f;lp.frequency.value=cut;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+atk);g.gain.setTargetAtTime(0,at+len*.6,len*.2);o.connect(lp);lp.connect(g);g.connect(out);if(echo)g.connect(dl);o.start(at);o.stop(at+len*1.6)};
 const nb=ac.createBuffer(1,SR*.4,SR),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=rnd()*2-1;
 const hit=(at,vol,len,hp)=>{const s=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();s.buffer=nb;f.type='highpass';f.frequency.value=hp;g.gain.setValueAtTime(vol,at);g.gain.exponentialRampToValueAtTime(.001,at+len);s.connect(f);f.connect(g);g.connect(out);s.start(at);s.stop(at+len)};
 const kick=(at,v)=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(150,at);o.frequency.exponentialRampToValueAtTime(42,at+.12);g.gain.setValueAtTime(v,at);g.gain.exponentialRampToValueAtTime(.001,at+.34);o.connect(g);g.connect(out);o.start(at);o.stop(at+.36)};
 const mel=[...Array(16)].map(()=>rnd()<(t.sty==='air'?.42:.55)?[0,2,4,6,7,9][Math.floor(rnd()*6)]:null),hard=t.sty==='hard',air=t.sty==='air';
 for(let b=0;b<bars;b++){
  const at=b*4*beat,c=t.ch[b%4],drums=b>=(hard?2:4)&&b<bars-1&&b%8!==7,full=b>=(hard?4:6);
  for(const s of[0,2,4,air?8:6])tone(hard?'sawtooth':'triangle',nt(c+s),at,4*beat,hard?.035:.085,hard?700+b*60:1500,!hard,hard?.05:.5);
  for(let i=0;i<8;i++){const x=at+i*beat/2;
   if(hard||(!air&&(i===0||i===3||i===5))||(air&&i===0))tone(hard?'sawtooth':'sine',nt(c,-1),x,hard?beat*.4:beat*1.1,hard?.2:.32,hard?420:900);
   const m=mel[(b%2)*8+i];if(full&&m!=null)tone(hard?'square':air?'sine':'triangle',nt(c+m,1),x,beat*(hard?.35:.8),hard?.05:.13,hard?2200:3800,true);
   if(drums&&!air)hit(x+(i%2&&!hard?beat*.06:0),i%2?.09:.05,.06,7000)}
  if(drums)for(let i=0;i<4;i++){if(hard||i===0||(t.sty==='groove'&&i===2))kick(at+i*beat,air?.45:.85);if(!air&&i%2)hit(at+i*beat,hard?.4:.22,.18,1400);if(t.sty==='soft'&&i===2)kick(at+i*beat+beat/2,.55)}
 }
 return URL.createObjectURL(wav((await ac.startRendering()).getChannelData(0)));
}
function wav(d){
 const v=new DataView(new ArrayBuffer(44+d.length*2)),w=(o,s)=>[...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));
 w(0,'RIFF');v.setUint32(4,36+d.length*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,SR,true);v.setUint32(28,SR*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,d.length*2,true);
 let pk=.01;for(const x of d)pk=Math.max(pk,Math.abs(x));for(let i=0;i<d.length;i++)v.setInt16(44+i*2,d[i]/pk*29000,true);
 return new Blob([v],{type:'audio/wav'});
}
const url=t=>urls[t.id]??=up(t)?Promise.resolve(URL.createObjectURL(t.blob)):synth(t);
const lenOf=t=>t.dur||(up(t)?0:(t.sty==='hard'?28:16)*240/t.bpm+2);

/* ---------- Playback ---------- */
const au=$('au');let ctx,an,bins,ticket=0,want=0;
let nodes,scr;
function wake(){try{if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();an=ctx.createAnalyser();an.fftSize=256;an.smoothingTimeConstant=.8;bins=new Uint8Array(128);
 const F=(t,f,q)=>{const n=ctx.createBiquadFilter();n.type=t;n.frequency.value=f;if(q)n.Q.value=q;return n};
 nodes={b:F('lowshelf',140),m:F('peaking',1300,.7),t:F('highshelf',4500),lp:F('lowpass',20000),pan:ctx.createStereoPanner(),lfo:ctx.createOscillator(),dep:ctx.createGain(),out:ctx.createGain()};
 let n=ctx.createMediaElementSource(au);for(const k of['b','m','t','lp','pan','out']){n.connect(nodes[k]);n=nodes[k]}n.connect(an);an.connect(ctx.destination);
 nodes.lfo.frequency.value=.13;nodes.dep.gain.value=0;nodes.lfo.connect(nodes.dep);nodes.dep.connect(nodes.pan.pan);nodes.lfo.start();
 /* scratch noise, silent until the record is dragged */
 const nb=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=ctx.createBufferSource();s.buffer=nb;s.loop=true;scr={f:F('bandpass',900,2.5),g:ctx.createGain()};scr.g.gain.value=0;s.connect(scr.f);scr.f.connect(scr.g);scr.g.connect(ctx.destination);s.start();applyFx()}ctx.resume()}catch{}}
const PRE={Flat:[0,0,0,0],'Bass boost':[10,-1,1,0],Vocal:[-4,6,2,0],Bright:[0,1,8,0],'Lo-fi':[5,2,-8,1]};
function applyFx(){au.defaultPlaybackRate=au.playbackRate=fx.rate;au.preservesPitch=au.webkitPreservesPitch=fx.pitch;
 if(nodes){const T=ctx.currentTime;for(const k of['b','m','t'])nodes[k].gain.setTargetAtTime(fx[k],T,.05);nodes.lp.frequency.setTargetAtTime(fx.lp?2600:20000,T,.05);nodes.dep.gain.setTargetAtTime(fx.d8?.9:0,T,.1);nodes.out.gain.setTargetAtTime(1/(1+Math.max(0,fx.b,fx.m,fx.t)*.07),T,.05)}
 $('fxb').classList.toggle('on',!!(fx.b||fx.m||fx.t||fx.lp||fx.d8||fx.rate!==1));save('fx',fx)}
async function cue(t,go,at=0){
 const my=++ticket;cur=t;ab=null;want=at;save('last',t.id);paint();
 let u;try{u=await url(t)}catch{return say('That song could not be prepared')}
 if(my!==ticket)return;
 au.src=u;au.load();if(go)start();
 const n=by(step(1));if(n)setTimeout(()=>url(n).catch(()=>{}),900);
}
function start(){wake();beatStop();qStop();const p=au.play();p?.catch(e=>{if(e.name==='NotAllowedError')say('Tap play to start');else if(e.name!=='AbortError')say('This file cannot be played here')});
 if(hist[0]!==cur.id){hist=[cur.id,...hist.filter(i=>i!==cur.id)].slice(0,30);save('hist',hist)}}
function playFrom(id,list){wake();if(list?.length)queue=list;const t=by(id);if(t)cue(t,true)}
function step(d){const l=queue.filter(by);if(!l.length)return cur.id;if(shuffle&&l.length>1&&d>0){const i=l.indexOf(cur.id);return l[(i+1+(TR.indexOf(cur)*7+hist.length)%(l.length-1))%l.length]}return l[(l.indexOf(cur.id)+d+l.length)%l.length]}
const seek=s=>{const d=au.duration;if(isFinite(d)){au.currentTime=Math.min(d-.1,Math.max(0,s));tick()}};
au.onloadedmetadata=()=>{if(want){au.currentTime=want;want=0}if(isFinite(au.duration))cur.dur=au.duration;tick()};
au.onended=()=>{if(repeat){au.currentTime=0;au.play()}else cue(by(step(1)),true)};
au.onplay=au.onpause=()=>{pp();if(!au.paused)loop()};
/* Listening log: seconds per song per local day */
const dayK=(d=new Date())=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-');let lt=0,un=0;
au.ontimeupdate=()=>{const d=(au.currentTime-lt)/(au.playbackRate||1);lt=au.currentTime;if(d>0&&d<1.5&&!au.paused){const o=log[dayK()]??={};o[cur.id]=(o[cur.id]||0)+d;if(sess)sess.s+=d;if((un+=d)>5){un=0;save('log',log)}}tick()};
const plays=()=>{const r={};for(const o of Object.values(log))for(const[i,s]of Object.entries(o))r[i]=(r[i]||0)+s;return r};

/* ---------- Player drawing ---------- */
const path=$('done'),L=path.getTotalLength();
function tick(){
 const d=isFinite(au.duration)&&au.duration||lenOf(cur),s=au.currentTime,f=d?Math.min(1,s/d):0,p=path.getPointAtLength(L*f);
 path.style.strokeDasharray=f*100+' 200';path.style.opacity=f?1:0;turn();$('dot').setAttribute('cx',p.x);$('dot').setAttribute('cy',p.y);
 $('now').textContent=mmss(s);$('end').textContent=mmss(d);$('mbar').style.width=f*100+'%';
 const k=$('deck');k.setAttribute('aria-valuemax',Math.round(d));k.setAttribute('aria-valuenow',Math.round(s));k.setAttribute('aria-valuetext',mmss(s)+' of '+mmss(d));
 if(sheet==='lyrics')follow();if(stg)stageLine();sideLine();if(ab&&s>=ab[1]&&!au.paused)au.currentTime=lt=ab[0];
}
function cov(){$('pcv').innerHTML=vinyl?`<div class="disc"><div class="plate" id="plate">${cover(cur,'cv')}</div><svg class="arm" id="arm" viewBox="0 0 100 170" aria-hidden="true"><path d="M78 20v78L46 150" fill="none" stroke="#d9d9d9" stroke-width="5" stroke-linejoin="round"/><circle cx="78" cy="20" r="14" fill="#8d8d8d"/><circle cx="78" cy="20" r="6" fill="#222"/><path d="m50 138 9 6-13 20-10-6z" fill="#ff2d2d"/></svg></div>`:cover(cur);$('vin').classList.toggle('on',vinyl);$('vin').setAttribute('aria-pressed',vinyl);turn()}
function turn(){const e=$('plate');if(e){e.style.transform=`rotate(${au.currentTime*200%360}deg)`;$('arm').classList.toggle('on',!au.paused||!!sc)}}
function pp(){document.querySelector('.side.l').classList.toggle('on',!au.paused);$('sds').textContent=au.paused?(au.currentTime>.5?'Paused':'Ready to play'):'Now playing';live();document.querySelector('.deck .big').classList.toggle('beatp',!au.paused);document.querySelectorAll('.pp').forEach(b=>{b.innerHTML=au.paused?I.play:I.pause;b.setAttribute('aria-label',au.paused?'Play':'Pause')})}
function paint(){
 const t=cur,w=t.n.split(' '),l=w.length>1?w.pop():'';
 $('mcv').innerHTML=cover(t);$('mt').textContent=t.n;$('ma').textContent=artistN(t);$('palb').textContent=albumN(t);cov();$('app').style.setProperty('--amb',up(t)?(t.beat?'#753184':'#262935'):ALBUMS[t.al].p[1]);$('pbg').innerHTML=aimg(keyOf(t));
 $('pt').innerHTML=l?`<i>${esc(w.join(' '))}</i> ${esc(l)}`:esc(w[0]);$('pmark').innerHTML=mark(up(t)?splitN(t.arn||'Your upload'):ARTISTS[t.ar]);
 const on=likes.includes(t.id);$('like').innerHTML=on?I.check:I.plus;$('like').classList.toggle('on',on);$('like').setAttribute('aria-label',on?'Remove from library':'Add to library');
 for(const[i,v]of[['shuf',shuffle],['rep',repeat]]){$(i).classList.toggle('on',v);$(i).setAttribute('aria-pressed',v)}
 document.querySelectorAll('.trk').forEach(e=>e.classList.toggle('on',e.dataset.id===t.id));
 pp();tick();if(sheet&&!/edit|fx|amb|pads|addpl/.test(sheet))openSheet(sheet);
 side();if(stg)stagePaint();if('mediaSession'in navigator)try{navigator.mediaSession.metadata=new MediaMetadata({title:t.n,artist:artistN(t),album:albumN(t)})}catch{}
}
const cv=$('viz'),g=cv.getContext('2d');let run=false;
function loop(){if(run)return;run=true;const f=()=>{
 const w=cv.clientWidth,h=cv.clientHeight,r=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(w*r)){cv.width=w*r;cv.height=h*r}g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);
 if(au.paused){run=false;turn();if(stg)stageDraw();return}
 if(ab&&au.currentTime>=ab[1])au.currentTime=lt=ab[0];if(stg)stageDraw();
 if(an&&$('player').classList.contains('in')){turn();const c=up(cur)?(cur.beat?'#b45bd0':'#38b923'):ALBUMS[cur.al].p[0];g.fillStyle=g.strokeStyle=c;
  if(vizOn==='bars'){an.getByteFrequencyData(bins);const n=28,b=w/n;for(let i=0;i<n;i++){const k=Math.abs(i-(n-1)/2)*2|0,y=(bins[k+1]/255)**1.7*h*.95;g.fillRect(i*b+2,h-y,b-4,y)}}
  if(vizOn==='wave'){an.getByteTimeDomainData(bins);g.lineWidth=4;for(const m of[1,.55]){g.beginPath();for(let i=0;i<128;i++)g.lineTo(i/127*w,h*.5+(bins[i]-128)/128*h*.8*m);g.stroke()}}
  if(vizOn==='rings'){an.getByteFrequencyData(bins);g.lineWidth=5;for(let i=0;i<6;i++){g.globalAlpha=1-i*.14;g.beginPath();g.arc(w/2,h,(i+1)*w*.09+bins[2+i*4]/255*w*.12,Math.PI,0);g.stroke()}g.globalAlpha=1}}
 requestAnimationFrame(f)};requestAnimationFrame(f)}

/* Drag along the arc: nearest point on the path wins */
const dk=$('deck'),pts=[...Array(161)].map((_,i)=>path.getPointAtLength(L*i/160));let drag=false;
const at=e=>{const m=dk.getScreenCTM().inverse(),x=m.a*e.clientX+m.e,y=m.d*e.clientY+m.f;let b=0,bd=1e9;pts.forEach((p,i)=>{const d=(p.x-x)**2+((p.y-y)*.6)**2;if(d<bd){bd=d;b=i}});seek(b/160*(au.duration||0))};
dk.onpointerdown=e=>{drag=true;dk.setPointerCapture(e.pointerId);at(e)};dk.onpointermove=e=>{if(drag)at(e)};dk.onpointerup=dk.onpointercancel=()=>drag=false;

/* ---------- Screens ---------- */
const trk=(t,l)=>`<button class="trk${t.id===cur.id?' on':''}" data-a="play" data-id="${esc(t.id)}" data-l="${esc(l)}">${cover(t,'cv')}<span><b>${esc(t.n)}</b><small>${esc(artistN(t))}</small></span><small>${lenOf(t)?mmss(lenOf(t)):''}</small></button>`;
const tracks=(l,empty)=>l.length?`<div class="list">${l.map(t=>trk(t,l.map(x=>x.id).join())).join('')}</div>`:`<p class="note">${empty}</p>`;
const ini=n=>{const w=n.trim().split(/\s+/).filter(Boolean).map(x=>[...x][0]);return(w.length>1?w[0]+w.at(-1):w[0]||'?').toUpperCase()};
const avBg=n=>!n||norm(n)===norm(OWNER)?'':`background:linear-gradient(${[['#a6ff5f','#38b923'],['#ff9a8a','#ff4141'],['#8fd0ff','#2f97ff'],['#e9b8ff','#b45bd0'],['#ffe08a','#ffb52e'],['#8ff0dc','#22b39a']][[...norm(n)].reduce((a,c)=>(a*33+c.codePointAt(0))%9973,7)%6]})`;
const avatar=n=>`<span class="ava" style="${avBg(n)}">${esc(ini(n))}</span>`;
/* Login history: one entry per sign-in, shared by every profile on this device */
let sess=null;const beatS=()=>{if(!sess)return;sess.out=Date.now();const l=load('logins',[]),i=l.findIndex(x=>x.id===sess.id);if(i<0)return;l[i]=sess;save('logins',l)};
const newS=n=>{sess={id:Date.now(),n,in:Date.now(),out:Date.now(),s:0};save('logins',[sess,...load('logins',[])].slice(0,300))},endS=()=>{beatS();sess=null};
setInterval(()=>{if(!document.hidden)beatS()},2e4);
const dayN=t=>{const d=new Date(t),y=new Date();y.setDate(y.getDate()-1);return dayK(d)===dayK()?'Today':dayK(d)===dayK(y)?'Yesterday':d.toLocaleDateString([],{weekday:'short',day:'numeric',month:'short',year:d.getFullYear()===new Date().getFullYear()?undefined:'numeric'})},hm=t=>new Date(t).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
const logRow=(l,day)=>{const on=l.id===sess?.id,m=(l.out-l.in)/6e4;return`<div class="lg">${avatar(l.n)}<span><b>${esc(l.n)}</b><small>${l.s>=1?'Listened '+mins(l.s):'No songs played'}</small></span><small>${day?dayN(l.in)+'<br>':''}${hm(l.in)}${day?'':`<br>${on?'Here now':m<1?'Under 1 min':Math.round(m)+' min'}`}</small></div>`};
const headB=t=>`<div class="top"><button class="ic" data-a="back" aria-label="Back">${I.back}</button></div><h1 style="font-size:36px;margin-bottom:18px">${esc(t)}</h1>`;
const arts=l=>l.map(([k,a])=>`<button class="art" data-a="go" data-v="artist" data-x="${esc(k)}" style="--h:${HUE[k]||'#38b923'}"><span class="ph">${aimg(k,true)}<span class="eqm"><i></i><i></i><i></i><i></i></span></span>${esc(name(a))}</button>`).join('');
const HUE={monsoon:'#22b39a',velvet:'#b45bd0',paper:'#ff6a3d',iron:'#ff2d2d'};
/* The artist you are hearing keeps the glowing ring */
const live=()=>document.querySelectorAll('.art').forEach(e=>e.classList.toggle('live',!au.paused&&e.dataset.x===keyOf(cur)));
const arrive=()=>{const v=$('view');v.classList.remove('enter');void v.offsetWidth;let n=0;v.querySelectorAll('.home,.find,.quick,h2,.row,.ahead,.bio,.hero,.trk,.set,.drop,.week,.pair,.grid,.bigfig,.note').forEach(e=>e.style.setProperty('--n',Math.min(n++,14)));v.classList.add('enter');clearTimeout(arrive.t);arrive.t=setTimeout(()=>v.classList.remove('enter'),1900)};
let pageAl=[];
/* Your mix: tags and artists you play and keep score higher; unheard songs get a nudge */
function mix(){const sc={},pl=plays(),w=(t,v)=>t&&[...(t.tags||[]),'@'+keyOf(t)].forEach(k=>sc[k]=(sc[k]||0)+v);likes.forEach(i=>w(by(i),3));for(const i in pl)w(by(i),pl[i]/40);
 const l=TR.map(t=>({t,s:(t.tags||[]).reduce((a,k)=>a+(sc[k]||0),0)/(t.tags?.length||1)+(sc['@'+keyOf(t)]||0)*.5+(pl[t.id]?0:1)})).sort((a,b)=>b.s-a.s).slice(0,8).map(x=>x.t),top=Object.entries(sc).filter(([k])=>k[0]!=='@').sort((a,b)=>b[1]-a[1]).slice(0,2).map(e=>e[0]);
 return{l,why:top.length?`Leaning ${top.join(' and ')}, from what you play and keep.`:'Play or keep a few songs and this list follows your taste.'}}
/* ---------- Playlists ---------- */
const plOf=id=>pls.find(p=>p.id===id),savePl=()=>save('pls',pls),songs=p=>p.ids.map(by).filter(Boolean),cnt=n=>n+' song'+(n===1?'':'s');
const plCv=p=>{const l=songs(p);return l.length?`<span class="stackcv">${[0,1,2,3].map(i=>cover(l[i%l.length])).join('')}</span>`:art('wave',['#262935','#191919','#0c0c0c','#38b923','#d9d9d9'],0,'cv')};
const newPl=n=>{const p={id:'p'+Date.now(),n:n.trim().slice(0,60)||'Playlist '+(pls.length+1),ids:[]};pls.unshift(p);savePl();return p};
const plForm=a=>`<form class="new" data-f="${a}"><input id="pl-n" maxlength="60" placeholder="New playlist name" aria-label="New playlist name"><button class="pill solid" style="color:#0c0c0c">Create</button></form>`;

/* ---------- Guess the song ---------- */
let qz=null,qa=null,qT,qN=0;const QN=8,CLIP=7;
function qStop(){qN++;clearTimeout(qT);qa?.pause();document.querySelector('.eqz')?.classList.remove('go')}
async function qPlay(){qStop();if(!qz||qz.end)return;const my=qN;au.pause();const m=$('qmsg');if(m)m.textContent='Loading the clip';let u;try{u=await url(qz.t)}catch{return say('That clip could not be prepared')}if(my!==qN)return;
 qa??=new Audio();qa.src=u;qa.onloadedmetadata=()=>{if(isFinite(qa.duration))qa.currentTime=qa.duration*qz.at};
 qa.play().then(()=>{if(my!==qN)return qa.pause();qz.t0??=performance.now();document.querySelector('.eqz')?.classList.add('go');if($('qmsg'))$('qmsg').textContent='Which song is this?';qT=setTimeout(qStop,CLIP*1000)}).catch(()=>{if($('qmsg'))$('qmsg').textContent='Tap Play clip to hear it'})}
function qNext(){const pool=TR.filter(t=>!qz.used.includes(t.id)),l=pool.length?pool:TR,t=l[Math.random()*l.length|0],o=[t];while(o.length<Math.min(4,TR.length)){const x=TR[Math.random()*TR.length|0];if(!o.includes(x))o.push(x)}
 qz.t=t;qz.used.push(t.id);qz.o=o.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);qz.pick=null;qz.t0=null;qz.at=.35+Math.random()*.3;qz.n++;show();qPlay()}

/* ---------- Ambience: loops made in code, mixed under any song ---------- */
const AMB={rain:'Rain',waves:'Waves',train:'Night train',fire:'Campfire',crickets:'Crickets'},lv={},an2={};
function ambBuf(k){const S=ctx.sampleRate,n=S*8,b=ctx.createBuffer(1,n,S),d=b.getChannelData(0),R=()=>Math.random()*2-1;let br=0,lp=0;
 for(let i=0;i<n;i++){const t=i/S,w=R();br=(br+.02*w)/1.02;lp+=.35*(w-lp);
  if(k==='rain')d[i]=lp*.32;
  if(k==='waves')d[i]=(br*2.6+lp*.12)*(.12+.88*Math.sin(Math.PI*t/8)**2);
  if(k==='train')d[i]=br*2*(.8+.2*Math.sin(Math.PI*t));
  if(k==='fire')d[i]=br*.7;
  if(k==='crickets'){const c=t%1;d[i]=c<.42?Math.sin(2*Math.PI*4300*t)*.1*Math.sin(Math.PI*((c*24)%1))**2*Math.sin(Math.PI*c/.42):0}}
 const pop=(at,len,v,f)=>{for(let j=0,o=at*S|0;j<len*S&&o+j<n;j++)d[o+j]+=(f?Math.sin(2*Math.PI*f*j/S):R())*v*Math.exp(-6*j/(len*S))};
 if(k==='rain')for(let i=0;i<260;i++)pop(Math.random()*7.9,.012,.35*Math.random());
 if(k==='fire')for(let i=0;i<90;i++)pop(Math.random()*7.9,.004+Math.random()*.02,.7*Math.random());
 if(k==='train')for(let i=0;i<8;i++)for(const x of[.05,.2])pop(i+x,.09,.5,95),pop(i+x,.03,.16);
 const f=S*.15|0;for(let i=0;i<f;i++){d[i]*=i/f;d[n-1-i]*=i/f}return b}
function ambSet(k,v){lv[k]=v;wake();if(!ctx)return;if(v&&!an2[k]){const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=ambBuf(k);s.loop=true;g.gain.value=0;s.connect(g);g.connect(ctx.destination);s.start();an2[k]={s,g}}an2[k]?.g.gain.setTargetAtTime((v/100)**1.6*1.3,ctx.currentTime,.08)}
function ambOff(){for(const k in an2){lv[k]=0;an2[k].g.gain.setTargetAtTime(0,ctx.currentTime,.3)}if(sheet==='amb')openSheet('amb')}

/* ---------- DJ pads ---------- */
const PADS=[['Air horn','#b01d1d'],['Clap','#1949a5'],['Boom','#753184'],['Riser','#1f7a14'],['Laser','#c2410c'],['Cowbell','#8a6100'],['Siren','#a3134f'],['Rewind','#3f486b']];
function pad(i){wake();if(!ctx)return;const T=ctx.currentTime,o=(type,f,t,len,v,to,cut=6000)=>{const x=ctx.createOscillator(),g=ctx.createGain(),l=ctx.createBiquadFilter();x.type=type;x.frequency.setValueAtTime(f,T+t);if(to)x.frequency.exponentialRampToValueAtTime(to,T+t+len);l.frequency.value=cut;g.gain.setValueAtTime(0,T+t);g.gain.linearRampToValueAtTime(v,T+t+.01);g.gain.setValueAtTime(v,T+t+len*.7);g.gain.linearRampToValueAtTime(0,T+t+len);x.connect(l);l.connect(g);g.connect(an);x.start(T+t);x.stop(T+t+len);return x},
 z=(t,len,v,f0,f1,type='bandpass',rise)=>{const n=Math.ceil(ctx.sampleRate*len),b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);for(let j=0;j<n;j++)d[j]=(Math.random()*2-1)*(rise?j/n:(1-j/n)**3);const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=b;f.type=type;f.frequency.setValueAtTime(f0,T+t);f.frequency.exponentialRampToValueAtTime(f1,T+t+len);g.gain.value=v;s.connect(f);f.connect(g);g.connect(an);s.start(T+t)};
 [()=>[[0,.12],[.17,.12],[.34,.6]].forEach(([t,l])=>[466,587,932].forEach(f=>o('sawtooth',f,t,l,.13,f*.98,3200))),
  ()=>[0,.014,.03].forEach(t=>z(t,.16,.7,1500,1200)),()=>{o('sine',120,0,1.1,.8,28);z(0,.2,.5,900,120,'lowpass')},()=>{z(0,1.6,.5,300,8000,'bandpass',1);o('sawtooth',110,0,1.6,.06,880,2500)},
  ()=>o('square',2400,0,.28,.16,90),()=>{o('square',562,0,.22,.13);o('square',845,0,.18,.1)},()=>{for(let k=0;k<3;k++){o('triangle',600,k*.5,.25,.22,1250);o('triangle',1250,k*.5+.25,.25,.22,600)}},
  ()=>{z(0,.5,.6,3000,300);o('sawtooth',900,0,.45,.1,70,2500);seek(au.currentTime-4)}][i]();
 const b=document.querySelector(`[data-a=pad][data-n="${i}"]`);if(b){b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),130)}}

/* ---------- Stage mode ---------- */
const sx=$('scv'),sg=sx.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let sImg=new Image(),dust=[],kickAvg=0;
function stagePaint(){$('sname').textContent=cur.n+', '+artistN(cur);sImg=new Image();if(cur.img){sImg.src=(burl.has(cur.img)||pic(cur.img),burl.get(cur.img))}else sImg.src='data:image/svg+xml,'+encodeURIComponent(cover(cur).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" '));sImg.onload=()=>stageDraw();stageLine()}
function stageLine(){let x='';for(const o of lines(cur))if(o.s!=null&&o.s<=au.currentTime)x=o.x;if($('sline').textContent!==x)$('sline').textContent=x}
function stageDraw(){const w=innerWidth,h=innerHeight,r=Math.min(2,devicePixelRatio||1);if(sx.width!==Math.round(w*r)||sx.height!==Math.round(h*r)){sx.width=Math.round(w*r);sx.height=Math.round(h*r)}sg.setTransform(r,0,0,r,0,0);
 const p=up(cur)?['#262935','#191919','','#38b923','#e9ffe2']:ALBUMS[cur.al].p,cx=w/2,cy=h*.42,R=Math.min(w*.29,h*.2);if(an)an.getByteFrequencyData(bins);const f=i=>an&&!au.paused?bins[i]/255:0,low=(f(1)+f(2)+f(3))/3,hit=low>kickAvg*1.12&&low>.5;kickAvg+=(low-kickAvg)*.12;
 const bg=sg.createRadialGradient(cx,cy,0,cx,cy,Math.max(w,h)*(.55+low*.25));bg.addColorStop(0,p[1]);bg.addColorStop(1,'#0c0c0c');sg.fillStyle=bg;sg.fillRect(0,0,w,h);
 if(!calm){if(hit&&dust.length<220)for(let i=0;i<10;i++){const a=Math.random()*6.283,v=1.5+Math.random()*4;dust.push({x:cx+Math.cos(a)*R,y:cy+Math.sin(a)*R,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,z:1.5+Math.random()*4})}
  sg.fillStyle=p[3];dust=dust.filter(d=>(d.l-=.011)>0);for(const d of dust){d.x+=d.vx;d.y+=d.vy;sg.globalAlpha=d.l;sg.beginPath();sg.arc(d.x,d.y,d.z,0,7);sg.fill()}sg.globalAlpha=1}
 const N=96,q=R*(1+(calm?0:low*.1));sg.lineCap='round';sg.lineWidth=Math.max(2,R*.035);for(let i=0;i<N;i++){const k=Math.abs(i-N/2)|0,v=Math.min(1,f(1+(k*.7|0))*(.75+k/36))**1.7*R*.7+3,a=i/N*6.283+1.571;sg.strokeStyle=k%8<4?p[3]:p[4];sg.beginPath();sg.moveTo(cx+Math.cos(a)*q*1.09,cy+Math.sin(a)*q*1.09);sg.lineTo(cx+Math.cos(a)*(q*1.09+v),cy+Math.sin(a)*(q*1.09+v));sg.stroke()}
 sg.save();sg.translate(cx,cy);if(!calm)sg.rotate(au.currentTime*.35);sg.beginPath();sg.arc(0,0,q,0,7);sg.clip();if(sImg.complete&&sImg.naturalWidth)sg.drawImage(sImg,-q,-q,q*2,q*2);sg.restore()}
function stage(o){stg=o;$('show').hidden=!o;document.querySelector('.stage').inert=o;if(o){dust=[];ab=null;stagePaint();stageDraw();if(!au.paused)loop();else A.toggle();try{document.documentElement.requestFullscreen?.()?.catch(()=>{})}catch{}}else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
addEventListener('resize',()=>{if(stg)stageDraw()});
/* Beat maker */
const ROWS=['Kick','Snare','Hat','Bass','Keys','Bell'],RC=['#ff2d2d','#2f97ff','#d9d9d9','#38b923','#b45bd0','#ffb52e'],PAT=['x...x...x...x.x.','....x.......x..x','x.x.x.x.x.x.xxx.','x..x..x...x..x..','x.......x.......','..x..x....x....x'];
if(!Array.isArray(beat?.g))beat={g:PAT.map(r=>[...r].map(c=>c==='x'?1:0)),bpm:96,n:'My first beat'};
const freshBeat=()=>({g:PAT.map(r=>[...r].map(c=>c==='x'?1:0)),bpm:96,n:'My first beat'});
let bar=0,bT=null,bI=0,bAt=0,bOut;
const bf=(s,o)=>220*2**(([0,2,3,5,7,8,10][s%7]+12*(o+Math.floor(s/7)))/12);
function voice(ac,out,r,at,len,ch){const env=(v,d)=>{const x=ac.createGain();x.gain.setValueAtTime(v,at);x.gain.exponentialRampToValueAtTime(.001,at+d);x.connect(out);return x},osc=(t,f,v,d,f2)=>{const o=ac.createOscillator();o.type=t;o.frequency.setValueAtTime(f,at);if(f2)o.frequency.exponentialRampToValueAtTime(f2,at+.11);o.connect(env(v,d));o.start(at);o.stop(at+d)},nz=(hp,v,d)=>{const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;const s=ac.createBufferSource(),f=ac.createBiquadFilter();s.buffer=b;f.type='highpass';f.frequency.value=hp;s.connect(f);f.connect(env(v,d));s.start(at)};
 if(r===0)osc('sine',155,.9,.36,42);if(r===1){nz(1500,.4,.18);osc('triangle',190,.25,.1)}if(r===2)nz(7500,.14,.05);if(r===3)osc('triangle',bf(ch,-2),.6,len*2.6);if(r===4)[0,2,4].forEach(s=>osc('triangle',bf(ch+s,0),.13,len*7));if(r===5)osc('sine',bf(ch+4,1),.2,len*4)}
const CH=[0,5,3,4],stepLen=()=>15/beat.bpm;
function beatStop(){if(!bT)return;clearInterval(bT);bT=null;bOut?.disconnect();document.querySelectorAll('.now').forEach(e=>e.classList.remove('now'));const b=$('bplay');if(b)b.textContent='Play beat'}
function beatGo(){wake();if(!ctx)return say('Sound is not available here');au.pause();bOut=ctx.createGain();bOut.gain.value=.7;bOut.connect(ctx.destination);bI=0;bAt=ctx.currentTime+.08;
 bT=setInterval(()=>{while(bAt<ctx.currentTime+.14){const i=bI%16,c=CH[Math.floor(bI/16)%4];beat.g.forEach((r,n)=>r[i]&&voice(ctx,bOut,n,bAt,stepLen(),c));const k=i;setTimeout(()=>{if(bT)document.querySelectorAll('.grid button').forEach(e=>e.classList.toggle('now',+e.dataset.s===k))},Math.max(0,(bAt-ctx.currentTime)*1000));bAt+=stepLen();bI++}},25);$('bplay').textContent='Stop beat'}
const gridH=()=>ROWS.map((r,n)=>`<span>${r}</span>`+[...Array(8)].map((_,i)=>{const s=bar*8+i;return`<button data-a="cell" data-r="${n}" data-s="${s}" style="--c:${RC[n]}" aria-pressed="${!!beat.g[n][s]}" aria-label="${r}, step ${s+1}"></button>`}).join('')).join('');
const mins=s=>s<60?Math.round(s)+' sec':Math.round(s/60)+' min';
const V={
 home:()=>`<div class="home"><button class="ava" data-a="menu" aria-label="Open profile menu" style="${avBg(user)}">${esc(ini(user))}</button><h1>Search</h1></div><input class="find" id="find" type="search" autocomplete="off" placeholder="Artists, songs and more" aria-label="Search artists and songs" value="${esc(q)}"><div id="res"></div>`,
 artist:k=>{const u=k.startsWith('u:'),a=u?splitN(k.slice(2)):ARTISTS[k],bio=u?UA[k.slice(2)]?.bio||'':a.bio;pageAl=albsOf(k);let rk=a.rank;if(u){const p={};for(const[i,s]of Object.entries(plays())){const t=by(i);if(t)p[keyOf(t)]=(p[keyOf(t)]||0)+s}const o=Object.keys(p).sort((x,y)=>p[y]-p[x]);rk=o.includes(k)?o.indexOf(k)+1:0}
  return`<div class="ahead"><button class="ic" data-a="back" aria-label="Back">${I.back}</button><h1 class="mark">${mark(a)}</h1></div><div class="row albs" id="albs">${pageAl.map((x,n)=>`<button data-a="alb" class="${n?'':'on'}">${x.h}${esc(x.n)}</button>`).join('')}</div>${bio?`<p class="bio cut" id="bio">${esc(bio)}</p><button class="pill" data-a="more" style="margin-top:8px">Read more</button>`:''}<div class="hero">${aimg(k)}${rk?`<div class="rank">${u?'Your plays':'Worldwide'}<b>#${rk}</b></div>`:''}</div><div id="albt">${tracks(pageAl[0]?.l||[],'No songs here any more.')}</div>`},
 mix:()=>{const m=mix();return headB('Your mix')+`<p class="note" style="margin:-8px 0 14px">${m.why}</p><div style="text-align:center;margin-bottom:12px"><button class="pill solid" data-a="play" data-id="${esc(m.l[0].id)}" data-l="${esc(m.l.map(t=>t.id).join())}">Play mix</button></div>`+tracks(m.l)},
 pls:()=>headB('Playlists')+plForm('newpl')+(pls.length?`<div class="list">${pls.map(p=>`<button class="trk" data-a="go" data-v="pl" data-x="${p.id}">${plCv(p)}<span><b>${esc(p.n)}</b><small>${cnt(songs(p).length)}</small></span></button>`).join('')}</div>`:'<p class="note">Name your first playlist above. Then open any song, tap the three dots and add it.</p>'),
 pl:x=>{const p=plOf(x);if(!p)return headB('Playlist')+'<p class="note">This playlist was deleted.</p>';const l=songs(p),ids=esc(l.map(t=>t.id).join());return headB(p.n)+(l.length?`<div style="text-align:center;margin-bottom:12px"><button class="pill solid" style="color:#0c0c0c" data-a="play" data-id="${esc(l[0].id)}" data-l="${ids}">Play ${cnt(l.length)}</button></div>`+l.map((t,i)=>`<div class="plr">${trk(t,l.map(y=>y.id).join())}${i?`<button class="ic" data-a="plup" data-p="${p.id}" data-id="${esc(t.id)}" aria-label="Move ${esc(t.n)} up">${I.up}</button>`:'<span class="ic"></span>'}<button class="ic" data-a="plrm" data-p="${p.id}" data-id="${esc(t.id)}" aria-label="Remove ${esc(t.n)}">${I.x}</button></div>`).join(''):'<p class="note">Empty for now. Open a song, tap the three dots and add it here.</p>')+`<div style="text-align:center;margin-top:26px"><button class="pill" data-a="pldel" data-p="${p.id}">Delete playlist</button></div>`},
 quiz:()=>{const H=headB('Guess the song');if(!qz)return H+`<p class="note" style="margin-top:0">${QN} clips, seven seconds each. The faster you answer, the more points you get.</p><div class="eqz">${'<i></i>'.repeat(11)}</div><p class="bigfig">${best}</p><p class="note" style="margin:4px 0 20px">your best score</p><div style="text-align:center"><button class="pill solid" style="color:#0c0c0c" data-a="qgo">Start</button></div>`;
  if(qz.end)return H+`<p class="bigfig" style="margin-top:30px">${qz.s}</p><p class="note" style="margin:6px 0 24px">${qz.s&&qz.s>=best?'A new best. ':''}${qz.ok} of ${QN} right</p><div style="text-align:center"><button class="pill solid" style="color:#0c0c0c" data-a="qgo">Play again</button></div>`;
  return H+`<div class="score"><span>Clip ${qz.n} of ${QN}</span><span>${qz.s} points</span></div><div class="eqz">${'<i></i>'.repeat(11)}</div><p class="note" id="qmsg" role="status" style="margin:0">${qz.pick?(qz.pick===qz.t.id?`Right, +${qz.got} points`:`It was ${esc(qz.t.n)}`):'Loading the clip'}</p><div class="qz">${qz.o.map(t=>`<button data-a="qpick" data-id="${esc(t.id)}" ${qz.pick?'disabled':''} class="${qz.pick?(t===qz.t?'yes':t.id===qz.pick?'no':''):''}">${esc(t.n)}</button>`).join('')}</div><div style="text-align:center;margin-top:16px">${qz.pick?`<button class="pill solid" style="color:#0c0c0c" data-a="qnext">${qz.n<QN?'Next clip':'See score'}</button>`:'<button class="pill" data-a="qre">Play clip</button>'}</div>`},
 beat:()=>headB('Make a beat')+`<div class="chips" style="margin:0">${[0,1].map(b=>`<button class="pill${b===bar?' sel':''}" data-a="bar" data-b="${b}">Half ${b+1}</button>`).join('')}<button class="pill" data-a="rand">Surprise me</button><button class="pill" data-a="wipe">Clear</button></div><div class="grid">${gridH()}</div><label class="sl">Tempo<input type="range" id="bpm" min="60" max="160" value="${beat.bpm}"><output id="bpmo">${beat.bpm}</output></label><label class="fld">Name<input id="bname" maxlength="60" value="${esc(beat.n)}"></label><div class="pair"><button class="pill" id="bplay" data-a="bplay" style="color:inherit;font-size:15px">${bT?'Stop beat':'Play beat'}</button><button class="pill solid" data-a="bsave" style="color:#0c0c0c;font-size:15px;background:#38b923">Save as a song</button></div>`,
 stats:()=>{const pl=plays(),tot=Object.values(pl).reduce((a,b)=>a+b,0);if(tot<1)return headB('Your stats')+'<p class="note">Play a song and your listening time, top artist and top songs appear here.</p>';
  const days=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return{d,s:Object.values(log[dayK(d)]||{}).reduce((a,b)=>a+b,0)}}),mx=Math.max(...days.map(d=>d.s),1);let st=0;for(const d=new Date();;d.setDate(d.getDate()-1)){if(log[dayK(d)])st++;else if(st||dayK(d)!==dayK())break}
  const ord=Object.keys(pl).filter(by).sort((a,b)=>pl[b]-pl[a]),ar={};ord.forEach(i=>{const n=artistN(by(i));ar[n]=(ar[n]||0)+pl[i]});const ta=Object.entries(ar).sort((a,b)=>b[1]-a[1])[0],wk=days.reduce((a,d)=>a+d.s,0);
  return headB('Your stats')+`<p class="bigfig">${mins(wk)}</p><p class="note" style="margin:4px 0 0">listened in the last 7 days</p><div class="week">${days.map((d,i)=>`<div class="${i===6?'t':''}" title="${mins(d.s)}"><i style="height:${d.s/mx*100}%"></i>${d.d.toLocaleDateString('en',{weekday:'short'})}</div>`).join('')}</div><div class="pair"><div><b>${ta?esc(ta[0]):'None yet'}</b>top artist</div><div><b>${st} day${st>1?'s':''}</b>in a row</div></div><h2>Top songs</h2>`+tracks(ord.slice(0,5).map(by))},
 region:x=>headB(x)+`<div class="row">${arts(Object.entries(ARTISTS).filter(([,a])=>a.region===x))}</div><h2>Songs</h2>`+tracks(TR.filter(t=>ARTISTS[t.ar]?.region===x)),
 cat:x=>headB(x)+tracks(TR.filter(t=>t.tags?.includes(x))),
 new:()=>headB('What’s new')+tracks(['chalk','fold','plat','cut'].map(by)),
 library:()=>headB('Your library')+tracks(likes.map(by).filter(Boolean),'Tap the plus on the player to keep a song here.')+'<h2>Your uploads</h2>'+tracks(TR.filter(up),'No uploads yet.'),
 history:()=>headB('History')+tracks(hist.map(by).filter(Boolean),'Songs you play will show up here.'),
 logins:()=>{beatS();const l=load('logins',[]);let d='';return headB('Login history')+(l.length?l.map(x=>{const k=dayN(x.in),h=k===d?'':`${d?'</div>':''}<h2>${k}</h2><div class="logs" style="margin:0">`;d=k;return h+logRow(x)}).join('')+'</div>':'<p class="note">Sign-ins on this device will be listed here.</p>')+(uid||!l.length?'':'<div style="text-align:center;margin-top:24px"><button class="pill" data-a="logclr">Clear login history</button></div>')},
 upload:()=>headB('Upload your song')+`<label class="drop" id="drop">${I.cloud}<b>Choose audio files</b><span>MP3, WAV, OGG or M4A. Title, artist, album and cover are read from the file. Tap the pencil to change them or add an artist photo.</span><input type="file" id="file" accept="audio/*" multiple></label><p class="note" style="margin:0 0 18px">Files stay in this browser. Nothing is sent anywhere.</p>`+TR.filter(up).map(t=>`<div style="display:flex">${trk(t,TR.filter(up).map(x=>x.id).join())}<button class="ic" style="margin-top:10px" data-a="edit" data-id="${esc(t.id)}" aria-label="Edit ${esc(t.n)}">${I.pen}</button><button class="ic" style="margin-top:10px" data-a="del" data-id="${esc(t.id)}" aria-label="Remove ${esc(t.n)}">${I.x}</button></div>`).join(''),
 settings:()=>headB('Settings')+`<div class="set"><label for="s-mode">Appearance</label><select id="s-mode"><option value="dark">Dark</option><option value="light">Light</option></select></div><div class="set"><label for="s-viz">Visualizer</label><select id="s-viz"><option value="bars">Bars</option><option value="wave">Wave</option><option value="rings">Rings</option><option value="">Off</option></select></div><div class="set"><label for="s-intro">Landing animation</label><select id="s-intro"><option value="1">On</option><option value="">Off</option></select></div><div class="set"><label for="s-sleep">Sleep timer</label><select id="s-sleep"><option value="0">Off</option><option value="15">15 minutes</option><option value="30">30 minutes</option><option value="60">1 hour</option></select></div><div class="set"><span>Listening history</span><button class="pill" data-a="clear">Clear</button></div>${uid?`<div class="set"><span>Profile and everything in it</span><button class="pill" data-a="delme">Delete</button></div>`:''}`};
function results(){
 const r=$('res');if(!r)return;const s=q.trim().toLowerCase();
 if(!s){r.innerHTML=`<div class="quick"><button data-a="go" data-v="mix">Your mix</button><button data-a="go" data-v="quiz">Guess the song</button><button data-a="go" data-v="pls">Playlists</button><button data-a="amb">Ambience</button><button data-a="go" data-v="beat">Make a beat</button><button data-a="go" data-v="stats">Your stats</button></div><h2>Region</h2><div class="row regs">${Object.entries(REG).map(([r,c])=>`<button class="reg" style="background:linear-gradient(${c})" data-a="go" data-v="region" data-x="${r}">${r}</button>`).join('')}</div><h2 style="margin-top:12px">Artists</h2><div class="row">${arts(allA())}</div><h2 style="margin-top:12px">Category</h2><div class="row">${Object.entries(CATS).map(([c,b])=>`<button class="cat" style="background:${b}" data-a="go" data-v="cat" data-x="${c}">${c==='Gym'?art('iron',BW,0):c==='Rain'?art('hills',BW,0):c==='Night'?art('comet',BW,0):''}<span>${c}</span></button>`).join('')}</div><p class="note">Sample artists and songs, made for this demo.</p>`;live();return}
 const a=allA().filter(([,x])=>name(x).toLowerCase().includes(s)),t=TR.filter(x=>(x.n+' '+artistN(x)+' '+albumN(x)).toLowerCase().includes(s));
 r.innerHTML=(a.length?`<h2>Artists</h2><div class="row">${arts(a)}</div>`:'')+(t.length?'<h2>Songs</h2>'+tracks(t):'')+(a.length||t.length?'':`<p class="note">Nothing matches “${esc(q)}”. Try an artist or album name.</p>`);live();
}
function show(y=0){
 const s=stack.at(-1),v=$('view');if(s.v!=='beat')beatStop();if(s.v!=='quiz')qStop();v.innerHTML=V[s.v](s.x);v.scrollTop=y;
 if(s.v==='home'){results();$('find').oninput=e=>{q=e.target.value;results()}}
 if(s.v==='artist'){const r=$('albs');let last=0;r.onscroll=()=>{const m=r.getBoundingClientRect(),c=m.left+m.width/2,b=[...r.children],i=b.map(e=>{const k=e.getBoundingClientRect();return Math.abs(k.left+k.width/2-c)}).reduce((p,d,n,a)=>d<a[p]?n:p,0);if(i!==last){last=i;b.forEach((e,n)=>e.classList.toggle('on',n===i));$('albt').innerHTML=tracks(pageAl[i].l)}}}
 if(s.v==='settings'){$('s-mode').value=mode;$('s-viz').value=vizOn;$('s-sleep').value=sleep;$('s-intro').value=intro?'1':'';$('s-intro').onchange=e=>{intro=!!e.target.value;save('intro',intro)};
  $('s-mode').onchange=e=>{mode=e.target.value;save('mode',mode);theme()};$('s-viz').onchange=e=>{vizOn=e.target.value;save('viz',vizOn);if(!au.paused)loop()};
  $('s-sleep').onchange=e=>{sleep=+e.target.value;clearTimeout(sleepT);if(sleep){sleepT=setTimeout(()=>{au.pause();ambOff();sleep=0},sleep*6e4);say(`Sound stops in ${sleep} minutes`)}}}
 if(s.v==='beat'){$('bpm').oninput=e=>{beat.bpm=+e.target.value;$('bpmo').textContent=beat.bpm;save('beat',beat)};$('bname').oninput=e=>{beat.n=e.target.value;save('beat',beat)}}
 if(s.v==='upload'){$('file').onchange=e=>add(e.target.files);const d=$('drop');d.ondragover=e=>{e.preventDefault();d.classList.add('over')};d.ondragleave=()=>d.classList.remove('over');d.ondrop=e=>{e.preventDefault();add(e.dataTransfer.files)}}
}
const go=(v,x)=>{stack.at(-1).y=$('view').scrollTop;stack.push({v,x});show();arrive()};
const back=()=>{if(stack.length>1){stack.pop();show(stack.at(-1).y);arrive()}};
const theme=()=>$('app').classList.toggle('light',mode==='light');
const putT=t=>idb(s=>s.put({id:t.id,n:t.n,arn:t.arn,alb:t.alb,img:t.img,blob:t.blob,ly:t.ly,beat:t.beat,u:uid}));
/* Reads title, artist, album and cover from an MP3's ID3v2 tag */
async function id3(f){const h=new Uint8Array(await f.slice(0,10).arrayBuffer()),o={},ss=(a,i)=>a[i]<<21|a[i+1]<<14|a[i+2]<<7|a[i+3];if(String.fromCharCode(...h.slice(0,3))!=='ID3'||h[3]<3)return o;
 const d=new Uint8Array(await f.slice(10,10+ss(h,6)).arrayBuffer()),dec=(e,a)=>new TextDecoder(e===3?'utf-8':e===0?'latin1':e===2||a[0]===254?'utf-16be':'utf-16le').decode(a).replace(/[\ufeff\0]/g,'').trim();
 let p=0;if(h[5]&64)p=h[3]>3?ss(d,0):4+(d[0]<<24|d[1]<<16|d[2]<<8|d[3]);
 while(p+10<d.length){const id=String.fromCharCode(...d.slice(p,p+4));if(!/^[A-Z0-9]{4}$/.test(id))break;const n=h[3]>3?ss(d,p+4):(d[p+4]<<24|d[p+5]<<16|d[p+6]<<8|d[p+7])>>>0,b=d.slice(p+10,p+10+n),e=b[0];p+=10+n;
  const k={TIT2:'n',TPE1:'arn',TALB:'alb'}[id];if(k)o[k]=dec(e,b.slice(1)).slice(0,120);
  if(id==='APIC'&&!o.img){let q=1;while(q<b.length&&b[q])q++;const mt=dec(0,b.slice(1,q));q+=2;if(e===1||e===2){while(q<b.length&&(b[q]||b[q+1]))q+=2;q+=2}else{while(q<b.length&&b[q])q++;q++}if(/^image\/(jpe?g|png|webp|gif)$/.test(mt))o.img=new Blob([b.slice(q)],{type:mt})}}
 return o}
async function add(files){
 const l=[...files].filter(f=>/^audio\//.test(f.type)||/\.(mp3|wav|ogg|m4a|flac|aac)$/i.test(f.name));if(!l.length)return say('Choose an audio file');
 let kept=true;for(const f of l){const m=f.name.replace(/\.[^.]+$/,'').split(' - ');let g={};try{g=await id3(f)}catch{}const t={id:'u'+Date.now()+Math.random().toString(36).slice(2,6),n:g.n||(m[1]?m.slice(1).join(' - '):m[0]).slice(0,120),arn:g.arn||(m[1]?m[0].slice(0,80):''),alb:g.alb||'',img:g.img,blob:f,ly:[]};TR.push(t);try{await putT(t)}catch{kept=false}}
 show();say(kept?`${l.length} song${l.length>1?'s':''} added`:'Added for this visit only: browser storage is off');
}

/* ---------- Lyrics, share, queue ---------- */
const lines=t=>{if(!up(t)){const d=lenOf(t),s=d*.12,g=(d*.8-s)/t.ly.length;return t.ly.map((x,i)=>({s:s+i*g,x}))}
 return t.ly.map(x=>{const m=x.match(/^\[(\d+):(\d+(?:\.\d+)?)\]\s*(.*)$/);return m?{s:m[1]*60+ +m[2],x:m[3]}:{s:null,x}}).filter(l=>l.x)};
let litI=-1;
function follow(){const l=lines(cur);let i=-1;l.forEach((o,n)=>{if(o.s!=null&&o.s<=au.currentTime)i=n});if(i===litI)return;litI=i;const b=[...document.querySelectorAll('.lyr button')];b.forEach((e,n)=>e.classList.toggle('on',n===i));if(b[i]){const s=$('sheet');s.scrollTo({top:b[i].offsetTop-s.clientHeight*.32,behavior:'smooth'})}}
const CARDS=['#191919','#600229','#1949a5','#753184','#b01d1d','#1f6b13'];
let ed=null;
const shareText=()=>`Listening to “${cur.n}” by ${artistN(cur)} on Audio Ally${location.protocol==='https:'?' '+location.origin+location.pathname:''}`;
function openSheet(k,edit){
 sheet=k;const e=$('sheet'),t=cur,h=x=>`<div class="top"><h2>${x}</h2><button class="ic" data-a="unsheet" aria-label="Close">${I.x}</button></div>`;
 if(k==='lyrics'){const l=lines(t);e.innerHTML=h('Lyrics')+`<p style="color:var(--soft)">${esc(t.n)}, ${esc(artistN(t))}</p>`+(l.length&&!edit?`<div class="lyr">${l.map(o=>`<button ${o.s==null?'':`data-a="line" data-s="${o.s}"`}>${esc(o.x)}</button>`).join('')}</div>`:`<label for="ly" class="note" style="display:block;text-align:left">Paste the lyrics for this song. Lines that start with a time, like [0:42], follow the music.</label><textarea id="ly">${esc(t.ly.join('\n'))}</textarea><button class="pill solid" data-a="savely">Save lyrics</button>`)+(up(t)&&l.length&&!edit?'<button class="pill" data-a="editly">Edit lyrics</button>':'');litI=-1;follow()}
 if(k==='share'){const u=encodeURIComponent(shareText());e.innerHTML=h('Share')+`<div class="card" style="background:${CARDS[cardC]}">${cover(t)}<b>${esc(t.n)}</b>${esc(artistN(t))}</div><div style="text-align:center;margin-bottom:22px"><button class="pill" data-a="color">Change colour</button></div><div class="go"><button class="pill" data-a="copy">Copy text</button><a class="pill" target="_blank" rel="noopener" href="https://wa.me/?text=${u}">WhatsApp</a><a class="pill" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${u}">X</a><a class="pill" target="_blank" rel="noopener" href="https://www.threads.net/intent/post?text=${u}">Threads</a>${navigator.share?'<button class="pill" data-a="native" style="grid-column:1/-1">More apps</button>':''}</div>`}
 if(k==='queue')e.innerHTML=h('Up next')+'<div style="margin-top:12px">'+tracks(queue.map(by).filter(Boolean))+'</div>';
 if(k==='fx'){const y=e.scrollTop;e.innerHTML=h('Sound')+`<h3>Presets</h3><div class="chips">${Object.keys(PRE).map(p=>`<button class="pill${fx.p===p?' sel':''}" data-a="pre" data-p="${p}">${p}</button>`).join('')}</div>${[['b','Bass'],['m','Mids'],['t','Treble']].map(([i,n])=>`<label class="sl">${n}<input type="range" id="fx-${i}" data-k="${i}" min="-12" max="12" value="${fx[i]}"><output>${fx[i]>0?'+':''}${fx[i]}</output></label>`).join('')}<h3>Speed</h3><div class="chips">${[.75,.85,1,1.25,1.5].map(r=>`<button class="pill${fx.rate===r?' sel':''}" data-a="rate" data-r="${r}">${r}×</button>`).join('')}</div><div class="set"><span>Slowed or sped-up pitch</span><button class="pill${fx.pitch?'':' sel'}" data-a="pitch" aria-pressed="${!fx.pitch}">${fx.pitch?'Off':'On'}</button></div><div class="set"><span>8D: circles your head, use headphones</span><button class="pill${fx.d8?' sel':''}" data-a="d8" aria-pressed="${fx.d8}">${fx.d8?'On':'Off'}</button></div>`;e.scrollTop=y;e.querySelectorAll('[data-k]').forEach(r=>r.oninput=()=>{fx[r.dataset.k]=+r.value;fx.p='';r.nextElementSibling.textContent=(r.value>0?'+':'')+r.value;e.querySelectorAll('[data-a=pre]').forEach(b=>b.classList.remove('sel'));applyFx()})}
 if(k==='extra')e.innerHTML=h('More')+`<div class="menu" style="margin-top:8px">${[['stage','full','Stage mode','Full screen'],['pads','pads','DJ pads',''],['amb','rain','Ambience',''],['addpl','plus','Add to playlist',''],['queue','list','Up next',''],['toart','user','Go to artist','']].map(([a,i,n,x])=>`<button data-a="${a}"><span>${I[i]}</span>${n}${x?`<span>${x}</span>`:''}</button>`).join('')}</div>`;
 if(k==='addpl')e.innerHTML=h('Add to playlist')+`<p style="color:var(--soft)">${esc(t.n)}</p>`+plForm('addnew')+`<div class="menu">${pls.map(p=>{const on=p.ids.includes(t.id);return`<button data-a="pltog" data-p="${p.id}" aria-pressed="${on}"><span class="ic ${on?'on':''}">${on?I.check:I.plus}</span>${esc(p.n)}<span>${cnt(songs(p).length)}</span></button>`}).join('')}</div>`;
 if(k==='amb'){e.innerHTML=h('Ambience')+`<p style="color:var(--soft);margin:6px 0 12px">Mix these under any song, or play them alone.</p>${Object.entries(AMB).map(([i,n])=>`<label class="sl" style="grid-template-columns:96px 1fr 36px">${n}<input type="range" id="am-${i}" data-k="${i}" min="0" max="100" value="${lv[i]||0}"><output>${lv[i]||0}</output></label>`).join('')}<div class="chips" style="margin-top:16px"><button class="pill" data-a="ampre" data-m="rain:60,train:45">Rainy train</button><button class="pill" data-a="ampre" data-m="fire:70,crickets:35">Camp night</button><button class="pill" data-a="ampre" data-m="waves:70">Beach</button><button class="pill" data-a="amoff">Turn off</button></div><p class="note" style="text-align:left">The sleep timer in Settings stops these too.</p>`;e.querySelectorAll('[data-k]').forEach(r=>r.oninput=()=>{r.nextElementSibling.textContent=r.value;ambSet(r.dataset.k,+r.value)})}
 if(k==='pads')e.innerHTML=h('DJ pads')+`<p style="color:var(--soft);margin-top:6px">Tap along with the song, or press keys 1 to 8.</p><div class="pads">${PADS.map(([n,c],i)=>`<button data-a="pad" data-n="${i}" style="--c:${c}">${n}</button>`).join('')}</div><h3>Loop from here</h3><div class="chips">${[1,2,4,8].map(n=>`<button class="pill${ab?.[2]===n?' sel':''}" data-a="loopab" data-n="${n}">${n} sec</button>`).join('')}<button class="pill" data-a="loopab" data-n="0">Off</button></div><div style="text-align:center"><button class="big pp" data-a="toggle" style="position:static;margin:14px auto;width:84px;height:84px" aria-label="Play">${au.paused?I.play:I.pause}</button></div>`;
 if(k==='edit'&&ed)e.innerHTML=h('Edit song')+`<label class="fld">Title<input id="e-n" maxlength="120" value="${esc(ed.n)}"></label><label class="fld">Artist<input id="e-a" maxlength="80" value="${esc(ed.arn||'')}"></label><label class="fld">Album<input id="e-l" maxlength="120" value="${esc(ed.alb||'')}"></label><label class="fld">Cover image<input id="e-c" type="file" accept="image/*"></label><label class="fld">Artist photo<input id="e-p" type="file" accept="image/*"></label><label class="fld">About the artist<textarea id="e-b" maxlength="900">${esc(UA[ed.arn]?.bio||'')}</textarea></label><button class="pill solid" data-a="savesong" style="margin-top:18px">Save song</button>`;
 e.classList.add('in');layers();
}
const unsheet=()=>{sheet='';$('sheet').classList.remove('in');layers()};
const layers=()=>{const p=$('player').classList.contains('in'),s=!!sheet,d=$('drawer').classList.contains('in');$('view').inert=$('mini').inert=p||s||d||land||auth;$('login').inert=land;$('player').inert=!p||s;$('sheet').inert=!s;$('drawer').inert=!d};
let sayT;const say=m=>{$('toast').textContent=m;$('toast').classList.add('in');clearTimeout(sayT);sayT=setTimeout(()=>$('toast').classList.remove('in'),2400)};

/* ---------- Actions ---------- */
const drawer=o=>{$('drawer').classList.toggle('in',o);layers()},player=o=>{$('player').classList.toggle('in',o);layers();if(o&&!au.paused)loop()};
const A={
 logout:()=>{drawer(false);au.pause();beatStop();qStop();ambOff();save('log',log);endS();showLogin()},logclr:b=>{if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Tap again to clear';return}save('logins',sess?[sess]:[]);show();say('Login history cleared')},prof:b=>signIn(b.dataset.n),
 delme:async b=>{if(!uid)return;if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Tap again';return}const me=uid;au.pause();save('profiles',load('profiles',[]).filter(n=>norm(n)!==me));try{Object.keys(localStorage).filter(k=>k.startsWith('aa-'+me+'/')).forEach(k=>localStorage.removeItem(k));for(const r of await idb(x=>x.getAll())||[])if((r.u||'')===me)await idb(x=>x.delete(r.id))}catch{}log={};sess=null;save('logins',load('logins',[]).filter(x=>norm(x.n)!==me));showLogin();say('Profile deleted')},
 fan:b=>playFrom(b.dataset.id,queue),enter:()=>{if(!land)return;land=false;wake();$('land').classList.add('out');layers();setTimeout(()=>{if(!auth)arrive();else{drawLogin();if(matchMedia('(hover:hover)').matches)$('uname').focus({preventScroll:true})}},calm?0:560);setTimeout(()=>$('land').hidden=true,calm?0:1050)},
 extra:()=>openSheet('extra'),pads:()=>openSheet('pads'),amb:()=>{drawer(false);openSheet('amb')},addpl:()=>openSheet('addpl'),toart:()=>{unsheet();A.partist()},stage:()=>{unsheet();stage(true)},unstage:()=>stage(false),
 pad:b=>pad(+b.dataset.n),loopab:b=>{const n=+b.dataset.n,c=au.currentTime,d=au.duration||1e9;ab=n?[Math.max(0,Math.min(c,d-n-.3)),Math.min(c+n,d-.3),n]:null;openSheet('pads');say(n?`Looping ${n} seconds`:'Loop off')},
 ampre:b=>{const m=Object.fromEntries(b.dataset.m.split(',').map(x=>x.split(':')));for(const k in AMB)if(m[k]||lv[k])ambSet(k,+m[k]||0);openSheet('amb')},amoff:()=>ambOff(),
 pltog:b=>{const p=plOf(b.dataset.p),on=p.ids.includes(cur.id);p.ids=on?p.ids.filter(i=>i!==cur.id):[...p.ids,cur.id];savePl();openSheet('addpl');say(on?`Removed from ${p.n}`:`Added to ${p.n}`);if(/^pls?$/.test(stack.at(-1).v))show($('view').scrollTop)},
 plup:b=>{const p=plOf(b.dataset.p),l=songs(p).map(t=>t.id),i=l.indexOf(b.dataset.id);[l[i-1],l[i]]=[l[i],l[i-1]];p.ids=l;savePl();show($('view').scrollTop)},plrm:b=>{const p=plOf(b.dataset.p);p.ids=p.ids.filter(i=>i!==b.dataset.id);savePl();show($('view').scrollTop)},
 pldel:b=>{if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Tap again to delete';return}pls=pls.filter(p=>p.id!==b.dataset.p);savePl();back();say('Playlist deleted')},
 qgo:()=>{wake();qz={n:0,s:0,ok:0,used:[]};qNext()},qre:()=>qPlay(),qnext:()=>{if(qz.n<QN)return qNext();qz.end=true;if(qz.s>best){best=qz.s;save('best',best)}show()},
 qpick:b=>{if(qz.pick)return;const sec=qz.t0?(performance.now()-qz.t0)/1000:20;qStop();qz.pick=b.dataset.id;qz.got=0;if(qz.pick===qz.t.id){qz.ok++;qz.got=Math.max(20,Math.round(100-sec*7));qz.s+=qz.got}show($('view').scrollTop)},
 vinyl:()=>{vinyl=!vinyl;save('vinyl',vinyl);cov();if(vinyl)say('Drag the record to scratch')},fx:()=>openSheet('fx'),
 pre:b=>{const[x,m,t,l]=PRE[b.dataset.p];Object.assign(fx,{p:b.dataset.p,b:x,m,t,lp:l});wake();applyFx();openSheet('fx')},rate:b=>{fx.rate=+b.dataset.r;applyFx();openSheet('fx')},pitch:()=>{fx.pitch=!fx.pitch;applyFx();openSheet('fx')},d8:()=>{fx.d8=!fx.d8;wake();applyFx();openSheet('fx')},
 edit:b=>{ed=by(b.dataset.id);openSheet('edit')},
 savesong:async()=>{const t=ed,v=i=>$(i).value.trim(),ph=$('e-p').files[0],c=$('e-c').files[0];t.n=v('e-n')||t.n;t.arn=v('e-a');t.alb=v('e-l');if(c)t.img=c;let ok=true;try{await putT(t)}catch{ok=false}
  if(t.arn&&(ph||v('e-b')||UA[t.arn])){const r={id:'a:'+(uid?uid+'/':'')+t.arn,arn:t.arn,u:uid,photo:ph||UA[t.arn]?.photo,bio:v('e-b')};UA[t.arn]=r;try{await idb(s=>s.put(r))}catch{ok=false}}unsheet();paint();show();say(ok?'Song saved':'Saved for this visit only')},
 cell:b=>{const r=beat.g[b.dataset.r],s=b.dataset.s;r[s]=r[s]?0:1;b.setAttribute('aria-pressed',!!r[s]);save('beat',beat);if(r[s]&&!bT){wake();if(ctx)voice(ctx,ctx.destination,+b.dataset.r,ctx.currentTime+.02,stepLen(),0)}},
 bar:b=>{bar=+b.dataset.b;const p=!!bT;show($('view').scrollTop)},wipe:()=>{beat.g=beat.g.map(r=>r.map(()=>0));save('beat',beat);show($('view').scrollTop)},
 rand:()=>{const d=[[.95,.1,.5,.15],[0,.04,.95,.1],[.9,.35,.9,.35],[.8,.2,.4,.3],[.6,.03,.15,.05],[.25,.15,.35,.2]];beat.g=d.map((p,n)=>[...Array(16)].map((_,i)=>n===1?+(i%8===4||Math.random()<.07):+(Math.random()<p[i%4]*(n===4&&i%8?.4:1))));save('beat',beat);show($('view').scrollTop)},
 bplay:()=>bT?beatStop():beatGo(),
 bsave:async b=>{if(!beat.g.flat().some(Boolean))return say('Add a few steps first');beatStop();b.disabled=true;const L=stepLen(),n=16*16,ac=new OfflineAudioContext(1,Math.ceil((n*L+1.5)*SR),SR),o=ac.createGain();o.gain.value=.7;o.connect(ac.destination);for(let i=0;i<n;i++)beat.g.forEach((r,k)=>{const br=Math.floor(i/16);if(r[i%16]&&!(br<2&&k<2)&&!(br===15&&k<3))voice(ac,o,k,i*L,L,CH[br%4])});
  const t={id:'u'+Date.now(),n:beat.n.trim()||'My beat',arn:user||OWNER,alb:'Beats',blob:wav((await ac.startRendering()).getChannelData(0)),ly:[],beat:1};TR.push(t);b.disabled=false;let ok=true;try{await putT(t)}catch{ok=false}playFrom(t.id,TR.filter(up).map(x=>x.id));player(true);say(ok?'Saved to your library':'Saved for this visit only')},
 play:b=>{const l=b.dataset.l.split(',');if(cur.id===b.dataset.id&&au.src&&!au.paused)return player(true);playFrom(b.dataset.id,l);if(!sheet)player(true)},
 toggle:()=>{if(!au.src)return playFrom(cur.id);au.paused?start():au.pause()},
 next:()=>{wake();cue(by(step(1)),true)},prev:()=>{wake();au.currentTime>3?seek(0):cue(by(step(-1)),true)},
 shuffle:()=>{shuffle=!shuffle;paint();say(shuffle?'Shuffle on':'Shuffle off')},repeat:()=>{repeat=!repeat;paint();say(repeat?'Repeating this song':'Repeat off')},
 like:()=>{const on=likes.includes(cur.id);likes=on?likes.filter(i=>i!==cur.id):[cur.id,...likes];save('likes',likes);paint();say(on?'Removed from your library':'Added to your library');if(stack.at(-1).v==='library')show()},
 player:()=>player(true),close:()=>player(false),lyrics:()=>openSheet('lyrics'),share:()=>openSheet('share'),queue:()=>openSheet('queue'),unsheet,
 line:b=>{seek(+b.dataset.s+.05);if(au.paused)start()},editly:()=>openSheet('lyrics',true),
 savely:async()=>{cur.ly=$('ly').value.split('\n').map(s=>s.trim()).filter(Boolean);try{await putT(cur)}catch{}openSheet('lyrics')},
 native:()=>navigator.share({title:'Audio Ally',text:shareText()}).catch(()=>{}),
 color:()=>{cardC=(cardC+1)%CARDS.length;openSheet('share')},copy:async()=>{try{await navigator.clipboard.writeText(shareText());say('Copied')}catch{say(shareText())}},
 partist:()=>{player(false);up(cur)&&!cur.arn?go('upload'):go('artist',keyOf(cur))},
 menu:()=>drawer(true),shut:(b,e)=>{if(e.target===b)drawer(false)},go:b=>{drawer(false);go(b.dataset.v,b.dataset.x)},back,
 alb:b=>{if(b.classList.contains('on')){const l=pageAl[[...b.parentNode.children].indexOf(b)].l;playFrom(l[0].id,l.map(t=>t.id));return player(true)}b.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'})},more:b=>{const c=$('bio').classList.toggle('cut');b.textContent=c?'Read more':'Show less'},
 clear:()=>{hist=[];save('hist',hist);say('History cleared')},
 del:async b=>{const id=b.dataset.id;if(cur.id===id){au.pause();cue(TR[0],false)}TR=TR.filter(t=>t.id!==id);likes=likes.filter(i=>i!==id);save('likes',likes);try{await idb(s=>s.delete(id))}catch{}show()}};
for(const r of[$('app'),$('show'),$('sdr')])r.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b,e)});
$('app').addEventListener('submit',e=>{e.preventDefault();if(e.target.dataset.f==='login')return signIn($('uname').value);const f=e.target.dataset.f,p=newPl($('sheet').contains(e.target)?e.target.querySelector('input').value:$('pl-n').value);if(f==='addnew'){p.ids=[cur.id];savePl();openSheet('addpl');say(`Added to ${p.n}`);if(stack.at(-1).v==='pls')show()}else show()});
addEventListener('keydown',e=>{if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;
 if(land){if(e.key==='Escape')A.enter();return}if(auth)return;
 if(sheet==='pads'&&/^[1-8]$/.test(e.key))return pad(e.key-1);
 if(e.key==='Escape'){if(stg)stage(false);else if($('drawer').classList.contains('in'))drawer(false);else if(sheet)unsheet();else if($('player').classList.contains('in'))player(false);else back()}
 else if(e.key===' '&&e.target.tagName!=='BUTTON'&&e.target.tagName!=='A'){e.preventDefault();A.toggle()}
 else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();seek(au.currentTime+(e.key==='ArrowRight'?5:-5))}});
/* Swipe the cover: left for next, right for previous, down to close */
let sw,sc=null;const ang=e=>{const r=$('pcv').getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI};
$('pcv').style.touchAction='none';$('pcv').onpointerdown=e=>{$('pcv').setPointerCapture(e.pointerId);if(vinyl){wake();sc={a:ang(e),t:au.currentTime,go:!au.paused,w:performance.now()};au.pause();turn()}else sw=[e.clientX,e.clientY]};
$('pcv').onpointermove=e=>{if(!sc)return;const a=ang(e),n=performance.now();let d=a-sc.a;d=d>180?d-360:d<-180?d+360:d;const v=Math.min(1,Math.abs(d)/Math.max(8,n-sc.w)/1.2);sc.a=a;sc.w=n;sc.t=Math.min((au.duration||1)-.2,Math.max(0,sc.t+d/200));au.currentTime=lt=sc.t;turn();
 if(scr){const T=ctx.currentTime;scr.g.gain.cancelScheduledValues(T);scr.g.gain.setTargetAtTime(v*.5,T,.008);scr.g.gain.setTargetAtTime(0,T+.05,.03);scr.f.frequency.setTargetAtTime(d>0?700+v*2600:450+v*1500,T,.01)}};
$('pcv').onpointercancel=()=>{const s=sc;sc=sw=null;if(s?.go)start()};
$('pcv').onpointerup=e=>{if(sc)return $('pcv').onpointercancel();if(!sw)return;const x=e.clientX-sw[0],y=e.clientY-sw[1];sw=null;if(y>70&&y>Math.abs(x))player(false);else if(x<-50)A.next();else if(x>50)A.prev()};
if('mediaSession'in navigator)for(const[k,f]of[['play',()=>start()],['pause',()=>au.pause()],['nexttrack',A.next],['previoustrack',A.prev]])try{navigator.mediaSession.setActionHandler(k,f)}catch{}

addEventListener('pagehide',()=>{if(!auth&&user){save('log',log);beatS()}});
/* ---------- Around the phone: song title, live lyric, the next three covers ---------- */
function nowLine(){let x='';for(const o of lines(cur))if(o.s!=null&&o.s<=au.currentTime)x=o.x;return x}
function sideLine(){const x=au.currentTime>.5?nowLine():'';if($('sdl').textContent!==x)$('sdl').textContent=x}
function side(){$('sdt').innerHTML=$('pt').innerHTML;$('sda').textContent=artistN(cur)+(up(cur)&&!cur.alb?'':', '+albumN(cur));const l=queue.map(by).filter(Boolean),i=l.indexOf(cur),n=[1,2,3].map(k=>l[(i+k)%l.length]).filter((t,k,a)=>t&&t!==cur&&a.indexOf(t)===k);
 $('fan').innerHTML=n.map((t,k)=>`<button data-a="fan" data-id="${esc(t.id)}" style="--k:${k}" aria-label="Play ${esc(t.n)}">${cover(t)}</button>`).join('');const say2=t=>{$('sdn').innerHTML=t?`${esc(t.n)}<span>${esc(artistN(t))}</span>`:''};say2(n[0]);[...$('fan').children].forEach((b,k)=>{b.onpointerenter=()=>say2(n[k]);b.onpointerleave=()=>say2(n[0])});$('sdr').style.visibility=n.length?'':'hidden';sideLine()}

/* ---------- Background: contour waves in the album's colours. Bass swells them, the pointer bends them ---------- */
{const c=$('bgc'),x=c.getContext('2d'),rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mx=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),css=a=>`rgb(${a.map(Math.round)})`,K=[8,14,16];
 let col=null,ph=0,en=0,avg=0,rip=[],px=-999,py=-999,tx=-999,ty=-999,last=0,fq=new Uint8Array(128);
 const pal=()=>(up(cur)?(cur.beat?['#753184','#4a1c5c','#1d0b29','#e9b8ff']:['#3f486b','#262935','#11131c','#a6ff5f']):[0,1,2,4].map(i=>ALBUMS[cur.al].p[i])).map(rgb);
 const draw=now=>{const w=innerWidth,h=innerHeight;if(c.width!==w||c.height!==h){c.width=w;c.height=h}const dt=Math.min(60,now-last)/1000;last=now;
  const P=pal();col=col&&!calm?col.map((a,i)=>mx(a,P[i],.05)):P;let low=0;if(an&&!au.paused){an.getByteFrequencyData(fq);low=(fq[1]+fq[2]+fq[3]+fq[4])/1020}en+=(low-en)*.14;if(low>avg*1.14&&low>.45&&(!rip.length||rip.at(-1)>.22))rip.push(0);avg+=(low-avg)*.1;
  ph+=dt*(.16+en*.5);px+=(tx-px)*.08;py+=(ty-py)*.08;
  const N=8,st=20,amp=h*(.055+en*.05),Y=(k,i)=>{const u=i/w*6.283;let y=h*(k/N*1.25-.1)+Math.sin(u*.8+ph+k*.55)*amp*1.5+Math.sin(u*1.9-ph*1.3+k*.9)*amp*.7+Math.cos(u*.5+ph*.6-k*.3)*amp;const dx=i-px,dy=y-py;return y+Math.sign(dy||1)*46*Math.exp(-(dx*dx+dy*dy)/26000)};
  x.fillStyle=css(mx(col[2],K,.35));x.fillRect(0,0,w,h);
  for(let k=0;k<N;k++){const t=k/(N-1),f=mx(t<.5?mx(col[2],col[1],t*2):mx(col[1],col[0],t*2-1),K,.28);x.fillStyle=css(f);x.beginPath();x.moveTo(-5,h+5);for(let i=-st;i<=w+st;i+=st)x.lineTo(i,Y(k,i));x.lineTo(w+5,h+5);x.fill();
   x.lineWidth=1.4;x.strokeStyle=css(mx(f,col[3],.3));for(let m=0;m<4;m++){x.globalAlpha=.75-m*.16;x.beginPath();for(let i=-st;i<=w+st;i+=st)x.lineTo(i,Y(k+m*.2,i));x.stroke()}x.globalAlpha=1}
  rip=rip.map(r=>r+dt*.75).filter(r=>r<1);const b=Math.min(h*.5,430);x.strokeStyle=css(col[3]);for(const r of rip){x.globalAlpha=(1-r)*.5;x.lineWidth=5*(1-r)+1;x.beginPath();x.roundRect(w/2-b*.47-r*170,h/2-b*.98-r*170,b*.94+r*340,b*1.96+r*340,60+r*150);x.stroke()}x.globalAlpha=1};
 let pv=0;const big=matchMedia('(min-width:601px)'),tickBg=n=>{if(!document.hidden&&big.matches&&!stg&&n-pv>30){pv=n;draw(n)}requestAnimationFrame(tickBg)};
 if(calm){const o=side;const re=()=>draw(performance.now());addEventListener('resize',re);new MutationObserver(re).observe($('sdt'),{childList:true});re()}else requestAnimationFrame(tickBg);
 /* The phone leans toward the pointer while the pointer is outside it, and sits flat for use */
 const f=document.querySelector('.phone');if(!calm)addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!big.matches)return;tx=e.clientX;ty=e.clientY;f.style.transform=f.contains(e.target)||e.buttons?'':`perspective(1400px) rotateY(${(e.clientX/innerWidth-.5)*18}deg) rotateX(${(.5-e.clientY/innerHeight)*10}deg)`})}

/* Tiles tilt toward the pointer */
{let last;const off=()=>{last?.style.removeProperty('--rx');last?.style.removeProperty('--ry');last=null};if(!calm){$('view').addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const t=e.target.closest('.art,.reg,.cat,.albs button');if(t!==last)off();if(!t||e.buttons)return;last=t;const b=t.getBoundingClientRect();t.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*26+'deg');t.style.setProperty('--rx',(.5-(e.clientY-b.top)/b.height)*22+'deg')});$('view').addEventListener('pointerleave',off)}}
/* Mouse drag for every sideways row (touch already scrolls them natively) */
{let d=null;const v=$('view');
v.addEventListener('pointerdown',e=>{const r=e.target.closest('.row,.quick');if(!r||e.pointerType!=='mouse'||e.button||r.scrollWidth<=r.clientWidth+1)return;clearTimeout(r.snapT);d={r,x:e.clientX,s:r.scrollLeft,lx:e.clientX,lt:e.timeStamp,v:0,on:false}});
addEventListener('pointermove',e=>{if(!d)return;if(!(e.buttons&1))return end();const m=e.clientX-d.x;if(!d.on){if(Math.abs(m)<6)return;d.on=true;d.r.style.scrollSnapType='none';d.r.classList.add('held')}
 const t=Math.max(1,e.timeStamp-d.lt);d.v=d.v*.6+(e.clientX-d.lx)/t*.4;d.lx=e.clientX;d.lt=e.timeStamp;d.r.scrollLeft=d.s-m});
const end=e=>{if(!d)return;const{r,on}=d,vel=e&&e.timeStamp-d.lt>90?0:d.v;d=null;if(!on)return;r.classList.remove('held');
 addEventListener('click',stop,{capture:true,once:true});setTimeout(()=>removeEventListener('click',stop,true),0);
 const mid=r.classList.contains('albs'),max=r.scrollWidth-r.clientWidth,want=r.scrollLeft-vel*260,R=r.getBoundingClientRect(),pad=parseFloat(getComputedStyle(r).paddingLeft),
 to=[...r.children].map(c=>{const b=c.getBoundingClientRect(),x=b.left-R.left+r.scrollLeft;return Math.min(max,Math.max(0,mid?x+b.width/2-R.width/2:x-pad))}).concat(max).reduce((a,b)=>Math.abs(b-want)<Math.abs(a-want)?b:a);
 r.scrollTo({left:to,behavior:calm?'auto':'smooth'});r.snapT=setTimeout(()=>r.style.scrollSnapType='',600)},stop=e=>{e.stopPropagation();e.preventDefault()};
addEventListener('pointerup',end);addEventListener('pointercancel',end);v.addEventListener('dragstart',e=>e.preventDefault())}

/* ---------- Boot ---------- */
const BASE=TR;
function drawLogin(){const l=[OWNER,...load('profiles',[])];$('pros').innerHTML=l.map((n,i)=>`<button data-a="prof" data-n="${esc(n)}" style="--n:${i}">${avatar(n)}${esc(n)}</button>`).join('');const h=load('logins',[]).slice(0,5);$('lgs').innerHTML=h.map(x=>logRow(x,true)).join('');$('lgh').hidden=!h.length;lookAt()}
function lookAt(){const n=$('uname').value.trim(),a=n?ini(n):'?',o=$('lava').textContent;$('lava').innerHTML=avatar(n||OWNER);const e=$('lava').firstChild;e.textContent=a;if(o!==a)e.classList.add('tick');$('lhi').textContent=n?`Hi, ${n.split(/\s+/)[0]}`:'Who’s listening?'}
$('uname').oninput=lookAt;
function showLogin(){auth=true;unsheet();$('player').classList.remove('in');$('uname').value='';const e=$('login');e.hidden=false;void e.offsetWidth;e.classList.remove('out');drawLogin();layers()}
async function signIn(n){n=n.trim().replace(/\s+/g,' ').slice(0,40);if(n===n.toLowerCase())n=n.replace(/(^|\s)\S/gu,c=>c.toUpperCase());if(!n){$('uname').focus();return say('Type your name first')}
 const known=[OWNER,...load('profiles',[])].find(x=>norm(x)===norm(n));if(!known)save('profiles',[...load('profiles',[]),n]);wake();await openUser(known||n);newS(user);$('login').classList.add('out');setTimeout(()=>{if(!auth)$('login').hidden=true},calm?0:520);arrive();say(known?`Welcome back, ${user.split(' ')[0]}`:`Welcome, ${user.split(' ')[0]}`)}
/* Loads one person's data; nothing carries over from the last profile */
async function openUser(n,s){
 uid=norm(n)===norm(OWNER)?'':norm(n);user=uid?n:OWNER;
 likes=load('likes',[]);hist=load('hist',[]);mode=load('mode','dark');vizOn=load('viz','bars');if(vizOn===true)vizOn='bars';vinyl=load('vinyl',false);fx={p:'Flat',b:0,m:0,t:0,lp:0,d8:false,rate:1,pitch:true,...load('fx',{})};log=load('log',{});beat=load('beat',null);if(!Array.isArray(beat?.g))beat=freshBeat();pls=load('pls',[]);best=load('best',0);qz=null;ab=null;shuffle=repeat=false;bar=0;q='';stack=[{v:'home'}];
 for(const k in UA)delete UA[k];TR=[...BASE];try{for(const r of await idb(x=>x.getAll())||[]){if((r.u||'')!==uid)continue;r.id.startsWith('a:')?UA[r.arn??r.id.slice(2)]=r:TR.push(r)}}catch{}
 queue=TR.map(t=>t.id);cur=by(load('last','rain'))||TR[0];let pos=0;
 if(s?.stack?.every(x=>V[x.v])){stack=s.stack;q=s.q||'';queue=s.queue||queue;pos=s.t||0;cur=by(s.cur)||cur}
 $('who').innerHTML=avatar(user)+esc(user);auth=false;theme();applyFx();show();layers();if(s?.open)player(true);cue(cur,false,pos)}
async function boot(s){
 if(intro&&!s?.user){land=true;$('word').innerHTML=['AUDIO','ALLY'].map((w,k)=>`<span aria-hidden="true">${[...w].map((c,i)=>`<i style="--i:${i+k*5}">${c}</i>`).join('')}</span>`).join('');$('enter').focus({preventScroll:true})}else $('land').hidden=true;
 const ck=()=>{const d=new Date();$('clk').textContent=(d.getHours()%12||12)+':'+String(d.getMinutes()).padStart(2,'0')};ck();setInterval(ck,1e4);
 if(s?.user){await openUser(s.user,s);sess=load('logins',[]).find(x=>x.id===s.sess)||null}else{showLogin();cue(cur,false)}
}
boot();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
