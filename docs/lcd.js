/* Native-sized raster surface shared by the glass on the MPC and the large display. */
(()=>{
'use strict';
const font={
 A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[15,16,16,16,16,16,15],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[15,16,16,19,17,17,15],H:[17,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],J:[7,2,2,2,2,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],M:[17,27,21,21,17,17,17],N:[17,25,25,21,19,19,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,27,17],X:[17,17,10,4,10,17,17],Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31],
 0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[14,16,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,1,14],
 '.':[0,0,0,0,0,0,4],'-':[0,0,0,31,0,0,0],'+':[0,4,4,31,4,4,0],'/':[1,1,2,4,8,16,16],':':[0,4,0,0,4,0,0],'(':[2,4,8,8,8,4,2],')':[8,4,2,2,2,4,8],'<':[0,2,4,8,4,2,0],'>':[0,8,4,2,4,8,0],'!':[4,4,4,4,4,0,4],'=':[0,0,31,0,31,0,0],'?':[14,17,1,2,4,0,4],"'":[4,4,0],'%':[25,25,2,4,8,19,19],'#':[10,10,31,10,31,10,10]
};
function create(canvas,bird){
 const c=canvas.getContext('2d',{alpha:false});
 c.imageSmoothingEnabled=false;
 const R=Math.round,S=Math.sin,C=Math.cos;
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(R(x),R(y),R(w),R(h))};
 function txt(s,x,y,col,z=1,align='left'){
  s=String(s).toUpperCase();x=R(x-(s.length*6-1)*z*(align==='center'?.5:align==='right'?1:0));y=R(y);
  c.fillStyle=col;
  for(let ch of s){const a=font[ch];if(a)for(let j=0;j<a.length;j++)for(let k=0;k<5;k++)if(a[j]&(16>>k))c.fillRect(x+k*z,y+j*z,z,z);x+=6*z}
 }
 const mid=(s,y,col,z=1,x=160)=>txt(s,x,y,col,z,'center');
 function line(x,y,a,b,col,w=1){
  const n=Math.max(Math.abs(x-a),Math.abs(y-b),1);
  for(let i=0;i<=n;i++)box(x+(a-x)*i/n,y+(b-y)*i/n,w,w,col)
 }
 function poly(color,...p){
  c.fillStyle=color;c.beginPath();c.moveTo(R(p[0]),R(p[1]));for(let i=2;i<p.length;i+=2)c.lineTo(R(p[i]),R(p[i+1]));c.closePath();c.fill()
 }
 function disc(x,y,r,col){for(let j=-r;j<=r;j++){const a=R(Math.sqrt(r*r-j*j));box(x-a,y+j,2*a+1,1,col)}}
 const ink='#12152d',slate='#262f50',white='#fffaed',muted='#a1adcb';
 let sea,pink;
 function avatar(x,y,w){if(bird&&bird.width&&bird.complete!==false)c.drawImage(bird,x,y,w,R(w*.94))}
 function mast(s,title,utility=false){
  box(0,0,320,240,ink);box(0,0,320,utility?31:28,slate);
  if(!utility)[s.showLab?'HIDE LAB':'SHOW LAB',s.showEmpty?'HIDE EMPTY':'SHOW EMPTY','SETTINGS'].forEach((a,i)=>{
   const x=4+105*i;box(x,3,101,21,ink);box(x,3,20,21,sea);
   mid('B'+(i+1),10,ink,1,x+10);mid(a,10,white,1,x+61)
  });
  const y=utility?8:32;
  avatar(6,y-2,20);txt('EMU',33,y,sea,2);txt('PLER',69,y,white,2);
  if(!utility)txt('WEB DEMO',118,y+4,muted);
  txt(title,311,y+4,sea,1,'right');box(0,52,320,1,sea)
 }
 function foot(a,b){box(0,213,320,27,slate);box(0,213,320,1,sea);mid(a,216,white);mid(b,228,sea)}
 function icon(i,x,y,on=true){
  const a=on?sea:muted,b=on?pink:'#b07698',d=ink;
  const r=(u,v,w,h,q=a)=>box(x+u,y+v,w,h,q);
  const frame=(u,v,w,h)=>{r(u,v,w,h);r(u+2,v+2,w-4,h-4,d)};
  const plus=(u,v)=>{r(u-6,v-1,13,3);r(u-1,v-6,3,13)};
  if(!i){poly(a,x,y-16,x+5,y-5,x+18,y-4,x+8,y+4,x+11,y+16,x,y+10,x-11,y+16,x-8,y+4,x-18,y-4,x-5,y-5);r(-24,4,7,2,b);r(-21,1,2,8,b);r(18,-12,7,2,b);r(21,-15,2,8,b)}
  else if(i===1){frame(-22,5,44,11);r(-18,1,36,4);r(-17,-3,8,5,b);r(-2,-11,5,14);r(-5,-13,10,6);r(-3,-15,6,10)}
  else if(i===2){frame(-27,-11,54,24);plus(-17,2);[0,4,8].forEach(t=>r(-8,t-6,14,2));r(-7,7,5,2);r(0,7,5,2);disc(x+12,y+5,3,b);disc(x+20,y+5,3,b)}
  else if(i===4||i===14||i===5){
   const w=i===4?12:28,h=i===4?16:13;
   frame(-w,-h,2*w,2*h);frame(i===4?-8:-12,-h+4,i===4?16:24,i===4?13:18);
   if(i===4){r(-7,6,8,2);r(-4,3,2,8);r(3,8,3,3,b);r(7,4,3,3,b)}
   else {r(-25,-1,10,2);r(-21,-5,2,10);r(16,3,4,4,b);r(21,-2,4,4,b);r(-7,1,5,2,b);r(-2,-1,6,2,b)}
  }else if(i===7||i===13){
   frame(-26,-10,52,22);r(-23,3,46,2);r(-21,-6,16,2);r(13,-6,8,2,b);
   r(-21,7,12,2);r(9,7,10,2);r(i===13?-12:0,-2,17,3,b)
  }else if([10,11,12].includes(i)){
   const h=i===11?7:-10;
   if(i===11){frame(-17,-15,34,21);r(-5,-10,12,2,b);r(-10,-7,7,2,b);r(-6,5,12,4)}
   frame(-26,h,52,9-h+5);
   for(let j=h+4;j<12;j+=4)for(let t=-22;t<21;t+=6)r(t,j,4,2);
   if(i===12)r(10,-6,12,13,b)
  }else if(i===15){frame(-21,-14,42,28);for(let n=0;n<6;n++){r(-17,n*4-11,2,2);r(15,n*4-11,2,2)}poly(b,x-5,y-8,x+9,y,x-5,y+8)}
  else if(i===16){frame(-24,-13,48,26);[4,12,7,17,9,13,5].forEach((h,j)=>r(j*6-19,-h/2,3,h,j===3?b:a))}
  else if(i===17){[-14,0,14].forEach((u,j)=>{r(u-1,-12,2,24);r(u-5,[2,-6,-2][j],10,5,j===1?b:a)})}
  else{
   const h=i===6?6:1;
   for(let [color,t] of [[a,0],[d,2]]){
    for(let k of [-1,1]){disc(x+k*16,y-1,12-t,color);disc(x+k*20,y+h,9-t,color)}
    r(-17,-12+t,34,19-2*t,color)
   }
   plus(-16,0);r(-5,2,4,2);r(1,2,4,2);
   if(i===8)[9,15,21].forEach((u,j)=>disc(x+u,y+4-j*3,2,b));
   else for(const [u,v] of [[16,-5],[11,0],[21,0],[16,5]])disc(x+u,y+v,2,b)
  }
 }
 function landscape(s){
  const grad=c.createLinearGradient(0,53,0,210);grad.addColorStop(0,ink);grad.addColorStop(1,s.theme===1?'#643169':'#2b3155');box(0,53,320,160,grad);
  for(let j=-21;j<22;j++){if(j>0&&(j%5)<2)continue;const a=R(Math.sqrt(462-j*j));box(43-a,174+j,a*2,1,j<0?'#ab5276':'#ce5b83')}
  if(s.theme===1)for(let i=0;i<6;i++)line(0,136+i*4,220,220+i*4,['#fd6c87','#ffb56d','#efdf66','#78e7ae','#70cbf8','#996dda'][i],4);
  for(let x=0;x<320;x+=3){let y=186-Math.floor((x%37)*.45+5*S(x*.08));box(x,y,3,213-y,'#191a3b')}
  box(0,185,320,28,ink);
  for(let j=-10;j<=10;j++)line(160+j*18,185,160+j*64,213,'#363457');
  for(let j=0;j<6;j++)box(0,185+j*j,320,1,'#423663')
 }
 function card(i,x,y,on,short){
  let a=on?sea:slate,b=on?pink:muted;x=R(x);y=R(y);
  box(x-43,y,86,74,a);box(x-48,y+5,96,63,a);box(x-44,y+5,88,40,ink);
  for(let j=0;j<3;j++)box(x-39,y+10+j*4,7,2,a);
  icon(i,x,y+24,on);mid(short[i],y+49,on?ink:muted,2,x);
  box(x-33,y+66,66,8,ink);for(let k=0;k<9;k++)box(x-30+k*7,y+68,4,6,b)
 }
 function home(s){
  mast(s,s.list?'SYSTEMS':'CARTRIDGES');landscape(s);
  const n=s.tiles.indexOf(s.sys),m=s.tiles.length;
  if(!s.list){
   for(let k=-3;k<=3;k++){
    const d=k+s.slide;
    if(Math.abs(d)<2.1)card(s.tiles[(n+k+m)%m],160+d*105,61+Math.min(1,Math.abs(d))*21,Math.abs(d)<.5,s.short)
   }
   box(144,141,32,3,sea);const a=s.names[s.sys];
   box(156-a.length*6,162,8+12*a.length,20,ink);
   mid(a,165,white,2);box(99,189,122,15,slate);mid('PRESS DATA TO OPEN',193,white);
  }else{
   const page=Math.floor(n/7)*7;
   s.tiles.slice(page,page+7).forEach((i,j)=>{
    let y=61+j*20;box(10,y,300,18,i===s.sys?sea:slate);
    txt(String(page+j+1).padStart(2,'0'),16,y+5,i===s.sys?ink:sea);txt(s.names[i],39,y+5,i===s.sys?ink:white)
   })
  }
  foot('DATA BROWSE    K2 LCD    K3 SKIN    SLIDE FX','SHIFT + B2: VIEW            (SHIFT + B3) X 2: EXIT')
 }
 function library(s){
  const {sys,items,row,entry}=s,heading=s.folder?'DEMOSCENE':sys===1?'ATARI 2600 / 5200 / 7800 / XL-XE':s.names[sys];
  mast(s,'LIBRARY',!sys);
  box(10,55,4,19,sea);txt(heading,22,heading.length>24?60:56,white,heading.length>24?1:2);
  txt(s.folder?'DEMO LIST':'GAME LIST',12,79,muted);box(77,76,15,12,slate);
  const pg=Math.floor(row/6);txt(String.fromCharCode(65+pg),82,79,sea);
  if(items.length>6)txt('PAD BANK: PAGE',99,79,muted);
  txt((items.length?row+1:0)+' / '+items.length,306,79,muted,1,'right');
  if(s.details&&entry){
   box(10,94,300,109,slate);
   icon(entry.sys,160,119);
   mid(entry.name,149,white,entry.name.length>23?1:2);
   mid(entry.file||'OPEN FOLDER',173,sea);
   mid(entry.badge,189,pink)
  }else items.slice(pg*6,pg*6+6).forEach((a,i)=>{
   const y=91+i*18,on=a===entry,key=i+pg*6+1;
   box(10,y,300,16,on?sea:slate);box(12,y+1,25,14,ink);
   txt(String(key).padStart(3,'0'),15,y+5,on?sea:muted);
   txt(a.name.slice(0,34),41,y+5,on?ink:white);
   txt(a.badge,249,y+5,on?ink:pink);
   if(s.faves.includes(a))txt('+',298,y+5,on?ink:sea)
  });
  if(!items.length){mid('NO FAVORITES YET',121,white,2);mid('PRESS SAMPLE SELECT IN A LIBRARY',149,sea)}
  foot(entry?.route?.startsWith('msx')?'DATA PLAY '+entry.badge+'             STOP BACK':'DATA TURN      PRESS '+(entry?.folder?'OPEN':'PLAY')+'      STOP BACK',sys?'SHIFT+B2: VIEW   -+: SYS  SAMPLE SELECT: FAVORITES':'SAMPLE SELECT: FAV    B3: SETTINGS')
 }
 function splash(s){
  const t=s.boot,k=Math.min(1,t/1.68);
  box(0,0,320,240,'#0e1229');
  if(t<1.72){
   avatar(116,12,88);icon(3,258,60);icon(16,62,60);
   txt('EMU',86,112,sea,3);txt('PLER',140,112,white,3);
   mid(['WAKING THE DECK','READING MANIFEST','MAPPING CONTROLS','CHECKING INTEGRITY','DECK READY'][Math.floor(k*4.99)],149,white);
   box(30,170,260,5,slate);box(30,170,260*k,5,sea);mid('- OSCILLUNE -',200,muted)
  }else{
   const e=1-(1-Math.min(1,(t-1.72)/.39))**3;
   avatar(116-84*e,11+65*e,89);txt('EMU',86+52*e,112,sea,3);txt('PLER',140+52*e,112,white,3)
  }
 }
 const help=[
 ['NAVIGATION CONTROLS','DATA TURN   BROWSE','DATA PRESS  OPEN','B3          PREFERENCES','STOP        LEAVE LIBRARY','- / +       SWITCH SYSTEM','PAD BANK    NEXT PAGE'],
 ['GAME CONTROLS','PADS 9 10 11 14   MOVE','LIT BUTTONS      ACTION','B3 TWICE         EXIT','TAP TEMPO        WEB PAUSE','B1               WEB SAVE','FULL MAPS IN THE DEVICE MANUAL'],
 ['EMULATION INFO','SAMPLE LIBRARY NAVIGATION','ROW BADGES IDENTIFY FORMATS','WEB GAME USES THREE ART STYLES','NO ROMS ARE LOADED HERE'],
 ['PLAYER / STUDIO','DATA    SELECT OR PLAY','K1      SEEK','B2      VISUALIZER OR TRIM','STOP    STOP PLAYBACK','B3      RETURN TO LIST','WEB PREVIEW USES A SYNTH TONE'],
 ['ABOUT','EMUPLER WEB DEMO','BY OSCILLUNE','EMULATOR INSIDE SAMPLER','WEB CONTROL DEMO','NOT DEVICE FIRMWARE']
 ];
 function utility(s){
  if(s.screen==='off'){box(0,0,320,240,'#06070d');mid('PRESS DATA TO RESTART',117,muted);return}
  mast(s,'WEB PREVIEW');
  const h={settings:'PREFERENCES',state:'SAVE / LOAD STATE',manual:'MANUAL',save:'SAVE TRIM',trim:'TRIM',interface:'INTERFACE',mediaList:s.names[s.sys],media:s.names[s.sys]};
  if(s.screen==='about'||s.screen==='help'){
   const [title,...lines]=help[s.setting];mid(title,61,white,2);
   lines.forEach((v,i)=>txt(v,24,93+i*18,i%2?muted:sea));
   foot('STOP / B3: BACK',s.screen==='help'?'- / +: CHANGE PAGE':'OSCILLUNE');return
  }
  mid(h[s.screen]||'EMUPLER',60,white,2);
  if(s.screen==='media'){
   mid(s.media?'RIVER CUT.WAV':'RIVER.WAV',84,sea);
   for(let i=0;i<150;i++){const a=Math.round((s.visual?36*Math.abs(S(i*.16+s.position*8)):32*Math.abs(C(i*.13)*S(i*.54)+S(i*.69)*.25)));box(10+i*2,s.visual?176-a:137-a,1,s.visual?a:a*2,i/150<s.position/12?sea:muted)}
   box(10+s.position*25,96,2,84,pink);
   mid((s.playing?'PLAYING   ':'STOPPED   ')+s.position.toFixed(1)+' / '+s.cut[1].toFixed(1)+' S',192,white);
   foot('DATA / PLAY    K1 SEEK    B2 '+(s.sys===16?'TRIM':'VIEW'),'STOP: '+(s.sys===16?'STOP':'REWIND')+'      B3: BACK');return
  }
  const opts=s.screen==='interface'?['VIEW     '+(s.list?'LIST':'CAROUSEL')]:s.screen==='mediaList'?['RIVER.WAV',...(s.stored&&s.sys===16?['RIVER CUT.WAV']:[])]:s.settings;
  opts.forEach((a,i)=>{const y=84+i*20,on=i===(s.screen==='mediaList'?s.media:s.menu);box(12,y,296,18,on?sea:slate);txt(a,21,y+6,on?ink:white)});
  if(s.screen==='save')mid(s.playing?'PLAYING PREVIEW':'PLAY: PREVIEW',167,sea);
  foot(s.screen==='interface'?'- / +: CHANGE VIEW':'DATA TURN: SELECT   PRESS: OPEN','STOP / B3: BACK')
 }
 const renderGame=window.makeGameRenderer({c,box,txt,mid,disc,poly,line,bird});
 return s=>{
  [sea,pink]=[['#65f2d5','#ff6da2'],['#ffcc52','#f67fbe'],['#78bdff','#74eeff'],['#ff98db','#80e4ff']][s.theme];
  if(s.screen==='home')home(s);else if(s.screen==='library')library(s);else if(s.screen==='boot')splash(s);else if(s.screen==='game')renderGame(s.game);else utility(s);
  if(s.toast||s.shift){const msg=s.shift?'SHIFT':s.toast,w=msg.length*6+22;box(160-w/2,182,w,25,sea);box(162-w/2,184,w-4,21,ink);mid(msg,191,white)}
  if(s.bright<1)box(0,0,320,240,'rgba(0,0,0,'+(1-s.bright)+')')
 }
}
window.makeLCD=create;
})();
