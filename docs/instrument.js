/* EMUPLER • procedural MPC Sample study. Space: x right, y down, +z toward viewer.
   One indexed mesh and three texture units. No model files or third-party renderer. */
(()=>{
'use strict';
const rad=Math.PI/180, {cos,sin,PI}=Math;
const vs=`
attribute vec3 p,n,c;
attribute vec2 uv;
attribute float mat,key;
varying vec3 N,C,P;
varying vec2 U;
varying float M,K; varying vec2 cell;
uniform mat3 R;
uniform float span,press[16],slider,rotation;
void main(){
  M=mat; U=uv; N=R*n; C=c;
  float hit=0.;
  if(key>=0.)hit=press[int(key)];
  cell=vec2(mod(key,4.),floor(key/4.));
  K=hit;
  vec3 pos=p; if(key< -2.5){vec2 off=p.xy-vec2(485.,395.); pos.xy=vec2(485.,395.)+mat2(cos(rotation),sin(rotation),-sin(rotation),cos(rotation))*off;}else if(key< -1.5)pos.y+=slider; P=R*(pos-vec3(280.,330.,-22.+hit*5.));
  gl_Position=vec4((P.xy*vec2(1.,-1.))*2./span,-P.z/800.,1.-P.z/1780.);
}`;
const fs=`
precision highp float;
varying vec3 N,C,P;
varying vec2 U;
varying float M,K;
varying vec2 cell; uniform sampler2D ink,lcd,led;
uniform float audio;
float sat(float v){return clamp(v,0.,1.);}
void main(){
 vec3 n=normalize(N),e=normalize(vec3(0.,0.,1780.)-P);
 vec3 h=reflect(-e,n);
 float fr=pow(1.-sat(dot(n,e)),3.);
 vec3 col=C;
 float rough=.64;
 if(M>.5&&M<1.5)col=texture2D(ink,U).rgb;
 if(M>1.5&&M<2.5){
    vec3 screen=texture2D(lcd,U).rgb;
    float glint=.045+.07*pow(1.-U.y,5.);
    gl_FragColor=vec4(screen*1.14+vec3(.02,.025,.06)+glint*vec3(.55,.65,1.),1.);return;
 }
 vec3 l=normalize(vec3(-.5,-.87,1.1));
 float shade=.48+.51*max(dot(n,l),0.)+.065*n.z;
 if(M>.5&&M<1.5)shade*=.935-.07*P.x/500.-.06*P.y/500.;
 vec3 light=vec3(1.,.976,1.)*shade;
 light+=vec3(.28,.11,.025)*max(n.x,0.)+vec3(.095,.06,.26)*max(n.y,0.);
 float strip=pow(max(0.,dot(h,normalize(vec3(-.7,-.85,.35)))),24.);
 float soft=pow(max(0.,dot(h,normalize(vec3(-.18,-.9,.45)))),5.);
 vec3 spec=vec3(.25*strip+.037*soft);
 float rim=sat(dot(n,normalize(vec3(1.,-.3,-.24))));
 vec3 edge=vec3(.86,.27,.11)*rim*rim*rim+vec3(.33,.19,.95)*pow(sat(dot(n,normalize(vec3(-.48,.85,-.44)))),3.);
 if(M>2.5&&M<3.5){
   vec2 st=U*2.-1.;
   float border=max(abs(st.x),abs(st.y));
   float v=pow(border,4.);
   col=texture2D(led,(cell+clamp(U,.02,.98))/4.).rgb; col=col*(.94+.08*v-.11*st.y)+.055*v;
   light=vec3(1.02);
   spec*=.29;
   edge*=.35;
 }else if(M>3.5&&M<4.5){
   gl_FragColor=vec4(C,1.);return;
 }else if(M>4.5&&M<5.5){
   float band=cos(atan(U.x-.5,U.y-.5)*68.);
   col*=.93+.07*band;
   spec*=1.35;
 }else if(M>5.5){
   spec*=.25;edge*=.44;
 }
 if(M>.5&&M<1.5){
  vec2 panel=U*(2048./3.);
  vec2 meter=mod(panel-vec2(392.,79.),vec2(14.,18.));
  if(panel.x>=392.&&panel.x<420.&&panel.y>=79.&&panel.y<169.&&meter.x<9.&&meter.y<13.&&audio>(157.-panel.y)*.011){
   gl_FragColor=vec4(panel.y<93.?vec3(1.,.34,.16):panel.y<115.?vec3(1.,.81,.26):vec3(.38,1.,.63),1.);return;
  }
 }
 vec3 color=col*light+spec+edge*(.23+fr*.67)+fr*vec3(.14,.08,.19);
 if(M<.5||M>4.5) color+=vec3(.09,.022,.015)*smoothstep(100.,300.,P.x);
 color+=.014*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5);
 gl_FragColor=vec4(color,1.);
}`;
function model(){
 const map=document.createElement('canvas'),s=3;
 map.width=2048;map.height=2048;
 const g=map.getContext('2d',{alpha:false});
 g.scale(s,s);g.fillStyle='#dedbd4';g.fillRect(0,0,684,684);
 const pts=[],idx=[],pads=[];
 const color=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
 const panel=[0,0,560,671],bl='#1b1b20',black='#0c0b10',white='#e1ddd6',ash='#35353a';
 // Swept round-rectangle profiles. Side walls, radiused transitions and caps have independent normals.
 function solid(x,y,w,h,r,z0,z1,b,base,face=base,material=0,tex=null,key=-1,sideMat=0){
  const circular=r>=Math.min(w,h)*.5-.001,steps=circular?16:(r>8?8:4),
   count=(steps+1)*4,bv=Math.min(b,r,(z1-z0)*.5),cx=x+w/2,cy=y+h/2;
  const wall=color(base),top=color(face);
  function vertex(X,Y,Z,a,d,f,rgb,m){
   const u=(X-x)/w,v=(Y-y)/h;
   pts.push(X,Y,Z,a,d,f,...rgb,...(tex&&m===1?[(tex[0]+u*tex[2])*s/2048,(tex[1]+v*tex[3])*s/2048]:[u,v]),m,key)
  }
  function ring(z,inset,angle,mat,ink,link){
   const start=pts.length/13;
   for(let j=0;j<4;j++)for(let i=0;i<=steps;i++){
    const a=PI*.5*(j+i/steps),u=cos(a),v=sin(a);
    const X=cx+((j===0||j===3)?1:-1)*(w/2-r)+u*(r-inset);
    const Y=cy+(j<2?1:-1)*(h/2-r)+v*(r-inset);
    vertex(X,Y,z,u*cos(angle),v*cos(angle),sin(angle),ink,mat)
   }
   if(link)for(let i=0;i<count;i++){const a=start+i,f=start+(i+1)%count;idx.push(a-count,f-count,a,a,f-count,f)}
   return start;
  }
  function cap(start,Z,norm,rgb,m){
   const mid=pts.length/13;vertex(cx,cy,Z,0,0,norm,rgb,m);
   for(let i=0;i<count;i++)idx.push(mid,start+i,start+(i+1)%count)
  }
  if(z0<-10)cap(ring(z0,bv,-PI/2,0,wall,false),z0,-1,wall,0);
  ring(z0,bv,-PI/2,sideMat,wall,false);
  ring(z0+bv*.29,bv*.29,-PI/4,sideMat,wall,true);
  ring(z0+bv,0,0,sideMat,wall,true);
  ring(z1-bv,0,0,sideMat,wall,true);
  ring(z1-.293*bv,.293*bv,PI/4,sideMat,wall,true);
  ring(z1,bv,PI/2,sideMat,material===3?top:wall,true);
  cap(ring(z1,bv,PI/2,material,top,false),z1,1,top,material)
 }
 function fill(x,y,w,h,r,c,blur=0,oy=0,ox=0,shadow='#070410aa'){
  g.save();g.fillStyle=c;
  if(blur){g.shadowColor=shadow;g.shadowBlur=blur*s;g.shadowOffsetX=ox*s;g.shadowOffsetY=oy*s}
  g.beginPath();g.roundRect(x,y,w,h,r);g.fill();g.restore()
 }
 function print(a,x,y,sz,c=bl,style='800',limit=130,align='center'){
  g.font=style+' '+sz+'px Arial, sans-serif';g.textAlign=align;g.textBaseline='middle';g.fillStyle=c;g.fillText(a,x,y,limit)
 }
 // Resin enclosure, bottom lip, seam and rubber feet
 solid(6,7,548,658,22,-79,-39,8,'#20202a','#181720');
 solid(3,3,554,665,22,-51,-25,4,'#16151e');
 solid(1,1,558,669,22,-42,-23,4,'#a8a39d');
 solid(0,0,560,671,22,-29,0,6,'#d7d4cb',white,1,panel);
 for(const x of [44,516])for(const y of [42,629])solid(x-19,y-19,38,38,19,-84,-77,2,'#121116');
 // underside, shallow recessed outline and a bank of vents
 solid(55,98,450,476,10,-80,-78,1,'#13121b');
 for(let i=0;i<22;i++)solid(92+i*17,115,8,50,4,-81,-79,1,black);
 // front silkscreen
 const sheen=g.createLinearGradient(0,0,560,640);
 sheen.addColorStop(0,'#eae8df');sheen.addColorStop(.52,'#dad8d3');sheen.addColorStop(1,'#c4bfbb');
 fill(0,0,560,671,20,sheen);
 fill(10,12,540,176,12,'#121219',3,1,0,'#ffffffaa');
 const glass=g.createLinearGradient(40,0,548,170);glass.addColorStop(0,'#14141a');glass.addColorStop(.48,'#29282e');glass.addColorStop(1,'#0e0e14');
 fill(11,13,538,173,11,glass);
 print('AKAI',33,46,26,'#ed3c26','900',62,'left');
 print('professional',34,64,10,'#ed3c26','italic bold',65,'left');
 print('MPC SAMPLE',455,46,17,'#e83a27','900',115);
 print('MAIN VOLUME',76,165,7.3,white);
 print('A',143,146,17,white);print('DATA',485,355,9);
 for(let i=0;i<3;i++){fill(214+49*i,37,37,19,5,black,4,3,1);fill(630,5+i*19,33,16,0,'#2d2c32');print('B'+(i+1),646.5,13+i*19,10,white);solid(216+i*49,38,33,16,4,0,7,2,bl,bl,1,[630,5+i*19,33,16])}
 for(let j=0;j<17;j++)for(let i=0;i<16;i++){
  const x=430+i*5.9+(j%2)*2.95,y=72+j*6;
  if((i==0||i==15)&&(j==0||j==16))continue;
  fill(x-2,y-2,4.4,4.4,2.2,'#07070b',.5,.7,0,'#505054');
 }
 for(let j=0;j<5;j++)for(let i=0;i<2;i++)fill(392+i*14,79+j*18,9,13,2,j>=4-i?'#65fe98':'#323237',j>=4-i?6:0,0,0,'#24fa99');
 fill(137,170,15,6,1,'#49f795',7,0,0,'#24fa99');
 fill(212,75,137,106,2,black);
 solid(212,75,137,106,2,0,2,.8,'#090910');
 solid(216,79,129,97,1,2,2.2,0,black,black,2);
 // wrist rest
 const rest=g.createLinearGradient(280,583,280,662);rest.addColorStop(0,'#67646b');rest.addColorStop(.09,'#504e54');rest.addColorStop(1,'#333239');
 fill(10,584,540,78,11,rest,2,1,0,'#fff8');
 for(let i=0;i<36;i++)fill(16,592+i*1.76,528,.38,.15,'#15141c25');
 print('M O D E',76,211,8);print('P A D   P L A Y',484,211,8);
 // deep keybed with backlit silicone
 fill(141,286,281,289,6,'#0b0b13',3,1,0,'#fff9');
 const labels=['FULL LEVEL','HALF SEQ','DOUBLE SEQ','MIDI CONFIG','COMPRESSOR','HALF SPEED','DOUBLE SPEED','MIDI CONFIG','FADER','REC QUANTIZE','RESAMPLE','SONG','TRIM SAMPLE','TIME CORRECT','WARP','PROJECT'];
 const colors=['#358ffc','#4861ff','#7752ff','#ae52f4','#1ccaba','#18bdde','#36a7ff','#6272fe','#ffad31','#ff8a28','#ff693a','#ff4758','#fe4941','#fb315c','#eb398b','#b54bea'];
 for(let j=0;j<4;j++)for(let i=0;i<4;i++){
   const k=i+j*4,key=i+(3-j)*4,x=149+68.5*i,y=294+70*j,col=colors[k];
   pads[key]=[x+29.7,y+29.7,11];
   fill(x-1,y-1,61,61,5,black,4);
   solid(x-1,y-1,62,62,6,0,3,1,black);
   solid(x,y,60,60,6,1,11,3.8,col,col,3,null,key,3);
   print(key+1+'  '+labels[key],x+30,y+64.5,6.2,'#ceced2','800',62)
 }
 // control knobs
 function knob(x,y,r,z,tick,alt=false){
  fill(x-r-2,y-r-2,r*2+4,r*2+4,r+2,'#13121a',8,6,4,'#040412aa');
  fill(x-r,y-r,r*2,r*2,r,black,5,2,1);
  solid(x-r-1,y-r-1,r*2+2,r*2+2,r+1,0,4,1,bl);
  solid(x-r,y-r,r*2,r*2,r,2,z,4,'#aba8a6','#eae8e6',0,null,-1,5);
  solid(x-r+2,y-r+2,r*2-4,r*2-4,r-2,z-.8,z+.5,.4,'#efece6');
  if(!alt){
   const w=Math.abs(tick)>0?10:2.4,h=w===10?2.4:10;
   solid(x-w/2+tick*(r-8),y-h/2-(1-Math.abs(tick))*(r-8),w,h,1.2,z+.5,z+1,.2,bl)
  }
 }
 knob(76,129,24,27,1);[181,282,383].forEach((x,i)=>{knob(x,253,22,28,i===0?1:0);print('K'+(i+1),x,281,8)});
 knob(485,395,25,22,0,true);solid(483.5,375,3,11,1,22.4,23.1,.2,bl,bl,0,null,-3);
 // fader
 fill(75,361,8,147,4,black);
 fill(105,436,12,7,1,'#203423');
 print('PAD FX',78,351,8);
 solid(59,458,41,33,3,0,13,2,'#cbc7c3','#efede9',0,null,-2);solid(59,472,41,3,1,13,13.4,.15,'#77747a','#77747a',0,null,-2);
 let ty=2;
 function key(x,y,label,sub='',c=ash,fg=white){
  const w=37,h=22,tex=[580,ty,w,h];
  fill(x-1,y-1,w+2,h+2,5,black,3,2,1);
  fill(577,ty-2,43,h+4,0,c);
  let lines=label.split('/');lines.forEach((v,i)=>print(v,598.5,ty+11+(i-(lines.length-1)/2)*8.5,8,fg,'bold',33));
  if(label==='■'||label==='▶')fill(583,ty+16,31,2,1,label==='■'?'#ff320b':'#66646c');
  if(sub)print(sub,x+18.5,y+26.8,6.6,bl,'bold',49);
  solid(x,y,w,h,4,0,8,1.7,c,c,1,tex);ty+=28;
 }
 const orange='#f96821',blue='#3979e3';
 key(30,222,'SAMPLE','INPUT CONFIG','#eeeae6',black);key(86,222,'SEQ','EDIT');
 key(30,258,'PAD/FX','FLEX BEAT',orange);key(86,258,'KNOB/FX','FX SELECT',orange);
 key(30,305,'SHIFT','',bl);key(86,305,'PAD/BANK');
 key(30,542,'ERASE','COPY');key(86,542,'NOTE/REPEAT','QUANTIZE');
 key(442,222,'CHOP','NOTE ON',blue);key(498,222,'MUTE','MUTE ALL',blue);
 key(442,258,'LOOP','REVERSE',blue);key(498,258,'16/LEVELS','TYPE',blue);
 key(442,305,'SAMPLE/SELECT','SAVE SAMPLE');key(498,305,'TAP/TEMPO','METRONOME');
 key(442,442,'−','UNDO');key(498,442,'+','REDO');
 key(442,493,'SAMPLE/RECORD','RECALL');key(498,493,'SEQ/RECORD','RECALL');
 key(442,542,'■');key(498,542,'▶','CONTINUE');
 return {pts:new Float32Array(pts),idx:new Uint16Array(idx),map,pads}
}
function device(canvas,screen,onView,io){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});
 if(!gl) return false;
 const prog=gl.createProgram();
 function shader(type,src){
  const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));
  gl.attachShader(prog,sh)
 }
 shader(gl.VERTEX_SHADER,vs);shader(gl.FRAGMENT_SHADER,fs);gl.linkProgram(prog);
 if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(prog));
 gl.useProgram(prog);
 const {pts,idx,map,pads}=model();
 if(pts.length>65535*13)throw Error('Index range');
 const buffer=(type,data)=>{const a=gl.createBuffer();gl.bindBuffer(type,a);gl.bufferData(type,data,gl.STATIC_DRAW)};
 buffer(gl.ARRAY_BUFFER,pts);buffer(gl.ELEMENT_ARRAY_BUFFER,idx);
 let offset=0;
 for(const [name,sz] of Object.entries({p:3,n:3,c:3,uv:2,mat:1,key:1})){
  const a=gl.getAttribLocation(prog,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,sz,gl.FLOAT,false,52,offset);offset+=sz*4
 }
 const loc=name=>gl.getUniformLocation(prog,name);
 function texture(unit,src,name){
  gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,unit?gl.LINEAR:gl.LINEAR_MIPMAP_LINEAR);
  if(!unit){gl.generateMipmap(gl.TEXTURE_2D);const ext=gl.getExtension('EXT_texture_filter_anisotropic');if(ext)gl.texParameterf(gl.TEXTURE_2D,ext.TEXTURE_MAX_ANISOTROPY_EXT,4)}
  gl.uniform1i(loc(name),unit)
 }

 const atlas=document.createElement('canvas');atlas.width=atlas.height=384;
 const ink=atlas.getContext('2d',{alpha:false});
 texture(0,map,'ink');texture(1,screen,'lcd');texture(2,atlas,'led');gl.enable(gl.DEPTH_TEST);
 const slider=loc('slider'),rotation=loc('rotation');
 let lastPads='',spos=0,spin=0;
 function refresh(lights,fx,angle,updateScreen){
  const k=lights.map(a=>a.color+a.label+(a.on?'!':'')).join('/');
  let change=k!==lastPads;
  if(change){
   lastPads=k;
   lights.forEach((v,i)=>{
    const x=(i%4)*96,y=(i>>2)*96;
    ink.fillStyle=v.color;ink.fillRect(x,y,96,96);
    if(v.label){
      const [r,g,b]=v.color.slice(1).match(/../g).map(a=>parseInt(a,16));
      ink.fillStyle=r*.3+g*.6+b*.1>126?'#151426':'#fffbee';
      ink.textAlign='center';ink.textBaseline='middle';
      ink.font='bold '+(v.label.length===1?52:v.label.length===2?34:27)+'px Arial';
      if(['TRIANGLE','CIRCLE','CROSS','SQUARE'].includes(v.action)){
       ink.save();ink.translate(x+48,y+48);ink.lineWidth=5;ink.strokeStyle=ink.fillStyle;ink.lineJoin='round';ink.lineCap='round';ink.beginPath();
       if(v.action==='CIRCLE')ink.arc(0,0,20,0,Math.PI*2);
       if(v.action==='SQUARE')ink.rect(-18,-18,36,36);
       if(v.action==='TRIANGLE'){ink.moveTo(0,-21);ink.lineTo(22,17);ink.lineTo(-22,17);ink.closePath()}
       if(v.action==='CROSS'){ink.moveTo(-16,-16);ink.lineTo(16,16);ink.moveTo(16,-16);ink.lineTo(-16,16)}
       ink.stroke();ink.restore()
      }else if(['UP','DOWN','LEFT','RIGHT'].includes(v.action)){
       ink.save();ink.translate(x+48,y+48);ink.rotate(['UP','RIGHT','DOWN','LEFT'].indexOf(v.action)*Math.PI/2);
       ink.beginPath();ink.moveTo(0,-24);ink.lineTo(22,0);ink.lineTo(8,0);ink.lineTo(8,23);ink.lineTo(-8,23);ink.lineTo(-8,0);ink.lineTo(-22,0);ink.fill();ink.restore()
      }else ink.fillText(v.label,x+48,y+51,80)
    }
    press[i]=v.on?1:0
   });
   gl.activeTexture(gl.TEXTURE2);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,atlas)
  }
  if(updateScreen){gl.activeTexture(gl.TEXTURE1);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,screen)}
  if(change||updateScreen||fx!==spos||spin!==angle){
   spos=fx;spin=angle;
   gl.uniform1f(slider,20-spos*40);gl.uniform1f(rotation,angle*rad);
   dirty=true;wake()
  }
 }
 const audio=loc('audio'),urot=loc('R'),uspan=loc('span'),upress=loc('press[0]');
 const press=new Float32Array(16);
 let matrix,span=856,dirty=true,px=0,py=0,manual=false,down=null,visible=true,last=0,raf=0,clock=0;
 const home=[25,-17,10];
 let [tx,ty,tz]=home,[ax,ay,az]=onView()?[41,-42,6]:home;
 function render(){
  const X=ax*rad,Y=ay*rad,Z=az*rad,xx=cos(X),xs=sin(X),yy=cos(Y),ys=sin(Y),zz=cos(Z),zs=sin(Z);
  matrix=[zz*yy,zs*yy,-ys,zz*ys*xs-zs*xx,zs*ys*xs+zz*xx,yy*xs,zz*ys*xx+zs*xs,zs*ys*xx-zz*xs,yy*xx];
  span=manual?916:842;
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniform1f(uspan,span);gl.uniformMatrix3fv(urot,false,matrix);
  gl.uniform1f(audio,Math.max(...press));gl.uniform1fv(upress,press);gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0);
  dirty=false
 }

 const keys=[['b1',233,46,22,15],['b2',282,46,22,15],['b3',331,46,22,15],
  ['data',485,395,34,36],['minus',461,453],['plus',517,453],['stop',461,553],['play',517,553],['erase',49,553],['repeat',105,553],
  ['select',461,316],['tap',517,316],['shift',49,316],['bank',105,316],['sample',49,233],['fx',49,269],
  ['k1',181,253,27,27],['k2',282,253,27,27],['k3',383,253,27,27],['slider',79,435,23,78],['zoom',280,128,70,53]];
 function coords(e,z){
  const r=canvas.getBoundingClientRect(),X=((e.clientX-r.left)/r.width-.5)*span,Y=((e.clientY-r.top)/r.height-.5)*span,m=matrix;
  const t=(m[8]*1780-z-22)/(m[8]*1780-m[6]*X-m[7]*Y);
  return [m[0]*X*t+m[1]*Y*t+m[2]*1780*(1-t)+280,m[3]*X*t+m[4]*Y*t+m[5]*1780*(1-t)+330]
 }
 function hit(e){
  if(matrix[8]<.25)return null;
  const [p,q]=coords(e,11);
  const i=pads.findIndex(([a,b])=>Math.abs(p-a)<34&&Math.abs(q-b)<35);
  if(i>=0)return i;
  for(let [k,u,v,w=25,h=16] of keys){
   const [x,y]=coords(e,k==='data'?23:k[0]==='k'?28:k==='zoom'?2:8);
   if(Math.abs(x-u)<=w&&Math.abs(y-v)<=h)return k
  }
  return null
 }
 function tick(t){
  raf=0;if(!visible||document.hidden)return;
  const motion=onView();
  if(!dirty&&!down&&motion&&t-last<32){wake();return}
  let dt=Math.min(.06,(t-last)/1000);last=t;
  if(motion)clock+=dt;
  const ease=(a,b)=>a+(b-a)*(!motion?1:1-Math.exp(-dt*(down?26:manual?9:5.7)));
  let x=tx,y=ty,z=tz;
  if(!manual&&motion){x+=1.35*sin(clock*.9)-py*4;y+=2.5*sin(clock*.67)+px*7;z+=.9*sin(clock*.84)}
  const moving=Math.abs(x-ax)+Math.abs(y-ay)+Math.abs(z-az)>.015;
  if(dirty||moving){
   ax=ease(ax,x);ay=ease(ay,y);az=ease(az,z);render();
  }
  if((motion&&!manual)||moving||dirty)wake()
 }
 function wake(){if(!raf)raf=requestAnimationFrame(tick)}
 function resize(){
  let side=Math.min(1750,Math.round(canvas.clientWidth*Math.max(1.55,devicePixelRatio)));
  if(side>0&&canvas.width!==side){canvas.width=canvas.height=side;gl.viewport(0,0,side,side);render()}
 }
 function reset(){[tx,ty,tz]=home;ax=((ax+540)%360+360)%360-180;ay=((ay+540)%360+360)%360-180;manual=false;px=py=0;dirty=true;wake()}
 function turn(x,y){manual=true;tx=Math.max(-76,Math.min(76,x));ty=y;tz=0;wake()}

 const fingers=new Set();
 const slide=e=>io.fx(Math.max(0,Math.min(3,Math.round((494-coords(e,13)[1])/40))));
 canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;canvas.focus?.({preventScroll:true});
  const i=hit(e);canvas.setPointerCapture(e.pointerId);
  if(typeof i==='number'){fingers.add(e.pointerId);io.pad(i,e);return}
  if(down)return;

  down={id:e.pointerId,x:e.clientX,y:e.clientY,a:ax,b:ay,i,drag:false,n:0};
  if(i==='data'){
   const [u,v]=coords(e,23);
   if(Math.hypot(u-485,v-395)>13){down.angle=Math.atan2(v-395,u-485);down.sum=0}
  }
  if(i==='slider')slide(e)
 });
 canvas.addEventListener('pointermove',e=>{
  if(fingers.has(e.pointerId)){io.pressure(e);return}
  const r=canvas.getBoundingClientRect();
  if(down&&down.id===e.pointerId){
   let x=e.clientX-down.x,y=e.clientY-down.y;
   if(down.i==='slider'){slide(e);return}
   if(Math.hypot(x,y)>6||down.drag){
    down.drag=true;
    if(['data','k1','k2','k3'].includes(down.i)){
     let n=Math.trunc((x-y)/14);
     if(down.angle!==undefined){
      const [u,v]=coords(e,23),a=Math.atan2(v-395,u-485),da=a-down.angle;
      down.sum+=Math.atan2(sin(da),cos(da));down.angle=a;
      n=Math.trunc(down.sum/(24*rad))
     }
     if(n!==down.n){io.dial(down.i,n-down.n);down.n=n}
    }else{turn(down.a-y*160/r.height,down.b+x*285/r.width);canvas.style.cursor='grabbing'}
   }
  }else if(!down){
   const i=hit(e);canvas.style.cursor=i===null?'grab':i==='slider'?'ns-resize':'pointer';
   if(e.pointerType==='mouse'){px=(e.clientX-r.left)/r.width-.5;py=(e.clientY-r.top)/r.height-.5}
  }
 });
 function up(e){
  if(fingers.delete(e.pointerId)){io.release(e);return}
  if(!down||down.id!==e.pointerId)return;
  const d=down;down=null;canvas.style.cursor='grab';
  if(e.type==='pointerup'&&!d.drag&&d.i&&d.i!=='slider')io.key(d.i,e.shiftKey)
 }
 for(let ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,up);
 canvas.addEventListener('wheel',e=>{
  const k=hit(e);if(!['data','k1','k2','k3','zoom','slider'].includes(k))return;
  e.preventDefault();io.wheel(k==='zoom'?'data':k,e)
 },{passive:false});
 canvas.addEventListener('pointerleave',()=>{px=py=0});
 canvas.addEventListener('keydown',e=>{
  if(e.key==='Home')reset();
  else if(e.altKey&&e.key.startsWith('Arrow'))turn(tx+(e.key==='ArrowDown'?-12:e.key==='ArrowUp'?12:0),ty+(e.key==='ArrowRight'?18:e.key==='ArrowLeft'?-18:0));
  else return;
  e.preventDefault()
 });
 new ResizeObserver(resize).observe(canvas);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)wake()}).observe(canvas);
 document.addEventListener('visibilitychange',wake);canvas.addEventListener('webglcontextlost',()=>{visible=false;canvas.parentNode.classList.remove('loaded');canvas.hidden=true;io.fallback()});
 resize();render();wake();canvas.parentNode.classList.add('loaded');
 return {reset,wake,refresh}
}
window.emuDevice=device;
})();
