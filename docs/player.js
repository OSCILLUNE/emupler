/* Each .64 capture uses a lossless tile dictionary. Both views use the
   original 75-frame, 10 Hz clock. Only load full panel views on request. */
(()=>{
const cache=new Map();
async function capture(id){
 if(!cache.has(id)){
  const request=(async()=>{
   if(!window.emuFilm?.[id])await new Promise((ok,no)=>{
    const s=document.createElement('script');
    s.src='assets/'+id[0].toLowerCase()+'-'+id.slice(1)+'.js';
    s.onload=ok;s.onerror=no;document.head.append(s)
   });
   const {w,h,step,cols,updates,src}=window.emuFilm[id],nx=Math.ceil(w/step);
   const img=new Image();img.src=src;await img.decode();
   const frames=[];let cells=[];
   for(const set of updates){
    for(let i=0;i<set.length;i+=2)cells[set[i]]=set[i+1];
    frames.push(cells.slice())
   }
   return canvas=>{
    canvas.width=w;canvas.height=h;
    const g=canvas.getContext('2d',{alpha:false});
    let last=[];
    return index=>{
     const list=frames[index];let changed=false;
     for(let i=0;i<list.length;i++){
      const n=list[i];if(n===last[i])continue;
      changed=true;
      g.drawImage(img,n%cols*step,Math.floor(n/cols)*step,step,step,
       i%nx*step,Math.floor(i/nx)*step,step,step)
     }
     last=list;return changed
    }
   }
  })();
  cache.set(id,request);request.catch(()=>cache.delete(id))
 }
 return cache.get(id)
}
const $=q=>document.querySelector(q);
const pref=matchMedia('(prefers-reduced-motion: reduce)');
let motion=!pref.matches;
const modal=$('#demo'),motionBtn=$('#motion');
function glyph(btn,paused,title){
 btn.innerHTML=paused?'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3 21 12 5 21Z"/></svg>':'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3h5v18H5zm9 0h5v18h-5z"/></svg>';
 btn.title=title;btn.setAttribute('aria-label',title)
}
function updateMotion(){
 document.body.classList.toggle('paused',!motion);
 glyph(motionBtn,!motion,motion?'Pause motion':'Resume motion');
 window.dispatchEvent(new Event("emumotion"))
}
motionBtn.onclick=()=>{motion=!motion;updateMotion()};
pref.addEventListener('change',()=>{motion=!pref.matches;updateMotion()});updateMotion();
const isMoving=()=>motion&&!modal.open&&!document.querySelector("#deck").open;
// The same frame index drives LCD and full-panel views, including while paused.
const all=q=>[...document.querySelectorAll(q)];
const canvas=$('#film'),video=$('#home-film');
const run=$('#run'),seek=$('#seek'),loading=$('#loading');
let scene='B',view='lcd',frame=0,running=false,draw=null,request=0,stamp=0,ready=false;
const captions={
 B:'Rainbow Wave · Turn DATA on Home to move between systems and tools.',
 A:'Braid · Open the game library and switch between systems with − and +.',
 C:'Play a WAV · B1 cycles the three visualizers · K1 seeks · B2 trims · Save Copy keeps the original.'
};
const filmed=()=>scene!=='A', studio=()=>scene==='C', fps=()=>scene==='B'?60:studio()?30:10, total=()=>studio()?513:fps()*7.5;

function sync(n){
 frame=Math.max(0,Math.min(total()-1,n));seek.max=total()-1;seek.value=frame;
 $('#time').textContent=(frame/fps()).toFixed(1)+' s';
}
function showFrame(n){
 sync(n);
 if(filmed()){if(ready)video.currentTime=frame/fps();}
 else draw?.(frame)
}
function play(go){
 running=go;glyph(run,!go,go?'Pause clip':'Play clip');stamp=performance.now();
 if(!filmed()||!ready||!go){video.pause();return;}
 const token=request;
 video.play().catch(()=>{if(token===request&&running&&!video.seeking)play(false)});
}
const sources=new Map();
async function filmSource(shot,key){
 const embedded=(shot==='C'?window.emuStudioClips:window.emuHomeClips)?.[key];
 if(embedded)return embedded;
 const id=shot+key;
 if(!sources.has(id)){
  const name=shot==='C'?'watch-studio-':'watch-home-';
  const promise=fetch("assets/"+name+key+".mp4").then(r=>{if(!r.ok)throw Error("Clip unavailable");return r.blob()}).then(b=>URL.createObjectURL(b));
  sources.set(id,promise);promise.catch(()=>sources.delete(id))
 }
 return sources.get(id)
}
function videoReady(src){
 return new Promise((ok,no)=>{
  const finish=(e)=>{cleanup();e.type==='error'?no(video.error):ok()};
  const cleanup=()=>{video.removeEventListener('loadeddata',finish);video.removeEventListener('error',finish)};
  video.addEventListener('loadeddata',finish);video.addEventListener('error',finish);
  video.preload='auto';video.src=src;video.load()
 })
}
async function loadClip(){
 const token=++request,isHome=filmed();video.muted=true;
 draw=null;ready=false;video.pause();loading.textContent='Loading…';canvas.style.visibility='hidden';
 video.hidden=true;canvas.hidden=isHome;
 all('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view));
 all('[data-scene]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.scene===scene));
 $('#film-description').textContent=captions[scene];
 try{
  if(isHome){
   const src=await filmSource(scene,view);
   if(token!==request||!modal.open)return;
   await videoReady(src);
   if(token!==request||!modal.open)return;
   ready=true;showFrame(frame);if(studio())video.setAttribute('aria-label','Studio playback, visualizers and trim');else video.setAttribute('aria-label','Rainbow Wave Home demo');
   if(video.seeking)await new Promise(ok=>{const done=()=>{clearTimeout(timer);video.removeEventListener("seeked",done);ok()};const timer=setTimeout(done,1500);video.addEventListener("seeked",done,{once:true})});
   if(token!==request||!modal.open)return;
   video.hidden=false;if(running)play(true);
  }else{
   const setup=await capture(scene+view);
   if(token!==request||!modal.open)return;
   draw=setup(canvas);showFrame(frame);stamp=performance.now();canvas.style.visibility='visible';
  }
  loading.textContent='';
 }catch(e){if(token===request){loading.textContent='Clip unavailable. Select another view or scene.';play(false)}}
}
function openFilm(id){
 unmuted=false;scene=id;view='lcd';draw=null;ready=false;sync(0);
 modal.showModal();window.dispatchEvent(new Event('emumotion'));document.body.classList.add('watching');play(motion);loadClip()
}
all('[data-film]').forEach(b=>b.onclick=()=>openFilm(b.dataset.film));
all('[data-scene]').forEach(b=>b.onclick=()=>{scene=b.dataset.scene;draw=null;ready=false;sync(0);loadClip()});
all('[data-view]').forEach(b=>b.onclick=()=>{if(view===b.dataset.view)return;if(filmed()&&ready&&running&&!video.seeking)sync(Math.round(video.currentTime*fps()));view=b.dataset.view;loadClip()});
run.onclick=()=>play(!running);
seek.oninput=()=>{play(false);showFrame(+seek.value)};
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.onclose=()=>{request++;draw=null;ready=false;play(false);document.body.classList.remove('watching');window.dispatchEvent(new Event('emumotion'))};
function videoClock(){
 if(modal.open&&filmed()&&ready&&running&&!video.paused)sync(Math.floor(video.currentTime*fps()));
 if(video.requestVideoFrameCallback)video.requestVideoFrameCallback(videoClock)
}
if(video.requestVideoFrameCallback)video.requestVideoFrameCallback(videoClock);
else video.addEventListener('timeupdate',videoClock);
document.addEventListener('visibilitychange',()=>{stamp=performance.now()});
setInterval(()=>{
 if(!modal.open||filmed()||!running||!draw||document.hidden)return;
 const ticks=Math.floor((performance.now()-stamp)/100);if(ticks<1)return;
 stamp+=ticks*100;showFrame((frame+ticks)%75)
},40);
const wave=$('#wave');
let waveVisible=false;
function previewMotion(){
 if(!waveVisible||!isMoving()||document.hidden){wave.pause();return;}
 if(wave.src)wave.play().catch(()=>{});
}
const poster=window.emuStudioPoster||'assets/studio-preview.png';
wave.poster=poster;
if(motion){new IntersectionObserver(async([e])=>{
 waveVisible=e.isIntersecting;
 if(waveVisible&&!wave.src){try{wave.src=await filmSource('C','lcd');}catch{return}}
 previewMotion();
},{rootMargin:'80px'}).observe(wave);}
wave.addEventListener('loadedmetadata',()=>{wave.currentTime=2.65;previewMotion()});
wave.addEventListener('timeupdate',()=>{if(wave.currentTime>=8.07)wave.currentTime=2.65});
window.addEventListener('emumotion',previewMotion);
document.addEventListener('visibilitychange',previewMotion);
})();
