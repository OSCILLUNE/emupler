/* Sunset Valley. Original procedurally drawn pixel landscape. */
(()=>{
 const sky=document.querySelector('#sky'),scene=sky.parentNode;
 const ctx=sky.getContext('2d');
 function draw(){
  let seed=3819;
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  const W=scene.clientWidth,H=scene.clientHeight,phone=W<=830;
  let unit=Math.max(1.45,Math.min(3,W/680));
  let w=sky.width=Math.ceil(W/unit),h=sky.height=Math.ceil(H/unit);
  const c=ctx,box=(x,y,a,b,col)=>{c.fillStyle=col;c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(a),Math.ceil(b))};
  const horizon=Math.round(h*.805),sx=Math.round(w*(phone?.65:.802)),sy=h*(phone?.705:.543);
  const radius=Math.min(w*(phone?.355:.168),h*(phone?.195:.34));
  const grad=c.createLinearGradient(0,0,0,horizon);
  for(const [t,col] of [[0,'#090815'],[.22,'#100d25'],[.47,'#261443'],[.68,'#482069'],[.84,'#913673'],[1,'#fb7359']])grad.addColorStop(t,col);
  box(0,0,w,h,grad);
  function halo(x,y,r,colors){
   const f=c.createRadialGradient(x,y,0,x,y,r);for(const [v,col] of colors)f.addColorStop(v,col);box(0,0,w,h,f)
  }
  halo(sx,sy,radius*1.85,[[.25,'#fe7b28cb'],[.54,'#fc5c469a'],[.75,'#bf327435'],[1,'#d6377600']]);
  for(let i=0;i<w*h/555;i++){
   let x=Math.floor(rand()*w),y=Math.floor(rand()*horizon);
   let col=['#ffb49a','#b5a0ff','#f4e3ff','#98baff'][Math.floor(rand()*4)];
   c.globalAlpha=.16+rand()*.84;
   if(rand()>.95){box(x-1,y,3,1,col);box(x,y-1,1,3,col);box(x,y,1,1,'#fff')}
   else box(x,y,1,1,col)
  }
  c.globalAlpha=1;
  let d=radius*2;
  const sun=c.createLinearGradient(0,sy-radius,0,sy+radius);
  sun.addColorStop(0,'#ffde82');sun.addColorStop(.28,'#ffac54');sun.addColorStop(.56,'#ff694b');sun.addColorStop(1,'#ff2486');
  for(let y=0;y<d;y++){
   let offset=y/d;
   if(offset>.32&&((offset-.32)*12)%1<.08+.87*(offset-.32))continue;
   const a=Math.round(Math.sqrt(Math.max(0,radius**2-(radius-y)**2)));
   box(sx-a,sy-radius+y,2*a,1,sun)
  }
  // Wisps and horizontal cloud banks
  for(let i=0;i<36;i++){
   let x=rand()*w,y=horizon-radius*(.4+rand()*1.42),size=radius*(.07+rand()*.42);
   c.globalAlpha=.15+rand()*.34;
   const col=(x>sx-radius&&x<sx+radius)?'#ff955f':'#e85a87';
   for(let j=0;j<6;j++)box(x+(rand()-.5)*size,y+rand()**3*size*.11,size*(.2+rand()),1+rand()*1.1,col);
  }
  c.globalAlpha=1;
  // Ridgelines split recursively into smaller rock faces.
  function ridge(points,rough,base,shade,rim,tree){
   const height=new Float32Array(w+1);
   function split(xa,ya,xb,yb){
    if(xb-xa<2){height[xa]=ya;height[xb]=yb;return}
    const m=Math.floor(.5*(xa+xb)),v=(ya+yb)/2+(rand()-.51)*Math.pow(xb-xa,.82)*rough;
    split(xa,ya,m,v);split(m,v,xb,yb)
   }
   for(let i=1;i<points.length;i++){
    const [xa,ya]=points[i-1],[xb,yb]=points[i];
    split(Math.round(w*xa),horizon-ya*radius,Math.round(w*xb),horizon-yb*radius)
   }
   for(let x=0;x<w;x++){
    let y=Math.floor(height[x]);
    box(x,y,1,horizon-y+1,base);
    let dx=x<sx?1:-1;let slope=(height[x+dx*3]-y);
    if(slope>0){
     let len=rand()*4+slope*2;
     box(x,y,1,len,shade);
     if(rand()>.12)box(x,y,1,Math.min(4,1+slope*rand()),rim);
     for(let j=2;j<len;j+=2)if(rand()>.5)box(x-dx*j,y+j*1.6,2,2,shade);
    }
    if(tree&&rand()<.22){
     const n=2+Math.floor(rand()**2*tree*(.3+Math.abs(x/w-.65)));
     for(let j=0;j<n;j++){let v=Math.floor(j*(.07+rand()*.16));box(x-v,y-n+j,2*v+1,2,base)}
    }
   }
  }
  ridge([[0,.64],[.08,.44],[.2,.52],[.29,.34],[.39,.45],[.49,.22],[.55,.56],[.63,.37],[.69,.55],[.76,.18],[.81,.32],[.87,.22],[.93,.55],[1,.68]],.88,'#662769','#ad346f','#ee6870',0);
  ridge([[0,.46],[.13,.53],[.22,.23],[.33,.4],[.44,.15],[.49,.41],[.58,.22],[.66,.35],[.74,.19],[.84,.045],[.95,.36],[1,.41]],.97,'#30164f','#612467','#aa3978',0);
  ridge([[0,.32],[.07,.23],[.21,.36],[.32,.19],[.43,.31],[.55,.09],[.65,.21],[.83,.012],[.94,.18],[1,.36]],.5,'#160d31','#36134d','#58205a',14);
  box(0,horizon,w,h-horizon,'#110c26');
  box(0,horizon,w,1,'#c04485');
  halo(sx,horizon,radius*.98,[[0,'#ff565963'],[.43,'#a4358c27'],[1,'#61237e00']]);
  const lower=h-horizon;
  c.lineWidth=.48;
  for(let j=-31;j<=31;j++){
   c.strokeStyle='#ad54f998';c.beginPath();c.moveTo(.68*w+j*w*.024,horizon);c.lineTo(.68*w+j*w*.105,h);c.stroke()
  }
  for(let j=0;j<12;j++){const v=(1/(1.1-j*.091)-.85)/10;box(0,horizon+v*lower, w,.5,'#b151f670')}
  const fade=c.createLinearGradient(0,horizon,0,h);fade.addColorStop(0,'#0b091629');fade.addColorStop(.99,'#0a0916ee');box(0,horizon,w,lower,fade);
  const shade=c.createLinearGradient(0,0,phone?0:w*.71,phone?h*.67:0);shade.addColorStop(0,'#090814d9');shade.addColorStop(.47,'#090814bb');shade.addColorStop(.76,'#0b091453');shade.addColorStop(1,'#0b091400');
  box(0,0,w,h,shade);
 }
 new ResizeObserver(draw).observe(scene);draw()
})();
