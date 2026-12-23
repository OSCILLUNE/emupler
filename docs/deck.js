/* One launcher instance. The two surfaces share state, LEDs, sound and inputs. */
(()=>{
'use strict';
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
const deck=$('#deck'),lcd=$('#lcd'),mpc=$('#mpc'),film=$('#demo'),encoder=$('#encoder'),slider=$('#fxslider');
const pads=all('[data-pad]'),soft=all('.soft button span'),fx=all('[data-fx]'),quick=all('[data-quick]');
const motion=()=>!document.body.classList.contains('paused')&&!film.open;
let ctx,master;
function audio(){
 if(!ctx){
  ctx=new (window.AudioContext||window.webkitAudioContext)();
  master=ctx.createGain();master.gain.value=.63;master.connect(ctx.destination)
 }
 if(ctx.state==='suspended')ctx.resume().catch(()=>{});
}
function sound(type,vol=1){
 try{
  audio();
  const t=ctx.currentTime;
  const tone=(f,delay,dur,wave,level,end)=>{
   const at=t+delay,o=ctx.createOscillator(),gain=ctx.createGain();
   o.type=wave;o.frequency.setValueAtTime(f,at);if(end)o.frequency.exponentialRampToValueAtTime(end,at+dur);
   gain.gain.setValueAtTime(.00001,at);gain.gain.linearRampToValueAtTime(Math.max(.00001,level*vol),at+.005);
   gain.gain.exponentialRampToValueAtTime(.00001,at+dur);
   o.connect(gain).connect(master);o.start(at);o.stop(at+dur+.02)
  };
  if(type==='fire')tone(880,0,.14,'square',.08,125);
  else if(type==='jump')tone(220,0,.19,'triangle',.2,740);
  else ({launch:[392,523,659],coin:[880,1318],win:[523,659,784,1046,1318,1568],wave:[587,659,587]}[type]||[]).forEach((f,i)=>tone(f,i*.067,.21,'square',.062))
 }catch{ /* Controls remain available on a silent device. */ }
}
const app=window.makeLauncher(sound,!matchMedia('(prefers-reduced-motion: reduce)').matches);
const bird=new Image();bird.width=128;bird.height=120;
const draw=window.makeLCD(lcd,bird);
let device=null,live=true,force=true,last=0,raf=0,past='',before='',fallback=null;
function previews(){
 for(const b of all('.looks button')){
  const trial=window.makeLauncher();trial.quick(+b.dataset.quick);trial.tick(.8);
  const s=trial.read();s.game.age=5;s.game.moving=true;s.game.step=.85;s.game.x=89;s.game.target=[225,171];
  window.makeLCD(b.querySelector('canvas'),bird)(s)
 }
 force=true;wake()
}
bird.onload=()=>{previews();window.dispatchEvent(new CustomEvent('emu-guide-art',{detail:bird}))};window.emuGuideBird=bird;bird.src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTIwIj4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0icGx1bWVzIiB4Mj0iLjgiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjNjA0NDUzIi8+PHN0b3Agb2Zmc2V0PSIuNiIgc3RvcC1jb2xvcj0iI2JjOGQ3YiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzc5NTk2NiIvPjwvbGluZWFyR3JhZGllbnQ+CjxsaW5lYXJHcmFkaWVudCBpZD0iY3VwIiB4Mj0iLjkiIHkyPSIuNiI+PHN0b3Agc3RvcC1jb2xvcj0iI2Y4YzVmZiIvPjxzdG9wIG9mZnNldD0iLjc4IiBzdG9wLWNvbG9yPSIjYzI3N2ZmIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNjQ1NGNmIi8+PC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8ZyBzdHJva2U9IiMwYTBiMWMiIHN0cm9rZS13aWR0aD0iMy4zIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2UtbGluZWNhcD0icm91bmQiPgo8cGF0aCBmaWxsPSJ1cmwoI3BsdW1lcykiIGQ9Ik0yMiAxMTZRNDYgOTkgNDIgNzlMMzIgOTIgMzggNzMgMTggODIgMjIgNDYgMyA1NSAxNSAzNiA0IDM4UTkgMjMgMjUgMjFMMTEgMTkgMzEgMTIgMjIgNiA0NiAxMCA0MyAyIDU5IDEyIDcyIDkgOTEgMjIgOTIgNlExMDAgMTYgOTcgMzAgMTEwIDE3IDEyMyAyNkwxMDcgMzZRMTIyIDMzIDEyNiA0M0wxMDkgNDUgMTIyIDU2IDEwOCA1NFExMTQgNjQgMTA1IDc0TDgxIDgxIDYyIDgyIDY4IDk3IDU5IDkzIDY2IDExMSA1MyAxMDMgNTUgMTE2IDQwIDExMloiLz4KPHBhdGggZmlsbD0iI2Q5YWE4YSIgc3Ryb2tlPSJub25lIiBkPSJNMjYgMTE0UTUwIDk0IDQ5IDc1TDYwIDc5IDU2IDg3IDYxIDk1IDUzIDkxIDU3IDEwMyA0OCA5OCA0MyAxMTFaIi8+CjxwYXRoIGZpbGw9IiM1MzNjNTAiIHN0cm9rZT0ibm9uZSIgZD0iTTM3IDMzIDE5IDM2IDMxIDI3IDE2IDI4IDM2IDIwIDUzIDIyIDQwIDEyIDU5IDIwIDc5IDQxIDU5IDMxIDYzIDM5IDQ4IDM0IDQ2IDY1IDM0IDc5WiIvPgo8cGF0aCBmaWxsPSIjZTFhZTk0IiBzdHJva2U9Im5vbmUiIGQ9Ik01NyAzNyA3MSAzOCA1OCAyOSA3OCAzNSA2OCAyMyA4NCAzNCA4MCAyMiA5MSAzOCAxMDMgMjggOTYgNDEgMTEwIDM5IDk0IDQ4IDg5IDU2IDc1IDQ0WiIvPgo8cGF0aCBmaWxsPSIjMjUxZTM1IiBkPSJNMTkgNDhDMjkgLTcgODQgLTMgOTQgMjhMODUgMjJDNzAgOSA0MiAxNiAzMiA0OFoiLz4KPHBhdGggc3Ryb2tlPSIjMTNlYWZmIiBzdHJva2Utd2lkdGg9IjUuNSIgZmlsbD0ibm9uZSIgZD0iTTI0IDM5QzM1IDQgNjggLTQgODggMTgiLz4KPHBhdGggZmlsbD0iIzE1MTUyOCIgZD0iTTM1IDMyUTUzIDMyIDUxIDU5VDMwIDg0TDE1IDc5IDE2IDMyWiIvPgo8cGF0aCBmaWxsPSJ1cmwoI2N1cCkiIGQ9Ik0xMSA0MSAxOSAyM1EyOSAxOSAzOSAyOUwyOSA0NVoiLz4KPGVsbGlwc2UgY3g9IjIyIiBjeT0iNTkiIHJ4PSIxOSIgcnk9IjI0IiBmaWxsPSJ1cmwoI2N1cCkiLz4KPGVsbGlwc2UgY3g9IjE4IiBjeT0iNTkiIHJ4PSIxNCIgcnk9IjE5IiBmaWxsPSIjMDRlN2ZkIiBzdHJva2Utd2lkdGg9IjIuNiIvPgo8ZWxsaXBzZSBjeD0iMTgiIGN5PSI1OSIgcng9IjEwIiByeT0iMTUiIGZpbGw9IiMyMjI0MzkiIHN0cm9rZS13aWR0aD0iMiIvPgo8cGF0aCBzdHJva2U9IiM2NTc1OGQiIHN0cm9rZS13aWR0aD0iMiIgZD0iTTExIDYwUTEyIDQ4IDE5IDQ4Ii8+CjxwYXRoIHN0cm9rZT0iIzEyZTdmZiIgc3Ryb2tlLXdpZHRoPSIzLjMiIGZpbGw9Im5vbmUiIGQ9Ik0xNiA4M3EtNiAxMCAxIDExYzcgMSA1IC02IC0yIC0xcy0yIDEyIDIgMTAgMCAtNyAtNCAtMiAtMSAxMSAzIDEzIi8+CjxwYXRoIGZpbGw9IiNmZmZhZTkiIGQ9Ik01NiA0NVE2OSA0NCA4NyA2NEM2NSA3NCA1MyA2MSA1NiA0NVpNOTQgNjUgMTA2IDU0UTExMCA3MiA5OSA3MloiLz4KPGVsbGlwc2UgZmlsbD0iIzA5MDgxYSIgY3g9Ijc3IiBjeT0iNjAiIHJ4PSI0IiByeT0iNiIvPjxlbGxpcHNlIGZpbGw9IiMwOTA4MWEiIGN4PSIxMDAiIGN5PSI2NiIgcng9IjIuNCIgcnk9IjQiLz4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSI0IiBkPSJNNTEgNDRRNjMgMzggODggNjNMODcgNTVNOTQgNjQgMTA4IDUyIi8+CjxwYXRoIGZpbGw9IiMyMTE0MjYiIGQ9Ik01NSA2OFE3MiA3NCA4OCA3OUw4OCA5MlE4NyAxMDIgNzQgODhaIi8+CjxwYXRoIGZpbGw9IiNmZjUzNjQiIHN0cm9rZT0ibm9uZSIgZD0iTTY5IDc4IDg1IDkxUTg1IDgxIDc4IDgzWiIvPgo8cGF0aCBmaWxsPSIjOThhMWJiIiBkPSJNNTQgNjhRNjYgNzYgODUgNjZROTIgNjMgOTcgNjdRMTI3IDg3IDEyMiA5NFE5OSA4MiA4MCA4MFE2NiA3NyA1NCA2OFoiLz4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZDlkNGRiIiBzdHJva2Utd2lkdGg9IjIiIGQ9Ik04MSA3MFE5MCA2NiA5NSA2OEwxMDkgNzkiLz4KPHBhdGggZD0iTTk3IDcyIDEwMSA3NU01MiA2OVE1MyA2NSA1NyA2NiIvPgo8L2c+PC9zdmc+Cg==';
const pressed=(b,v)=>{const a=String(v);if(b.getAttribute('aria-pressed')!==a)b.setAttribute('aria-pressed',a)};
function tip(s){
 if(s.screen==='home')return 'Turn DATA to browse, then press to open. You can also tap the cartridges.';
 if(s.screen==='library'){
  if(!s.entry)return 'Choose a system with + or −. SAMPLE SELECT adds a title to Favorites.';
  if(s.entry.folder)return 'Press DATA to open Demoscene. STOP returns to the previous list.';
  return 'Press DATA to play. Use − / + to switch libraries.'+(s.items.length>6?' PAD BANK turns the page.':' Lit pads preview game controls.')
 }
 if(s.screen==='game'){
  const g=s.game;
  return g.paused?'Press TAP TEMPO to resume.':s.quit?'Press B3 again to exit.':'Collect eight tapes. Use the arrows to move and '+(g.item.badge==='2600'?'FIRE':'pad 4')+' to shoot. B3 twice exits.'
 }
 if(s.screen==='media')return 'Turn K1 to seek. B2 '+(s.sys===16?'opens Trim.':'changes the visualizer.')+' This preview uses a synthesized tone.';
 if(s.screen==='state'||s.screen==='save')return 'This demo keeps changes in memory only. They disappear on reload.';
 if(s.screen==='off'||s.screen==='boot')return 'Press DATA to open Home.';
 return 'Turn DATA to select. Press to open. Use STOP or B3 to go back.'
}
function paint(s,lights){
 const key=[s.screen,s.sys,s.row,s.folder?.length,s.theme,s.fxId,s.angle,s.showLab,s.showEmpty,s.shift,s.game?.paused,s.quit>0,s.entry?.name,s.menu,s.playing].join('|');
 if(key!==past){
  past=key;
  const labels=['home','library'].includes(s.screen)?[s.showLab?'Hide lab':'Show lab',s.showEmpty?'Hide empty':'Show empty','Settings']:s.screen==='game'?['State','Help','Exit ×2']:s.screen==='media'?['',s.sys===16?'Trim':'View','Back']:['','','Back'];
  soft.forEach((v,i)=>{v.textContent=labels[i];v.parentElement.disabled=!labels[i]});

  quick.forEach(b=>pressed(b,s.screen==='game'&&+b.dataset.quick===s.sys));
  fx.forEach((b,i)=>pressed(b,i===s.fxId));
  slider.value=s.fxId;slider.setAttribute('aria-valuetext',s.fx);
  encoder.style.setProperty('--spin',s.angle+'deg');
  $('#tip').textContent=tip(s);
  pressed($('[data-key="shift"]'),s.shift);
  deck.classList.toggle('ingame',s.screen==='game');
  const avail={
   bank:s.screen==='library'&&s.items.length>6,select:s.screen==='library'&&s.entry&&!s.entry.folder||s.screen==='game'&&s.game.item.profile==='SMS',
   shift:['home','library'].includes(s.screen),tap:s.screen==='game',sample:s.screen==='game',
   k1:s.screen==='media',minus:['library','interface','help'].includes(s.screen),plus:['library','interface','help'].includes(s.screen),
   play:['game','media','mediaList','save'].includes(s.screen),stop:!['home','game','off','boot'].includes(s.screen)
  };
  for(let b of all('[data-key]')){
   const k=b.dataset.key;
   b.disabled=k in avail&&!avail[k]
  }
 }
 for(const b of pads){
  const n=+b.dataset.pad,l=lights[n-1],k=l.color+l.action+l.off+l.on;
  if(b.last===k)continue;b.last=k;b.dataset.action=l.action;
  b.style.setProperty('--led',l.color);
  const [red,green,blue]=l.color.slice(1).match(/../g).map(a=>parseInt(a,16));
  b.style.setProperty('--inkpad',red*.299+green*.587+blue*.114>134?'#130f27':'#fff');
  b.querySelector('b').textContent=l.label;
  b.classList.toggle('lit',l.on);b.classList.toggle('off',l.off);
  b.classList.toggle('symbol',l.label.length===1);
  b.setAttribute('aria-label','Pad '+n+(l.action?' '+l.action.replace('_',' '):l.label?' '+l.label:''));
  b.title=l.action||l.label||'Pad '+n
 }
}
function wake(){if(!raf)raf=requestAnimationFrame(frame)}
function invalidate(){force=true;wake()}
function frame(now){
 raf=0;if(document.hidden||film.open||(!live&&!deck.open)){last=0;return}
 if(!force&&now-last<31){wake();return}
 let dt=last?Math.min(.08,(now-last)/1000):0;last=now;
 app.tick(dt,motion());const s=app.read(),lights=app.lights();
 const hash=[s.screen,s.sys,s.row,s.entry?.name,s.menu,s.fxId,s.toast,s.shift,s.theme,s.volume,s.bright,s.showLab,s.showEmpty,s.list,s.details,s.setting,s.media,s.position,s.playing,s.slide].join('~');
 const change=force||before!==hash||s.screen==='boot'||s.screen==='game'&&!s.game.paused;
 if(change){draw(s);before=hash}
 if(deck.open)paint(s,lights);
 else {
  device?.refresh(lights,s.fxId,s.angle,change);
  fallback?.(lights,change)
 }
 force=false;
 if(s.screen==='boot'||s.screen==='game'&&!s.game.paused||s.playing||s.slide||s.toast||s.quit||lights.some(l=>l.on)||motion()&&s.fxId<2&&!['game','library','state'].includes(s.screen))wake()
}
function focusLCD(){if(deck.open)lcd.focus({preventScroll:true})}
function open(){
 if(!deck.open){app.skip();deck.showModal();document.body.classList.add('watching');deck.scrollTop=0;past='';focusLCD()}
 invalidate()
}
all('[data-zoom]').forEach(b=>b.onclick=()=>open());
const track=$('#sunset-slot'),musicBtn=$('#to-music'),musicLabel=$('#music-label');
function syncMusic(){const on=!track.paused;musicBtn.setAttribute('aria-pressed',String(on));musicLabel.textContent=on?'Pause music':'Music'}
musicBtn.setAttribute('aria-pressed','false');
musicBtn.title='Play Sunset Slot';
musicBtn.onclick=async()=>{if(!track.paused){track.pause();return}try{await track.play()}catch{musicLabel.textContent='Audio unavailable'}};
track.addEventListener('play',syncMusic);track.addEventListener('pause',syncMusic);track.addEventListener('ended',syncMusic);
$('#leave').onclick=()=>deck.close();
deck.onclick=e=>{if(e.target===deck)deck.close()};
deck.onclose=()=>{
 $('#help').hidden=true;$('#hint').setAttribute('aria-expanded','false');
 document.body.classList.remove('watching');app.silence();device?.wake();invalidate()
};
$('#hint').onclick=()=>{
 const panel=$('#help');panel.hidden=!panel.hidden;$('#hint').setAttribute('aria-expanded',!panel.hidden);
 if(!panel.hidden)panel.scrollIntoView({block:'nearest'});else deck.scrollTop=0
};

quick.forEach(b=>b.onclick=()=>{app.quick(+b.dataset.quick);open();focusLCD();deck.scrollTop=0});
fx.forEach((b,i)=>b.onclick=()=>{app.setFx(i);focusLCD();invalidate()});
slider.oninput=()=>{app.setFx(+slider.value);invalidate()};
const velocity=e=>e.pointerType==='mouse'||!e.pressure?127:Math.round(127*e.pressure);
let wheelSum=0,lastWheel=0;
function dial(k,d){
 if(k==='data')app.turn(d);
 else if(k==='slider')app.setFx(Math.max(0,Math.min(3,app.read().fxId+d)));
 else if(k==='k3')app.skin(d);
 else if(k==='k2')app.dimmer(d);
 else if(k==='k1'&&app.read().screen==='media')app.seek(d);
 invalidate()
}
function wheel(k,e){
 const t=performance.now(),delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
 if(t-lastWheel>125||wheelSum*delta<0)wheelSum=0;
 wheelSum+=delta*(e.deltaMode===0?1:40);lastWheel=t;
 if(Math.abs(wheelSum)>=32){dial(k,Math.sign(wheelSum));wheelSum=0}
}
function key(k,held=false){
 if(k==='zoom')return open();
 if(k==='prev'||k==='next')return dial('data',k==='next'?1:-1);
 if(['play','data'].includes(k)&&['media','mediaList','save'].includes(app.read().screen))try{audio()}catch{}
 app.command(k,held);invalidate()
}
const io={key,wheel,dial,fx:n=>{app.setFx(n);invalidate()},pad:(i,e)=>{app.pad(i,e.pointerId,velocity(e));invalidate()},pressure:e=>{if(e.pressure){app.pressure(e.pointerId,velocity(e));invalidate()}},release:e=>{app.release(e.pointerId);invalidate()},fallback:flat};
for(const b of pads){
 b.onpointerdown=e=>{if(e.button!==0)return;b.setPointerCapture(e.pointerId);io.pad(+b.dataset.pad-1,e)};
 b.onpointermove=e=>{if(b.hasPointerCapture(e.pointerId))io.pressure(e)};
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=io.release;
 b.onclick=e=>{if(!e.detail){app.pad(+b.dataset.pad-1,'virtual');setTimeout(()=>{app.release('virtual');invalidate()},100);invalidate()}focusLCD()}
}
function rotary(b,k){
 let d=null,dragged=false;
 b.onpointerdown=e=>{if(e.button!==0||b.disabled)return;b.setPointerCapture(e.pointerId);dragged=false;d={x:e.clientX,y:e.clientY,n:0};
  const r=b.getBoundingClientRect(),u=e.clientX-r.left-r.width/2,v=e.clientY-r.top-r.height/2;
  if(k==='data'&&Math.hypot(u,v)>r.width*.29){d.center=[r.left+r.width/2,r.top+r.height/2];d.angle=Math.atan2(v,u);d.sum=0}};
 b.onpointermove=e=>{
  if(!d)return;
  let n=Math.trunc((e.clientX-d.x+d.y-e.clientY)/13);
  if(d.center){
   const a=Math.atan2(e.clientY-d.center[1],e.clientX-d.center[0]),delta=a-d.angle;
   d.sum+=Math.atan2(Math.sin(delta),Math.cos(delta));d.angle=a;
   n=Math.trunc(d.sum*7.5/Math.PI)
  }
  if(n!==d.n){dial(k,n-d.n);d.n=n;dragged=true}
 };
 b.onpointerup=b.onpointercancel=()=>{d=null};
 b.onclick=e=>{if(!dragged||!e.detail)key(k,e.shiftKey);dragged=false;focusLCD()};
 b.addEventListener('wheel',e=>{e.preventDefault();wheel(k,e)},{passive:false})
}
rotary(encoder,'data');
all('[data-key]').forEach(b=>{
 const k=b.dataset.key;
 if(['k1','k2','k3'].includes(k))rotary(b,k);
 else b.onclick=e=>{key(k,e.shiftKey);focusLCD()}
});
lcd.addEventListener('wheel',e=>{e.preventDefault();wheel('data',e)},{passive:false});
lcd.onclick=e=>{
 const r=lcd.getBoundingClientRect(),x=(e.clientX-r.left)*320/r.width,y=(e.clientY-r.top)*240/r.height,s=app.read();
 if(s.screen==='game')return;
 if(y<28&&['home','library'].includes(s.screen)){key(['b1','b2','b3'][Math.min(2,Math.floor(x/107))]);return}
 if(s.screen==='home'){
  if(s.list){
   const n=Math.floor((y-61)/20),i=s.tiles.indexOf(s.sys)%7;
   if(n>=0&&n<7&&s.tiles[s.tiles.indexOf(s.sys)-i+n]!=null){if(i===n)key('data');else dial('data',n-i)}
  }else if(y>54&&y<207){if(x<108)dial('data',-1);else if(x>212)dial('data',1);else key('data')}
 }else if(s.screen==='library'){
  if(s.details&&s.entry){key('data');return}
  const n=Math.floor((y-91)/18);
  if(n>=0&&n<6&&s.items[Math.floor(s.row/6)*6+n]){if(n===s.row%6)key('data');else dial('data',n-s.row%6)}
 }else if(s.settings.length){
  const n=Math.floor((y-84)/20);
  if(n>=0&&n<s.settings.length){if(n===s.menu)key('data');else dial('data',n-s.menu)}
 }else key('data')
};
const keyMap={b:'b3',Backspace:'stop',Enter:'data','-':'minus','=':'plus','+':'plus',PageDown:'bank',p:'tap',i:'select','[':'b1',']':'b2'};
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.defaultPrevented||film.open||(!deck.open&&e.target!==mpc&&e.target!==fallback?.element)||e.target===slider)return;
 if(e.target.tagName==='BUTTON'&&(e.key==='Enter'||e.key===' '))return;
 const s=app.read(),k=e.key.length===1?e.key.toLowerCase():e.key,id='kbd'+e.code;
 let n='zxcvasdfqwer1234'.indexOf(k);
 if(k.startsWith('Arrow')){
  if(s.screen==='game')n={ArrowRight:10,ArrowLeft:8,ArrowUp:13,ArrowDown:9}[k];
  else {e.preventDefault();return dial('data',k==='ArrowRight'||k==='ArrowDown'?1:-1)}
 }else if(k===' '&&s.screen==='game')n=3;
 else if(keyMap[k]||k===' '){e.preventDefault();if(!e.repeat)key(keyMap[k]||'play',e.shiftKey);return}
 if(n>=0){e.preventDefault();if(!e.repeat){app.pad(n,id);invalidate()}}
});
document.addEventListener('keyup',e=>{app.release('kbd'+e.code);invalidate()});
window.addEventListener('blur',()=>{app.silence();invalidate()});
window.addEventListener('emumotion',()=>{device?.wake();invalidate()});
document.addEventListener('visibilitychange',()=>{last=0;app.silence();invalidate()});
new IntersectionObserver(([e])=>{live=e.isIntersecting;if(live)invalidate()}).observe($('.rig'));
function flat(){
 if(fallback)return;
 device=null;mpc.hidden=true;$('#reset').hidden=true;$('.rotate').hidden=true;
 const p=$('.device');p.classList.remove('loaded');p.classList.add('flat');
 const surface=document.createElement('canvas');surface.width=1120;surface.height=1342;surface.tabIndex=0;
 surface.setAttribute('aria-label','MPC Sample. Tap the screen to zoom.');p.append(surface);
 const c=surface.getContext('2d');c.scale(2,2);
 fallback=lights=>{
  c.drawImage(lcd,216,78,132,100);
  lights.forEach((l,i)=>{
   const x=149+i%4*68.5,y=294+(3-(i>>2))*70;
   c.fillStyle=l.color;c.beginPath();c.roundRect(x,y,60,60,5);c.fill();
   c.font='bold 21px Arial';c.fillStyle='#fff';c.strokeStyle='#121224';c.lineWidth=2;c.textAlign='center';
   c.strokeText(l.label,x+30,y+37,55);c.fillText(l.label,x+30,y+37,55)
  })
 };
 fallback.element=surface;
 surface.onpointerdown=e=>{
  let x=e.offsetX*560/surface.clientWidth,y=e.offsetY*671/surface.clientHeight;
  const i=Math.round((x-179)/68.5),j=Math.round((y-324)/70);
  if(i>=0&&i<4&&j>=0&&j<4){surface.setPointerCapture(e.pointerId);io.pad((3-j)*4+i,e);return}
  if(x>445&&x<527&&y>352&&y<433)key('data');
  else if(y>=28&&y<=65&&x>210&&x<355)key(['b1','b2','b3'][Math.floor((x-210)/49)]);
  else if(y>=435&&y<470&&x>435)key(x<488?'minus':'plus');
  else if(y>534&&y<573&&x>435)key(x<488?'stop':'play');
  else if(y>534&&y<573&&x>=30&&x<=125)key(x<77?'erase':'repeat');
  else open()
 };
 surface.onpointerup=surface.onpointercancel=io.release;
 surface.addEventListener('wheel',e=>{if(e.offsetX>surface.clientWidth*.76){e.preventDefault();wheel('data',e)}},{passive:false});
 invalidate()
}
try{device=window.emuDevice(mpc,lcd,()=>motion()&&!deck.open,io)}catch(e){console.warn('2D mode',e)}
if(!device)flat();
$('#reset').onclick=()=>device?.reset();
invalidate();
})();
