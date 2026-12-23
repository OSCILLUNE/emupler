/* Tape Chase. Original browser game, with a shared stage across three renderers. */
(()=>{
'use strict';
window.makeGameRenderer=({c,box,txt,mid,disc,poly,line,bird})=>{
 const {sin,cos,round:r,PI}=Math,navy='#100e29',ice='#4ff9fc',cream='#fff4cb',peach='#ff9667',pink='#ff4b94';
 function sunset(art,t){
  const block=art===0,p3=art===2;
  const band=block?12:p3?4:2;
  const palette=['#211044','#44217e','#762698','#a8388c','#db4879','#ff6f61','#ffb768'];
  for(let y=0;y<130;y+=band){
   let i=y/130*6,k=Math.floor(i),color=palette[k];
   if(!block){
    const channel=(a,b)=>parseInt(palette[a].slice(b,b+2),16);
    color='rgb('+[1,3,5].map(b=>r(channel(k,b)*(1-i+k)+channel(k+1,b)*(i-k))).join(',')+')'
   }
   box(0,y,320,band,color)
  }
  for(let i=0;i<31;i++){
   const x=(i*87)%321,y=29+(i*i*113)%48;
   box(x,y,block?3:1,block?2:1,cream);if(!block&&sin(i+t*2)>.78){box(x-1,y,3,1,cream);box(x,y-1,1,3,cream)}
  }
  for(let j=-38;j<=38;j+=block?4:1){
   if(j>0&&(j%8)<(block?4:j/9+1))continue;
   const a=block?r(Math.sqrt(1444-j*j)/4)*4:r(Math.sqrt(1444-j*j));
   box(181-a,79+j,a*2,block?4:1,j<-9?cream:j<6?'#ffde72':'#ffb960')
  }
  if(!block)for(let i=0;i<18;i++){
   const x=((i*43+t*3)%400)-60,y=41+i*21%61,w=6+i%7*6;
   box(x,y,w,1,'#ffb8a660');box(x+7,y-1,w/2,1,'#ffd9a346')
  }
  for(let j=0;j<2;j++)for(let i=-1;i<10;i++){
   let x=i*41-j*14,y=r(99+13*sin(i*7.7+j)+j*12);
   let a=j?'#482267':'#83306e',b=j?'#6a2972':'#ac3a72';
   if(block){for(let q=0;q<44;q+=4)box(x+q,y+Math.abs(q-20),4,45,a)}
   else {poly(a,x-18,131,x+21,y,x+62,131);poly(b,x+21,y,x+28,123,x+53,131);if(!p3)line(x-8,122,x+21,y,'#ee6c85')}
  }
  box(0,116,320,26,block?'#663396':'#803688');
  for(let j=0;j<12;j++){let x=r(16*sin(j*883+t*2));box(162+x,117+2*j,30-j,1,'#ff9b76')}
  for(let i=0;i<23;i++){
   const x=i*15;if(x>120&&x<220)continue;
   const y=block?r((104+cos(i*12.7)*12)/4)*4:r(99+cos(i*12.7)*18+8*sin(i*16.1));
   box(x,y,17,133-y,'#241644');
   if(!block){
    box(x+1,y-4,9,5,'#241644');box(x+8,y-10,1,10,'#241644');
    box(x,y+1,2,130-y,'#4e2566');
    for(let k=0;k<8;k++)if(y+k*4<124)box(x+4+(k*i%2)*4,y+3+k*4,5,1,k%3?pink:'#feb469')
   }
  }
  // The waterfront boardwalk
  box(0,134,320,107,block?'#341857':'#231543');
  if(block){for(let j of [136,154,176,204,236])box(0,j,320,4,'#743570')}
  else {
   for(let j=0;j<12;j++){const y=136+j*4+j*j*.67;box(0,y,320,1,j<4?'#a94282':'#652b75')}
   for(let i=-8;i<=8;i++){
    let x=169+22*i;
    if(p3){
     if(!(i%2))poly('#57236354',x,136,x+22,136,180+64*(i+1),240,180+64*i,240);
     line(x,136,180+64*i,240,'#af478e')
    }else line(x,136,169+65*i,240,'#8e3d90');
    if(i%2===0)box(x,130,6,6,'#412354')
   }
   for(let i=0;i<52;i++)box((i*57)%320,142+i*17%94,1+i%9,1,'#d369b031')
  }
  box(0,130,320,4,'#171334');box(0,129,320,block?3:1,ice);
  for(let pos of [32,288]){
   const a=pos<100?1:-1,x=pos+a*10,y=pos<100?57:69;
   if(block){
    for(let j=0;j<16;j++)box(x-Math.floor(j/6)*4*a,y+j*5,7,5,navy);
    for(let k of [-1,1])for(let j=0;j<7;j++){
     box(x+j*4*k,y+4*r(1-3*sin(j*.47)),5,5,navy);box(x+j*4*k,y+4*r(1+j*.6-3*sin(j*.47)),5,5,navy)
    }
   }else{
    poly(navy,pos-6,138,x-2,y,x+3,y,pos+5,138);
    line(pos+4,134,x+2,y, '#813961');
    for(let j=0;j<7;j++){
     const d=j*PI*2/7+.22,dx=cos(d)*36,dy=sin(d)*19-7;
     const endY=y+dy+9+2*sin(t*1.6+j);
     poly(navy,x,y,x+dx*.5,y+dy*.5-7,x+dx,endY,x+dx*.6,y+dy*.5+2);
     if(!p3)for(let k=0;k<5;k++)line(x+dx*(.36+k*.115),y+dy*(.44+k*.1),x+dx*(.42+k*.115),y+dy*(.5+k*.12)+8,navy,2);
     line(x,y,x+dx*.5,y+dy*.5-6,'#9b3966')
    }
   }
  }
 }
 function tape(x,y,t,art){
  x=r(x);y=r(y);let a=art===0?2:1;
  if(art===2){poly('#d99956',x-11,y+7,x+11,y+7,x+14,y+4,x+14,y-10,x-8,y-10,x-11,y-7)}
  box(x-12,y-8,24,16,navy);box(x-11,y-7,22,14,'#ffcd52');box(x-9,y-5,18,8,'#ff734e');box(x-8,y-4,16,6,navy);
  for(let u of [-5,5]){disc(x+u,y-1,2,cream);box(x+u,y-1,1,1,navy)}
  box(x-6,y+4,12,2,navy);
  for(let i=0;i<4;i++){const q=x+r(17*cos(t*2+i*1.57)),v=y+r(13*sin(t*2+i*1.57));box(q-1,v,3,a,cream);box(q,v-1,a,3,cream)}
 }
 // A low-resolution sprite with a separate run cycle.
 const chunky=[
 '        ccccc    ',
 '      cpbbbbb bb ',
 '     cpllbblbbb  ',
 '     ppcklkkbb   ',
 '     pckklwwkb   ',
 '     ppckbbwkgg  ',
 '      pbbblkkggg ',
 '       blb  rr   ',
 '       blb       ',
 '       blb       ',
 'bbbbb bblb       ',
 ' blblbblbb       ',
 '  bbblbbb        ',
 ' blbbbbbb        ',
 '   bbbbb         '];
 const paint={c:ice,p:'#b880ff',l:'#ebb485',b:'#a06956',w:cream,k:navy,g:'#a9b5c2',r:pink};
 function sprite8(g){
  const step=g.moving?r(2*sin(g.step)):0;
  for(let d of [-1,1]){
   const x=-6+d*5;box(x,-14,4,10,paint.l);box(x+step*d*2,-8,4,8,paint.l);box(x+step*d*2,-4,9,4,paint.l)
  }
  chunky.forEach((s,y)=>[...s].forEach((a,x)=>{if(paint[a])box(x*3-22,(y-19)*3+Math.abs(step),3,3,paint[a])}));
  if(g.act||g.wave)box(4,-22,14,4,paint.l)
 }
 function sprite16(g){
  let walk=g.moving?sin(g.step):0,h=g.moving?Math.abs(walk)*2:sin(g.age*3),kick=!!g.act;
  const fur='#81525a',light='#dd9e72',edge='#311f3b',sh='#5a3c50',tan='#bc7e67';
  for(let d of [-1,1]){
   let x=-6+d*6,y=-18,v=x+walk*7*d,q=d*walk>0?-4*d*walk:0;
   if(kick&&d>0){v=21;q=-17}
   line(x,y,x-3,-10+q*.5,edge,5);line(x-3,-10+q*.5,v,q-5,edge,5);
   line(x+1,y,x-2,-10+q*.5,light,2);line(x-2,-10+q*.5,v+1,q-4,light,2);
   box(v,q-5,9,5,edge);box(v+1,q-4,8,2,light)
  }
  c.save();c.translate(0,r(h)-1);
  poly(edge,-21,-28,-29,-33,-14,-32,-5,-37,14,-30,8,-17,-10,-14,-24,-20);
  disc(-6,-26,13,edge);disc(-6,-26,11,fur);disc(-3,-25,9,tan);
  poly(sh,-22,-29,-28,-28,-14,-22,-4,-20,-14,-32);
  poly(tan,-25,-31,-12,-32,-1,-28,-11,-30,-7,-26);
  for(let i=0;i<6;i++){
   const x=1+r(i*.9),y=-27-i*4;
   box(x-3,y,13,6,edge);box(x-2,y,11,6,tan);box(x+4,y,4,6,light);box(x-4,y+2,4,2,fur)
  }
  c.save();c.translate(-1,-30);c.rotate(g.wave?1.8+sin(g.age*25)*.35:-.25+walk*.35);
  poly(edge,3,0,-6,-2,-18,6,-13,6,-17,10,-10,9,-14,13,-5,11,3,7);
  poly(tan,2,0,-6,-1,-15,5,-8,3,-13,8,-6,5,-10,10,1,6);
  line(-7,1,-1,0,light,2);c.restore();
  if(bird.width)c.drawImage(bird,-9,-71,40,38);
  if(g.age%3.1<.1)line(10,-52,17,-50,'#3f2a40',2);
  c.restore()
 }
 // PSX-like articulated triangle mesh. Generate facets in world space, apply
 // camera yaw and pitch, perspective divide and snap to the 320x240 pixel grid.
 function sprite32(g){
  const tri=[],walk=g.moving?sin(g.step):0,bob=walk?Math.abs(walk)*2:sin(g.age*3)*.65;
  const yaw=.20+.11*sin(g.age*2)+walk*.19,ca=cos(yaw),sa=sin(yaw);
  const rotate=([x,y,z])=>[ca*x+sa*z,y*.994-.11*(z*ca-x*sa),ca*z-sa*x+y*.11];
  const cols=['#754858','#ab7569','#e1ab86','#533445','#38273c','#0c1128','#9dabc6','#fff8e4','#19eaff','#ba73ff','#ff5873'];
  function face(A,B,D,col){
   const pts=[A,B,D].map(rotate);
   const [[a,b,d],[e,f,h],[i,j,k]]=pts;
   const X=(f-b)*(k-d)-(h-d)*(j-b),Y=(h-d)*(i-a)-(e-a)*(k-d),Z=(e-a)*(j-b)-(f-b)*(i-a);
   const light=.84+.26*((Y-X*.35+Z*.6)*Math.sign(Z)/(Math.hypot(X,Y,Z)||1));
   const base=parseInt(cols[col].slice(1),16);
   const color='rgb('+[16,8,0].map(n=>Math.min(255,r(((base>>n)&255)*light))).join(',')+')';
   tri.push([(d+h+k)/3,color,pts.flatMap(([x,y,z])=>[x*260/(260-z),-y*260/(260-z)])])
  }
  function gem(x,y,z,w,h,b,col,n=6){
   const point=a=>[x+cos(a)*w,y+sin(a)*h,z];
   for(let j=0;j<n;j++){
    const p=point(2*PI*j/n),q=point(2*PI*(j+1)/n);
    face(p,q,[x,y,z+b],col);face(p,[x,y,z-b],q,col)
   }
  }
  function bone(p,q,w,v,col){
   const ring=(a,k)=>[[-k,0,k],[k,0,k],[k,0,-k],[-k,0,-k]].map(d=>a.map((f,n)=>f+d[n]));
   const l=ring(p,w),m=ring(q,v);
   for(let i=0;i<4;i++){let j=(i+1)%4;face(l[i],m[i],m[j],col);face(l[i],l[j],m[j],col)}
  }
  for(let d of [-1,1]){
   const q=d*walk,kick=g.act&&d>0;
   const foot=[kick?21:-6+10*q,3+(kick?16:Math.max(q*4,0)),d*5],knee=[-9+q*5,13+(kick?7:0),d*5];
   bone([-5,23,d*4],knee,3,2,1);bone(knee,foot,1.9,1.4,2);gem(foot[0]+3,foot[1],foot[2],8,3,3,2,5)
  }
  gem(-7,28+bob,0,19,13,12,1,8);
  bone([3,26+bob,1],[9,53+bob,1],6.1,4,2);
  for(let i=0;i<4;i++)gem(-17+i,27+i*3+bob,3,13-i*2,3,5,1,5);
  for(let d of [-1,1]){
   const end=g.wave?[14,44+5*sin(g.age*24),d*12]:[-17+walk*3,21+bob,d*11];
   bone([-4,34+bob,d*10],end,5,1,0)
  }
  const h=57+bob;
  gem(9,h,0,15,13,11,1,9);
  for(let j=0;j<4;j++)face([-3+j*5,h+5,6],[1+j*5,h+6,7],[-8+j*7,h+14+3*(j%2),6],j%2?1:0);
  gem(16,h,9,5.6,4.6,2,7);gem(18,h-.6,11,2,3,1,5);
  face([9,h+7,11],[21,h+1,12],[12,h+3,12],5);
  face([14,h-3,10],[22,h-2,7],[32,h-11,4],6);
  face([14,h-3,10],[21,h-8,8],[32,h-11,4],6);
  face([13,h-4,10],[21,h-9,7],[19,h-13,7],10);
  for(let j=0;j<6;j++){
   const a=j*PI/6,b=(j+1)*PI/6;
   bone([3,h+14*sin(a),12*cos(a)],[3,h+14*sin(b),12*cos(b)],2,2,8)
  }
  gem(1,h-1,11,8,10,3,9,9);gem(1,h-1,14,6,8,2,8,9);gem(1,h-1,16,4,6,1,5,8);
  tri.sort((a,b)=>a[0]-b[0]);c.lineWidth=.68;
  for(let [,col,pts] of tri){poly(col,...pts);c.strokeStyle=col;c.stroke()}
 }
 return g=>{
  const t=g.age,art=g.art;
  sunset(art,t);
  c.save();c.translate(r(g.x),r(g.y));c.fillStyle='#100926a9';c.beginPath();c.ellipse(0,0,22-g.z*.17,5,0,0,PI*2);c.fill();
  c.translate(0,-r(g.z));const size=art===2?.79+(g.y-140)*.004:1;c.scale(g.dir*size,size);
  [sprite8,sprite16,sprite32][art](g);c.restore();
  if(g.win<=0)tape(g.target[0],g.target[1]-15+3*sin(t*4),t,art);
  for(let [x,y,d] of g.fire){disc(x,y,5,pink);disc(x,y,3,cream);box(x-d*8,y,3,2,ice)}
  for(let [x,y,,,l] of g.stars){box(x,y,l*7,l*7,l>.4?cream:l>.2?ice:pink)}
  box(0,0,320,24,navy);box(0,23,320,1,ice);txt('TAPE CHASE',8,8,cream);
  for(let j=0;j<8;j++){box(103+j*14,7,11,9,j<g.count?'#ffca64':'#413453');box(105+j*14,9,7,3,navy)}
  txt(String(g.score).padStart(6,'0'),310,8,ice,1,'right');
  if(g.paused||g.win>0){
   box(40,84,240,54,navy);box(40,84,240,2,pink);mid(g.paused?'PAUSED':'MIXTAPE READY!',95,cream,2);mid(g.paused?'TAP TEMPO TO RESUME':'EIGHT TAPES IN THE BAG',120,ice)
  }else if(g.age<3.6&&!g.moving){box(65,223,190,14,navy);mid('COLLECT 8 TAPES - MOVE OR FIRE',227,cream)}
 }
};
})();
