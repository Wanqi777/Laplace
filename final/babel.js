// An original side view of Babel. The three printed layers move at different
// speeds as the player walks. No per-frame geometry or large image downloads.
function paintBabel(scene, chapter) {
  const base=scene.querySelector('.distance');
  const W=900*scene.clientWidth/scene.clientHeight, H=900;
  let seed=90123+chapter*5342;
  function roll(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const rand=(lo,hi)=>lo+(hi-lo)*roll();
  const ratio=Math.min(2,Math.max(1,devicePixelRatio*scene.clientHeight/H),3600/(W*1.32));
  let ctx;
  const layer=(canvas,k)=>{
    canvas.width=Math.ceil(k*W*ratio);
    canvas.height=H*ratio;
    canvas.style.width=(k*100)+'%';
    ctx=canvas.getContext('2d');ctx.scale(ratio,ratio);ctx.lineCap='round';
  };
  const rect=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x,y,w,h)};
  function dot(x,y,r,col){
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=col;ctx.fill();
  }
  function path(pts,color,w=0){
    ctx.beginPath();
    for(let n=0;n<pts.length;n+=2)ctx.lineTo(pts[n],pts[n+1]);
    if(w){ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke()}
    else {ctx.closePath();ctx.fillStyle=color;ctx.fill()}
  }
  function wire(x,y,u,v,bend,color,w){
    ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo((x+u)*.50,Math.max(y,v)+bend,u,v);
    ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke();
  }
  const ring=(x,y,r,col,w=1)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke()};
  function glow(x,y,r,col){
    let a=ctx.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,col);a.addColorStop(1,col.slice(0,7)+'00');
    rect(x-r,y-r,r*2,r*2,a);
  }
  const palettes=[
    ['#17080d','#91201c','#ff5740','#ffab74','#ffdeb0'],
    ['#0a0d15','#493143','#9a4750','#fa7050','#ffd2ab'],
    ['#090611','#45101d','#e33523','#ee6b3a','#ffc686'],
    ['#0d0c16','#5a4856','#b57b76','#ffc297','#ffe2ba'],
    ['#100508','#50070c','#c40d0e','#ff4928','#ffbe88']
  ];
  const [black,dark,mid,bright,sun]=palettes[chapter];
  const ink='#100b10',deep='#070608';
  function highrise(x,y,b,col,detail=false){
    let h=765-y;
    rect(x,y,b,h,col);
    let eave=rand(3,13);
    rect(x-1,y+eave,b+2,2,col);
    for(let i=0;i<b/5;i++){
      let a=rand(0,b*.86),m=rand(3,23);
      rect(x+a,y-m,b*.14,m+4,col);
    }
    if(roll()<.5){
      let h=rand(22,98),m=x+rand(.2,.8)*b;
      rect(m-1,y-h,1.6,h,col);rect(m-6,y-h*.73,12,1.2,col);
      if(detail){dot(m,y-h,1.45,'#ff755a');glow(m,y-h,8,'#ff390e80')}
    }
    for(let u=4;u<b-3;u+=6){
      rect(x+u,y+4,rand(.5,1.5),h,(roll()<.45?'#fee5a512':'#00000017'));
      for(let v=y+9;v<692;v+=10)if(roll()<.128)rect(x+u,v,1.7,4,bright+(detail?'bd':'54'));
    }
  }
  function spire(cx,base,height,r,color){
    ctx.save();ctx.translate(cx,base);ctx.scale(r/75,height/500);
    // Graduated, ribbed tower with suspended external hoops.
    for(let n=0;n<7;n++){
      let y=-n*53,a=76-n*9;
      path([-a,y,a,y,a-10,y-73,10-a,y-73],color);
      rect(-a-5,y-31,2*a+10,8,color);
      for(let j=-a+6;j<a-4;j+=5){
        rect(j,y-51,1.2,49,roll()>.5?'#e09b6930':'#00000065');
        if(roll()>.57)rect(j,y-45,1.2,rand(4,13),bright+'ab');
      }
      for (let sign of [-1,1]){
        let x=sign*(a+2);rect(x-1,y-64,2,64,color);
        path([x,y-78,x-3,y-29,x+3,y-29],color);
        path([x,y-14,x*1.2,y+8],color,2);
      }
    }
    path([-19,-358,0,-494,19,-358],color);
    rect(-1,-530,2,128,color);
    for(let s of [-1,1]){
      rect(s*11,-434,1,77,color);
      wire(s*18,-350,s*86,-50,9,color,1.6);
      wire(s*9,-389,s*95,-140,-15,color,.92);
    }
    rect(-13,-458,26,2,color);
    dot(0,-530,2.7,'#fff1bd');glow(0,-530,22,'#ff4d21c2');
    ctx.restore();
  }
  layer(base,1.07);
  const sky=ctx.createLinearGradient(0,0,0,726);
  [[0,black],[.23,dark],[.56,mid],[.79,bright],[1,mid]].forEach(a=>sky.addColorStop(...a));
  rect(0,0,W*1.07,H,sky);
  const x=[.435,.57,.48,.37,.49][chapter]*W,y=[346,322,385,345,360][chapter];
  const radius=Math.min(W*.24,174);
  glow(x,y,radius*1.74,bright+'ba');
  for(let i=0;i<W*.73;i++)dot(rand(0,W*1.07),rand(0,480),rand(.18,1),sun+'77');
  dot(x,y,radius,sun);
  if(chapter===2||chapter===4){
    dot(x+radius*(chapter===2?.34:.015),y-radius*.04,radius*.96,dark);
    dot(x+radius*(chapter===2?.34:.015),y-radius*.04,radius*.92,black);
  }
  for(let r of [1.07,1.10,1.36])ring(x,y,radius*r,sun+'6e',.68);
  ctx.setLineDash([1,6]);ring(x,y,radius*1.24,sun+'c3',1.8);ctx.setLineDash([]);
  for(let i=0;i<100;i++){
    const u=rand(-60,W*1.07),v=rand(75,530);
    const w=rand(60,400);
    for(let j=0;j<12;j++){
      const a=rand(-w*.4,w*.4);
      rect(u+a,v+rand(-9,9),rand(2,w*.6),rand(.4,2.8),roll()<.65?dark+'11':bright+'0d');
    }
  }
  for(let k=0;k<3;k++){
    let y0=390+k*66;
    const col=[dark+'70',dark+'ad','#38151bde'][k];
    ctx.save();ctx.globalAlpha=.65;
    for(let u=-5;u<W*1.1;){
      const s=rand(11,59);
      highrise(u,rand(y0-70,y0+122),s,col);
      u+=s;
    }
    ctx.restore();
  }
  const horizon=ctx.createLinearGradient(0,296,0,678);
  horizon.addColorStop(0,mid+'00');horizon.addColorStop(.9,bright+'80');rect(0,296,W*1.07,430,horizon);
  const location=[.435,.25,.77,.56,.49][chapter]*W;
  const span=Math.min(W/1300,1.2);
  for(let i of [-1,1]){
    spire(location+i*162*span,590,rand(210,330),32*span,'#4c1e23');
    wire(location,261,location+i*W*.63,186,115,ink,.9);
    wire(location,270,location+i*W*.51,346,121,ink,.8);
  }
  spire(location,634,chapter===4?569:498,Math.min(86,W*.072),'#250e15');
  for(let i=0;i<13;i++){
    let u=rand(.08,.94)*W,v=rand(.19,.52)*H,s=rand(2,8);
    path([u-s,v-s*.5,u,v,u+s,v-s*.35,u,v+s*.4],ink);
  }
  layer(scene.querySelector('.district'),1.20);
  // Piers, wires and buttresses — closer than the spire.
  for(let u=-20;u<W*1.2;){
    const b=rand(25,93);
    highrise(u,rand(442,621),b,'#23141a',true);u+=b;
  }
  for(let i=0;i<7;i++)wire(-12,rand(140,230),W*1.2,rand(70,195),rand(113,225),ink,rand(.6,2.1));
  for(let n=0;n<2;n++){
    let xx=n?W*1.02:W*.041;
    const yy=n?315:282;
    highrise(xx-W*.055,yy,W*.12,ink,true);
    for(let i=0;i<3;i++){
      let u=xx+rand(-.048,.048)*W,v=yy-rand(37,136);
      rect(u-5,v,10,yy-v,ink);rect(u-7,v,14,5,ink);
      for(let j=0;j<4;j++)wire(u,v-j*12,u+(n?-1:1)*W*.5,423,rand(56,106),ink,rand(.5,2));
    }
  }
  for(let u=-85;u<W*1.2;u+=132){
    rect(u,535,22,189,ink);
    rect(u+18,535,117,9,ink);
    path([u,614,u+78,537,u+144,614],ink,5);
    for(let j=0;j<10;j++)rect(u+j*14,519,1,17,ink);
  }
  rect(0,519,W*1.2,2,ink);
  const mist=ctx.createLinearGradient(0,536,0,690);
  mist.addColorStop(0,bright+'00');mist.addColorStop(1,mid+'b1');rect(0,536,W*1.2,158,mist);
  // The maintenance bridge sits on the same baseline as Joshua's feet.
  layer(scene.querySelector('.bridge'),1.32);
  rect(0,675,W*1.32,225,deep);
  for(let u=0;u<W*1.32+45;u+=88){
    rect(u,609,5,66,ink);rect(u-1,607,7,6,ink);
    rect(u,609,2,64,'#080606');
    rect(u,678,80,2,'#5e2524');
    rect(u+5,685,2,17,'#481c1f');
    dot(u+12,692,2,'#592121');
    path([u+22,689,u+40,711,u+70,689],'#30171b',3);
    for(let i=0;i<18;i++)rect(u+rand(0,88),rand(675,686),rand(2,14),1,'#ff84652b');
  }
  rect(0,608,W*1.32,4,deep);
  rect(0,607,W*1.32,1.4,bright+'ac');
  rect(0,639,W*1.32,2,ink);
  rect(0,674,W*1.32,1.4,sun+'b5');
  for (let s of [0,1]){
    const x=(s?1.195:.042)*W;
    rect(x-6,362,12,318,deep);
    rect(x-12,567,24,108,deep);rect(x-20,659,40,17,deep);
    rect(x-29,374,58,6,deep);
    path([x,421,x+(s?-51:51),386,x+(s?-71:71),386],deep,6);
    let a=x+(s?-66:66);
    path([a,385,a-17,409,a+17,409],deep);dot(a,411,4,sun);
    glow(a,418,47,'#ffa26f94');path([a-9,410,a+9,410,a+72,652,a-72,652],'#fff4ad0c');
    for(let i=0;i<3;i++)wire(x,372+i*11,s?W*1.37:-70,236,68,deep,2.5);
  }
  for(let i=0;i<4;i++)wire(W*.04,362+i*8,W*1.196,352+i*7,rand(95,140),deep,rand(1,3));
  // Coarse print texture. Tile once instead of animating a noise filter.
  const paper=document.createElement('canvas');paper.width=paper.height=170;
  const pencil=paper.getContext('2d'),pixels=pencil.createImageData(170,170);
  for(let i=0;i<pixels.data.length;i+=4){
    pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=roll()<.46?0:255;
    pixels.data[i+3]=roll()*37;
  }
  pencil.putImageData(pixels,0,0);
  base.getContext('2d').fillStyle=base.getContext('2d').createPattern(paper,'repeat');
  base.getContext('2d').fillRect(0,0,W*1.07,720);
}
