/* EMUPLER browser instrument. A simulation of launcher navigation, with a web game.
   No file access, firmware, ROM loading, emulator cores or internal MPC data. */
(()=>{
'use strict';
const {names,routes,maps,files,fx}=window.EmuProfiles;
const short=['FAV','ATARI','NES','SNES','GB','GBA','PSX','SMS/SGK','MD','GG','C64','AMIGA','MSX','PCE','NGP','PLAYER','STUDIO','SET'];
const families=[[],['atari/2600','atari/5200','atari/7800','atari/xl-xe'],['nes'],['snes'],['gb'],['gba'],['psx'],['sms','sms/sg1000'],['md','md/segacd','md/32x'],['gamegear'],['c64'],['amiga','amigacd32'],['msx/MSX1','msx/MSX2'],['pce','pce/CD'],['ngp']];
const codes={'atari/2600':'atari2600','atari/5200':'atari5200','atari/7800':'atari7800','atari/xl-xe':'atarixl','sms/sg1000':'sg1000','md/segacd':'segacd','md/32x':'sega32x','msx/MSX1':'msx','msx/MSX2':'msx2','pce/CD':'pcecd'};
const badges={atari2600:'2600',atari5200:'5200',atari7800:'7800',atarixl:'XL/XE',sg1000:'SGK',segacd:'CD',sega32x:'32X',gamegear:'GG',amiga:'ADF',amigacd32:'CD32',msx:'MSX1',msx2:'MSX2',pce:'HU',pcecd:'CD'};
const libraries=families.map((dirs,sys)=>{
 function entries(dir,demo=false){
  return files[dir].map(file=>{
   let route=demo?dirs[0]:codes[dir]||dir;
   if(file.endsWith('.gbc'))route='gbc';
   if(file.endsWith('.ngc'))route='ngpc';
   const ext=file.split('.').pop().toUpperCase();
   const badge=demo?'DEMO':route==='c64'?ext:badges[route]||route.toUpperCase();
   const name=file.split('.')[0].toUpperCase();
   return {name,file,badge,sys,route,profile:routes[route],demo}
  })
 }
 const sort=rows=>rows.sort((a,b)=>a.name.localeCompare(b.name,'en'));
 const list=sort(dirs.flatMap(dir=>entries(dir)));
 const sub=dirs[0]+'/Demoscene';
 if(files[sub])list.unshift({name:'DEMOSCENE',sys,badge:'FOLDER',profile:routes[dirs[0]],folder:sort(entries(sub,true))});
 return list
});
const leds=Object.fromEntries(Object.entries(fx).map(([k,a])=>[k,a.map(s=>s.split('.').map(v=>v==='0'?'#100f18':'#'+v))]));
const modes=['RAINBOW','BRAID','OFF','D-PAD'];
const wrap=(n,len)=>(n%len+len)%len,clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
function makeLauncher(sound=()=>{},motion=true){
 let screen=motion?'boot':'home',sys=1,row=0,folder=null,back='home',showLab=true,showEmpty=true,list=false;
 let fxId=0,theme=0,shift=false,angle=0,toast='',ttl=0,quit=0,menu=0,time=0,clock=0,boot=0,slide=0;
 let details=false,viewCut=null,game=null,playing=false,position=0,volume=.72,bright=1,beat=0,visual=0,media=0,trim=0,stored=null,cut=[0,12],setting=0;
 const down=new Map(),sparks=Array(16).fill(0),faves=[];
 const tiles=()=>names.map((_,i)=>i).filter(i=>(showLab||i!==11)&&(showEmpty||i!==15&&(i!==0||faves.length)));
 const rows=()=>folder||(!sys?faves:libraries[sys])||[];
 const current=()=>rows()[row];
 const map=()=>maps[(screen==='game'?game.item:screen==='library'?current():libraries[sys]?.[0])?.profile]||[];
 const menuRows=()=>screen==='settings'?['INTERFACE','MANUAL','PAD LIGHTS    '+modes[fxId],'SKIN          '+['MIAMI','GOLD','OCEAN','CANDY'][theme],'REPLAY BOOT','ABOUT']:
 screen==='manual'?['NAVIGATION CONTROLS','GAME CONTROLS','EMULATION INFO','PLAYER / STUDIO','ABOUT']:
 screen==='trim'?['KEEP BEFORE PLAYHEAD','KEEP AFTER PLAYHEAD']:screen==='save'?['SAVE COPY','CANCEL']:screen==='state'?['SAVE STATE','LOAD STATE','BACK']:[];
 const say=(msg,d=1.42)=>{toast=msg;ttl=d};
 const silence=()=>{down.clear();sparks.fill(0);shift=false};
 const goto=s=>{screen=s;menu=0;quit=0;ttl=0;slide=0;silence()};
 function home(){playing=false;game=null;folder=null;row=0;if(!tiles().includes(sys))sys=1;goto('home')}
 function library(n){sys=n;folder=null;row=0;goto('library')}
 function move(d){
  const pool=tiles();sys=pool[wrap(pool.indexOf(sys)+d,pool.length)];row=0;
  slide=clamp(slide+d,-1.45,1.45)
 }
 function skip(){if(screen==='boot')home()}
 function turn(d){
  skip();angle+=d*24;
  if(screen==='home')move(d);
  else if(screen==='library')row=wrap(row+d,rows().length||1);
  else if(menuRows().length)menu=wrap(menu+d,menuRows().length);
  else if(screen==='interface')list=!list;
  else if(screen==='help')setting=wrap(setting+d,5);
  else if(screen==='mediaList')media=wrap(media+d,stored&&sys===16?2:1);
  else if(screen==='media')seek(d);
  else if(screen==='off')home()
 }
 function seek(d){position=clamp(position+d*.5,cut[0],cut[1]);beat=Math.floor(position*4)}
 function setFx(n){fxId=wrap(n,4);clock=0}
 function start(item){
  if(!item||item.folder)return;
  stopPreview();playing=false;sys=item.sys;
  game={item,art:sys===6?2:[1,2,4,7,9,10,12,14].includes(sys)?0:1,
   x:78,y:181,z:0,vz:0,dir:1,step:0,moving:false,act:0,wave:0,fire:[],score:0,stars:[],combo:0,
   target:[235,169],age:0,paused:false,count:0,win:0,slot:null};
  goto('game');sound('launch')
 }
 function quick(n){if(screen==='game'&&n===sys&&game.item===libraries[n][0])return;row=0;folder=null;start(libraries[n][0])}
 function act(action){
  const g=game;if(!g||g.paused||!action)return;
  if(action.startsWith('RIGHT_ANALOG_'))return; // Controller guide highlights the mapped pads; web game does not emulate a second stick.
  const dir=action.replace('ANALOG_','');
  if(['LEFT','RIGHT','UP','DOWN'].includes(dir)){if(dir==='LEFT'||dir==='RIGHT')g.dir=dir==='LEFT'?-1:1;
    g.x=clamp(g.x+(dir==='LEFT'?-2:dir==='RIGHT'?2:0),25,295);g.y=clamp(g.y+(dir==='UP'?-2:dir==='DOWN'?2:0),144,220);return}
  if(['B','SQUARE','BLUE','FIRE1','1'].includes(action)){if(!g.z){g.vz=160;sound('jump')}}
  else if(['Y','TRIANGLE','YELLOW','X','GREEN','CIRCLE'].includes(action)){g.wave=.58;sound('wave')}
  else {g.act=.22;g.fire.push([g.x+g.dir*14,g.y-18-g.z,g.dir]);sound('fire')}
 }
 function pad(i,id,v=127){
  skip();if(down.has(id))return;
  const a=map()[i]?.action;
  if(['game','library'].includes(screen)&&!a)return;
  down.set(id,{i,v,action:a});sparks[i]=.11;
  if(screen==='game')act(a);
  else if(screen==='library'&&a)say('PAD '+(i+1)+'  '+a.replace('_',' '),.8);
  else if(screen==='home'){if(a==='LEFT'||a==='RIGHT')turn(a==='LEFT'?-1:1);else if(i===3)command('data');else say('PRESS DATA TO OPEN')}
 }
 function release(id){down.delete(id)}
 function pressure(id,v){if(down.has(id))down.get(id).v=v}
 function gameTick(dt){
  const g=game;if(!g||g.paused||screen!=='game')return;
  g.age+=dt;g.act=Math.max(0,g.act-dt);g.wave=Math.max(0,g.wave-dt);
  let x=0,y=0;
  for(let {action:a,v} of down.values()){
   const f=a?.startsWith('ANALOG')?v/127:1;
   if(a?.endsWith('LEFT'))x-=f;
   if(a?.endsWith('RIGHT'))x+=f;
   if(a?.endsWith('UP'))y-=f;
   if(a?.endsWith('DOWN'))y+=f
  }
  g.moving=!!(x||y);
  if(g.moving){
   const f=dt*106/Math.max(1,Math.hypot(x,y));
   g.x=clamp(g.x+x*f,25,295);g.y=clamp(g.y+y*f*.76,144,220);
   if(x)g.dir=Math.sign(x);
   g.step+=dt*14
  }
  g.z=Math.max(0,g.z+g.vz*dt-220*dt*dt);g.vz=g.z?g.vz-440*dt:0;
  g.fire=g.fire.filter(p=>{p[0]+=p[2]*dt*205;return p[0]>-4&&p[0]<325});
  g.stars=g.stars.filter(p=>{p[0]+=p[2]*dt;p[1]+=p[3]*dt;p[3]+=215*dt;p[4]-=dt;return p[4]>0});
  if(g.win>0){g.win-=dt;if(g.win<=0){g.count=0;g.target=[g.x<160?245:66,178]}return}
  const [tx,ty]=g.target,ty2=ty-15+Math.sin(g.age*4)*3;
  const hit=p=>Math.abs(p[0]-tx)<14&&Math.abs(p[1]-ty2)<15;
  if((Math.abs(tx-g.x)<23&&Math.abs(ty-g.y)<21)||g.fire.some(hit)){
   g.fire=g.fire.filter(p=>!hit(p));g.count++;g.score+=100;g.act=.25;
   for(let i=0;i<15;i++)g.stars.push([tx,ty2,Math.cos(i*2.4)*67,Math.sin(i*2.4)*72-50,.62]);
   if(g.count===8){g.win=2.2;g.wave=2.2;sound('win')}
   else sound('coin');
   g.target=[g.x<155?190+Math.random()*99:30+Math.random()*104,147+Math.random()*70]
  }
 }
 function stopPreview(){if(viewCut){position=cut[trim?0:1];cut=viewCut;viewCut=null;playing=false}}
 function toggleFav(){
  const item=current();if(!item||item.folder)return;
  const i=faves.indexOf(item);
  if(i<0){faves.push(item);say('ADDED TO FAVORITES')}
  else {faves.splice(i,1);row=Math.min(row,Math.max(0,rows().length-1));say('REMOVED FROM FAVORITES')}
 }
 function command(k,held=false){
  skip();const sh=held||shift;shift=false;
  if(k==='shift'){shift=!sh;return}
  if(k==='fx'){setFx(fxId+1);return}
  if(k==='k2'){bright=bright<=.56?1:bright-.15;return}
  if(k==='k3'){theme=wrap(theme+1,4);return}
  if(screen==='off'){home();return}
  if(screen==='game'){
   if(k==='b3'){
    if(quit>0){home();return}
    quit=2.5;say('PRESS B3 AGAIN TO QUIT',quit);return
   }
   const profile=game.item.profile;
   const shoulders=profile==='PSX'?{repeat:'L1',stop:'R1',erase:'L2',play:'R2'}:
     ['SNES','GBA','AMIGACD32'].includes(profile)?{repeat:'L',stop:'R'}:{};
   if(shoulders[k]){act(k==='repeat'||k==='erase'?'X':'A');say(shoulders[k]);return}
   if(k==='tap'||k==='play'){game.paused=!game.paused;silence()}
   if(k==='select'&&game.item.profile==='SMS')start(game.item);
   if(k==='b1'){if(['AMIGACD32'].includes(game.item.profile)||game.item.route==='msx')say('SAVE STATES NOT SUPPORTED');else goto('state')}
   if(k==='sample')say('WEB DEMO - NO RECORDING');
   if(k==='b2')say('MOVE OR FIRE AT THE TAPES');
   return
  }
  if(screen==='state'){
   if(k==='data'&&menu===0){game.slot={x:game.x,y:game.y,score:game.score,count:game.count,target:game.target};goto('game');say('SAVED IN THIS DEMO')}
   else if(k==='data'&&menu===1){if(game.slot){Object.assign(game,game.slot);game.win=0;goto('game');say('LOADED')}else say('EMPTY SLOT')}
   else if(['b3','stop','data'].includes(k))goto('game');return
  }
  if(['home','library'].includes(screen)){
   if(k==='b3'&&sh&&screen==='home'){
    if(quit>0)goto('off');else {quit=2.5;say('SHIFT + B3 AGAIN TO EXIT',quit)}return
   }
   if(k==='b3'){back=screen;goto('settings');return}
   if(k==='b2'&&sh){if(screen==='library')details=!details;else list=!list;slide=0;return}
   if(k==='b1'||k==='b2'){
    if(k==='b1')showLab=!showLab;else showEmpty=!showEmpty;
    if(!tiles().includes(sys))home();return
   }
   if(screen==='home'){
    if(k==='data'){
     if(sys===17){back='home';goto('settings')}
     else if(sys===15||sys===16){goto('mediaList');media=0}
     else library(sys)
    }
    return
   }
   if(k==='plus'||k==='minus'){
    const pool=tiles().filter(n=>n>0&&n<=14);
    library(pool[wrap((sys?pool.indexOf(sys):k==='plus'?-1:0)+(k==='plus'?1:-1),pool.length)]);return
   }
   if(k==='stop'){if(folder){folder=null;row=0}else home();return}
   if(k==='select'){toggleFav();return}
   if(k==='bank'){row=wrap((Math.floor(row/6)+1)*6,Math.ceil(rows().length/6)*6||6);return}
   if(k==='data'){
    const item=current();if(item?.folder){folder=item.folder;row=0}
    else if(item)start(item);else say('SELECT A GAME TO PIN IT')
   }
   return
  }
  if(screen==='settings'){
   if(k==='stop'||k==='b3'){if(back==='home')home();else goto(back)}
   else if(k==='data'){
    if(!menu)goto('interface');
    else if(menu===1)goto('manual');
    else if(menu===2)setFx(fxId+1);
    else if(menu===3)command('k3');
    else if(menu===4){boot=0;goto('boot')}
    else {setting=4;goto('about')}
   }
  }else if(screen==='interface'){
   if(['minus','plus','data'].includes(k))list=!list;
   if(k==='b3'||k==='stop')goto('settings')
  }else if(screen==='manual'){
   if(k==='stop'||k==='b3')goto('settings');
   else if(k==='data'){setting=menu;goto('help')}
  }else if(screen==='help'||screen==='about'){
   if(k==='stop'||k==='b3'){if(screen==='about')goto('settings');else {goto('manual');menu=setting}}
   if(k==='minus'||k==='plus')turn(k==='plus'?1:-1)
  }else if(screen==='mediaList'){
   if(k==='stop'||k==='b3')home();
   if(k==='data'||k==='play'){goto('media');cut=media?[...stored]:[0,12];position=cut[0];playing=k==='play';beat=Math.floor(position*4)}
  }else if(screen==='media'){
   if(k==='data'||k==='play')playing=!playing;
   if(k==='stop'){playing=false;if(sys===15)position=0}
   if(k==='b3'){playing=false;goto('mediaList')}
   if(k==='b2'){if(sys===16){playing=false;goto('trim')}else visual=1-visual}
   if(k==='k1')seek(1)
  }else if(screen==='trim'||screen==='save'){
   if(k==='stop'||k==='b3'){stopPreview();playing=false;goto('media')}
   if(k==='play'&&screen==='save'){if(!playing){playing=true;viewCut=cut;cut=trim?[position,cut[1]]:[cut[0],position];position=cut[0];beat=Math.floor(position*4)}else stopPreview();return}
   if(k==='data'){
    stopPreview();if(screen==='trim'){if(position<=cut[0]||position>=cut[1]){say('SEEK WITH K1 FIRST');return}trim=menu;goto('save')}
    else {if(!menu)stored=trim?[position,cut[1]]:[cut[0],position];goto('mediaList');media=stored?1:0}
   }
  }
 }
 function tick(dt,animate=true){
  clock+=animate?dt:0;time+=dt
  if(screen==='boot'){boot+=dt;if(boot>=2.45)home()}
  slide=animate&&Math.abs(slide)>.009?slide*Math.exp(-dt*17):0;
  quit=Math.max(0,quit-dt);ttl=Math.max(0,ttl-dt);
  for(let i=0;i<16;i++)sparks[i]=Math.max(0,sparks[i]-dt);
  gameTick(dt);
  if(playing){
   position+=dt;
   if(position>=cut[1]){playing=false;position=cut[0];stopPreview();beat=Math.floor(position*4)}
   else if(beat!==Math.floor(position*4)){beat=Math.floor(position*4);sound([0,2,4,6,9,7,4,6][beat%8],.32)}
  }
 }
 function lights(){
  const mapped=(screen==='library'||screen==='game'||screen==='state'||fxId===3&&screen==='home');
  const profile=map(),pattern=leds[modes[fxId]];
  const frame=pattern?.[Math.floor(clock*10)%pattern.length];
  const hex=v=>'#'+v.map(x=>Math.round(x*255/127).toString(16).padStart(2,'0')).join('');
  return Array.from({length:16},(_,i)=>{
   const p=mapped&&profile[i],hit=[...down.values()].find(d=>d.i===i),on=!!hit||sparks[i]>0;
   let color=on?'#f3f5ff':frame?.[i]||'#100f18',action=p?.action||'';
   if(mapped){
    if(!action)color='#100f18';
    else {
     const base=on?p.onPress:p.idle;
     color=hex(on&&p.mode==='pressure'?base.map(c=>Math.floor((c*(10+Math.floor(117*(hit?.v??127)/127))+63)/127)):base);
    }
   }
   return {color,action,label:'',on,off:mapped&&!action}
  })
 }
 const read=()=>({screen,sys,row,details,names,short,items:rows(),entry:current(),folder,tiles:tiles(),angle,showLab,showEmpty,list,fxId,fx:modes[fxId],time,boot,theme,slide,volume,bright,toast:ttl>0?toast:'',shift,quit,menu,settings:menuRows(),setting,game,position,playing,cut,stored,media,visual,trim,faves,down});
 return {read,turn,command,pad,release,pressure,lights,tick,quick,setFx,silence,skip,seek,skin:d=>theme=wrap(theme+d,4),dimmer:d=>bright=clamp(bright+d*.1,.4,1)}
}
window.makeLauncher=makeLauncher;
})();
