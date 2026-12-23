// The Loom is drawn locally. Only the pupil follows the pointer.
(() => {
 const TAU = Math.PI*2, web = document.querySelector('#web');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 function random(seed){
   return () => (seed = (Math.imul(1664525,seed)+1013904223)>>>0) / 4294967296;
 }
 function line(c,x,y,a,b,color,w=1){
   c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke();
 }
 function dot(c,x,y,r,color) {
   c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
 }
 function ring(c,x,y,r,s,angle,color,l=1) {
   c.strokeStyle=color;c.lineWidth=l;c.beginPath();c.ellipse(x,y,r,s,angle,0,TAU);c.stroke();
 }
 function star(c,x,y,r,color){
   c.fillStyle=color;c.beginPath();
   for(let i=0;i<8;i++){
     const a=i*TAU/8,d=i%2?.19*r:r;c.lineTo(x+d*Math.cos(a),y+d*Math.sin(a));
   }
   c.fill();
 }
 const red='#ff382c', paper='#ffb4a1';
 let field=[],focus=null,dx=0,dy=0,mx=0,my=0,frame=0,previous=0;
 function webLayout(){
   let w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio,1.75);
   web.width=w*d;web.height=h*d;web.style.width=w+'px';web.style.height=h+'px';
   let c=web.getContext('2d'),rand=random(3128);c.scale(d,d);
   field=[];
   for(let i=0;i<w*h/480;i++){
     let x=rand()*w,y=rand()*h;
     dot(c,x,y,.25+rand()*.62,rand()<.75?'#facfc044':'#fc43238e');
   }
   // Stretched constellations on either side of the oracle
   for(let side of [-1,1]){
     let points=[];
     for(let i=0;i<36;i++){
       let x=w/2+side*(.19+rand()*.38)*w, y=(.06+rand()*.82)*h;
       points.push([x,y]);
     }
     for(const [x,y] of points){
       const sorted=points.map(([a,b])=>[a,b,Math.hypot(a-x,b-y)]).sort((a,b)=>a[2]-b[2]);
       for(let [a,b,dist] of sorted.slice(1,4))if(dist<w*.19)
          line(c,x,y,a,b,'#ef352c4a',.62);
       const size=rand();dot(c,x,y,1+size*1.4,red);
       if(size>.87){ring(c,x,y,5,5,0,'#ff291854');star(c,x,y,6,paper)}
       field.push([x,y]);
     }
   }
 }
 // Copperplate hatching, broken strands, orbital scales and a moving iris.
 function engraving(canvas) {
   const ctx=canvas.getContext('2d'),rand=random(310716);
   canvas.width=1920;canvas.height=880;
   ctx.scale(1.6,1.6);ctx.translate(600,275);
   let c=ctx;
   let g=c.createRadialGradient(0,0,4,0,0,355);
   g.addColorStop(0,'#a00e0940');g.addColorStop(.72,'#b2000014');g.addColorStop(1,'#af060600');
   c.fillStyle=g;c.fillRect(-500,-275,1000,550);
   for(let i=0;i<1800;i++){
     let a=rand()*TAU,r=161+rand()*235;
     dot(c,Math.cos(a)*r*1.24,Math.sin(a)*r*.78,rand()*1.1,'#ff3b2780');
   }
   for(let i=0;i<960;i++){
     let a=TAU*i/960,r=170+rand()*45,d=r+rand()**4*79;
     let x=Math.cos(a),y=Math.sin(a);
     line(c,x*r*1.67,y*r*.88,x*d*1.67,y*d*.88,'#fc382656',.4+rand()*.8);
   }
   for(let [r,h,a] of [[438,130,.03],[438,130,-.03],[364,172,.32],[364,172,-.32],[225,225,0],[238,238,0],[177,177,0]])ring(c,0,0,r,h,a,'#ff453695',.86);
   c.setLineDash([1,6]);ring(c,0,0,246,246,0,red,2);ring(c,0,0,420,116,0,red,1.6);c.setLineDash([]);
   for(let i=0;i<180;i++){
     const a=TAU*i/180,x=Math.cos(a),y=Math.sin(a),d=i%5?233:227;
     line(c,x*d,y*d,x*238,y*238,red,.96);
   }
   line(c,-555,0,555,0,'#e53427a6');line(c,0,-275,0,275,'#e53427b0');
   for(const side of [-1,1]){
     for(let x of [422,452,468,490,534])dot(c,x*side,0,x===490?4:2,red);
     star(c,side*375,0,14,paper);star(c,0,side*225,12,paper);
     ring(c,side*313,side*129,8,8,0,red);dot(c,side*313,side*129,4,red);
   }
   // Every thread meets at the two corners of an almond-shaped opening.
   function lid(x){return Math.pow(Math.max(0,Math.cos(x*Math.PI/620)),1.35)}
   for(let side of [-1,1]){
     for(let i=0;i<49;i++){
       c.beginPath();
       for(let x=-310;x<=310;x+=2){
         const t=i/49;
         let y=side*(128+t*75)*lid(x)+Math.sin(x*.023+side*2)*t*12*lid(x);
         c.lineTo(x*(1+t*.19),y+rand()*.66);
       }
       c.lineWidth=i<3?1.9:.5+rand()*.94;
       c.globalAlpha=(1-i/53)**1.55;c.strokeStyle=red;c.stroke();
     }
   }
   c.globalAlpha=1;
   c.beginPath();for(let x=-310;x<=310;x++)c.lineTo(x,-128*lid(x));
   for(let x=310;x>=-310;x--)c.lineTo(x,128*lid(x));c.closePath();
   c.fillStyle='#090202';c.fill();c.save();c.clip();
   for(let i=0;i<170;i++){
     let y=rand()*250-125;
     c.beginPath();
     for(let x=-310;x<=310;x+=3)c.lineTo(x,y*lid(x)+Math.sin(x*.04+y*.1)*4+rand()*1.4);
     c.lineWidth=rand()*.9+.3;c.strokeStyle=i%4?'#ff382b80':'#ff442fe3';c.stroke();
   }
   for(let i=0;i<10000;i++)dot(c,(rand()-.5)*620,(rand()-.5)*262,rand()*1.1,'#ff624b80');
   c.restore();
 }
 function iris(canvas){
   const rand=random(2090);canvas.width=canvas.height=600;
   const c=canvas.getContext('2d');c.translate(300,300);c.scale(2.4,2.4);
   dot(c,0,0,124,'#070202');
   for(let i=0;i<2400;i++){
     const a=TAU*rand(),r=rand()*32+39,end=rand()*41+79;
     c.beginPath();
     for(let j=r;j<=end;j+=3){
       let t=a+Math.sin(j*.1+a*7)*.017+(rand()-.5)*.022;
       c.lineTo(j*Math.cos(t),j*Math.sin(t));
     }
     c.strokeStyle=i%13?'#fd291c':'#ffac7f';c.lineWidth=rand()*1.35;c.globalAlpha=rand()*.75;c.stroke();
   }
   c.globalAlpha=1;
   for(let r of [41,46,112,119,123])ring(c,0,0,r,r,0,red,r===119?2:1);
   for(let i=0;i<150;i++){let a=TAU*i/150;line(c,Math.cos(a)*44,Math.sin(a)*44,Math.cos(a)*53,Math.sin(a)*53,'#ff9672',.6)}
   dot(c,0,0,40,'#030303');dot(c,0,0,6,red);star(c,0,0,18,paper);
   dot(c,-29,-32,6,'#ffe4ce');dot(c,-19,-38,2.3,paper);
 }
 function animate(t){
   if(!focus||!focus.isConnected||document.hidden||reduced.matches)return;
   frame=requestAnimationFrame(animate);
   if(t-previous<32)return;
   previous=t;dx+=(mx-dx)*.105;dy+=(my-dy)*.105;
   focus.style.transform='translate(calc(-50% + '+(dx*21+Math.sin(t*.0007)*2.6)+'%), calc(-50% + '+(dy*3)+'%))';
 }
 function mount(){
   cancelAnimationFrame(frame);
   const plate=document.querySelector('#plate');focus=document.querySelector('#iris');
   if(plate){engraving(plate);iris(focus);animate(0)}
   const v=document.querySelector('#horses');
   if(!reduced.matches&&document.body.dataset.view==='home'&&!document.hidden)v.play().catch(()=>{});else v.pause();
   document.querySelectorAll('.film').forEach(el=>{if(reduced.matches||document.hidden)el.pause();else el.play().catch(()=>{})});
 }
 addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1});
 addEventListener('resize',webLayout);
 document.addEventListener('visibilitychange',mount);reduced.addEventListener('change',mount);
 webLayout();window.mountLoom=mount;
})();
