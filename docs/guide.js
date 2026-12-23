(()=>{
 const lcd=document.querySelector('#guide-lcd'),tray=document.querySelector('#guide-pads');
 if(!lcd||!tray)return;
 const profiles=window.EmuProfiles.maps;
 const modes={Home:'PSX',Interface:'PSX',Atari:'ATARI2600',Sega:'MD',PSX:'PSX'};
 const convert=rgb=>'#'+rgb.map(v=>Math.round(v*255/127).toString(16).padStart(2,'0')).join('');
 const cells=Array.from({length:16},(_,i)=>{
  let e=document.createElement('i');e.dataset.zone='p'+(i+1);e.className='mapped-pad';
  e.style.left=(100*(179.5+(i%4)*69.5)/560)+'%';
  e.style.top=(100*(324.5+(3-(i>>2))*70)/671)+'%';
  e.innerHTML='<small>'+(i+1)+'</small><b></b>';tray.append(e);return e;
 });
 function redraw(name){
  const profile=modes[name]||'PSX';
  const map=profiles[profile];
  tray.setAttribute('aria-label',profile+' controller pad map');
  cells.forEach((e,i)=>{
   const p=map[i]?.action?map[i]:null;
   e.classList.toggle('inactive',!p);
   e.style.setProperty('--pad',p?convert(p.idle):'#252936');
   e.lastElementChild.textContent="";
   e.title='Pad '+(i+1)+(p?' · '+p.action.replaceAll('_',' '):'');
  });
  const bird=window.emuGuideBird;
  if(!bird?.complete||!bird.naturalWidth)return;
  const demo=window.makeLauncher(()=>{},false);
  demo.quick(profile==='ATARI2600'?1:profile==='MD'?8:6);
  const scene=demo.read();
  Object.assign(scene.game,{age:5.7,x:160,y:163,moving:true,step:.85,target:[232,151]});
  window.makeLCD(lcd,bird)(scene);
 }
 function selected(){return document.querySelector('[data-mode][aria-pressed=true]')?.dataset.mode||'Home'}
 window.addEventListener('emu-guide-art',()=>redraw(selected()));
 document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>redraw(b.dataset.mode)));
 redraw(selected());
})();
