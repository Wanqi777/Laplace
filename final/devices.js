// One local, physical gesture per decision. All are also native buttons.
const Devices=(()=>{
 const line=(d,stroke='currentColor',width=1)=>'<path fill="none" stroke="'+stroke+'" stroke-width="'+width+'" d="'+d+'"/>';
 const circle=(x,y,r,fill='none',stroke='currentColor',w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
 const seq=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('');
 const cream='#ffecd1', ruby='#ff4c36', soot='#110607';
 const ticks=seq(96,j=>'<path transform="rotate('+j*3.75+' 160 124)" d="M160 10v'+(j%8===0?13:4)+'" stroke="'+cream+'" opacity="'+(j%8===0?.9:.5)+'"/>');
 const dial='<g opacity=".78">'+circle(160,124,121,'none',ruby,.8)+circle(160,124,94,'#12050499',ruby,.9)+ticks+'</g>';
 function bell(){
   const edge='M94 95Q115 85 116 46Q117 20 150 14L150 4H170V14Q203 20 204 46Q205 85 226 95L226 105Q160 92 94 105Z';
   return '<g class="bronze" transform="translate(0 24)">'+circle(160,105,12,soot,cream)+
    '<path d="'+edge+'" fill="url(#brass)" stroke="'+cream+'" stroke-width="1.5"/>'+
    line('M96 96Q160 83 224 96 M104 87Q160 76 216 87 M124 30Q160 20 196 30',soot,2)+
    line('M112 82Q160 73 208 82 M128 28Q160 20 192 28',cream)+
    '</g><path d="M160 134V190" stroke-width="3" stroke="'+cream+'" class="rope"/>'+
    '<g class="handle">'+circle(160,189,26,soot,ruby,4)+circle(160,189,22,'none',cream,1)+
    line('M160 177v23m-8-8 8 8 8-8',cream,2)+'</g>';
 }
 function latch(){
  const mesh=seq(13,i=>line('M'+(58+i*17)+' 58v135',cream+'7d',1.7));
  return mesh+line('M34 77h252M34 177h252',cream,3)+
    '<rect x="26" y="100" width="268" height="48" rx="24" fill="'+soot+'" stroke="'+cream+'"/>'+
    line('M59 124H262',ruby,2)+seq(4,i=>line('M'+(120+i*24)+' 117l7 7-7 7',cream,2))+
    '<g class="handle">'+line('M-3 124H64',ruby,14)+circle(58,124,28,ruby,cream,2)+circle(58,124,19,soot,ruby)+line('M50 124h16M60 117l7 7-7 7',cream,2)+'</g>';
 }
 function plug(){
   return seq(2,n=>'<g transform="translate('+(n?98:-98)+' 0)">'+circle(160,89,38,soot,n?cream:ruby,2)+circle(160,89,30,soot,cream,.8)+
   (n?line('M151 102V77l-7 7m25-7v25l7-7',cream,2):circle(160,89,9,ruby,cream)+line('M144 89Q160 69 176 89Q160 109 144 89Z',cream))+'</g>')+
   '<g class="handle">'+line('M160 245V181',soot,13)+line('M160 245V181',ruby,5)+
    '<rect x="142" y="149" width="36" height="49" rx="6" fill="'+ruby+'" stroke="'+cream+'"/>'+
    line('M152 149v-16M168 149v-16',cream,5)+line('M147 165h27m-27 6h27m-27 6h27',soot,2)+'</g>';
 }
 function thermal(){
   return seq(12,j=>{
    const x=91+(j%4)*46,y=68+Math.floor(j/4)*55;
    return '<g transform="translate('+x+' '+y+')"><rect x="-14" y="-20" width="28" height="40" stroke="'+cream+'aa" fill="'+soot+'"/>'+
    circle(0,-6,4,ruby,ruby)+line('M0 2v9',ruby,7)+'</g>'})+
    '<g class="scan">'+line('M44 64H276',ruby,10)+line('M44 64H276',cream,1)+'</g>';
 }
 function microphone(){
   return seq(59,i=>{
     const h=5+Math.cos(i*.41)**2*(6+40*Math.sin(i*.075)**2);
     return '<path d="M'+(15+i*5)+' '+(124-h)+'v'+2*h+'" stroke="'+(i>29?cream:ruby)+'" stroke-width="2" class="soundline" style="animation-delay:-'+(i%13)*.09+'s"/>';
   })+circle(160,124,49,soot,ruby,2)+circle(160,124,41,soot,cream)+
    '<rect x="151" y="100" width="18" height="33" rx="9" fill="'+cream+'"/>'+line('M145 119a15 15 0 0 0 30 0M160 134v10m-8 0h16',cream,3);
 }
 function face(i){
   return '<svg viewBox="0 0 320 258" aria-hidden="true"><defs><linearGradient id="brass"><stop stop-color="#fbd49b"/><stop offset=".12" stop-color="#8c331d"/><stop offset=".28" stop-color="#d17c48"/><stop offset=".55" stop-color="#48201d"/><stop offset=".93" stop-color="#241013"/><stop offset="1" stop-color="#ff664c"/></linearGradient></defs>'+dial+[bell,latch,plug,thermal,microphone][i]()+'</svg>';
 }
 function html(i,c,p){
  const hint=[
   t('Pull down to ring','向下拉响警钟'),t('Slide right to lock','向右滑动上锁'),
   t('Connect the reserve power','拖动插头接通电源'),t('Tap to mark clear','点击标记为已疏散'),t('Tap to let my copy speak','点击让副本发言')
  ][i];
  const prompt=p.automatic?c.advice:hint;
  const art=i===4?'<div class="replica">'+eye()+'</div>'+face(i):face(i);
  const faceButton=btn('follow',art,'instrument d'+i,'aria-label="'+c.advice+'" '+(p.automatic?'disabled':''));
  return '<div class="apparatus">'+faceButton+'<div class="gesture">'+prompt+'</div></div>';
 }
 function mount(){
  const button=document.querySelector('.instrument:not(:disabled)');
  const i=run.records.length;
  if(!button||i>2)return;
  const svg=button.querySelector('svg'),handle=button.querySelector('.handle');
  let start=null,suppress=false,action=null;
  const docked=i===2&&run.choice!==null;
  function resetHandle(){
    if(docked)handle.setAttribute('transform','translate('+(run.choice?-98:98)+' -66)');
    else handle.removeAttribute('transform');
  }
  resetHandle();
  function stop(){
   resetHandle();start=null;
   if(i===0)button.querySelector('.rope').setAttribute('d','M160 134V190');
   button.classList.remove('dragging');
  }
  button.addEventListener('pointerdown',e=>{
    if(e.button!==0||start)return;
    start=e;button.setPointerCapture(e.pointerId);suppress=false;action=null;
  });
  button.addEventListener('pointermove',e=>{
    if(!start||e.pointerId!==start.pointerId)return;
    const scale=320/svg.getBoundingClientRect().width;
    const dx=(e.clientX-start.clientX)*scale,dy=(e.clientY-start.clientY)*scale;
    if(!suppress&&Math.hypot(dx,dy)<6)return;
    suppress=true;button.classList.add('dragging');
    const bound=(n,a,b)=>Math.max(a,Math.min(b,n));
    const plugged=docked&&((start.clientX-svg.getBoundingClientRect().left)*scale<160)===run.choice;
    const x=i===0?0:i===1?bound(dx,0,204):bound(dx+(plugged?(run.choice?-98:98):0),-98,98);
    const y=i===0?bound(dy,0,50):i===1?0:bound(dy-(plugged?66:0),-78,0);
    if(i===0)button.querySelector('.rope').setAttribute('d','M160 134V'+(190+y));
    handle.setAttribute('transform','translate('+x+' '+y+')');
    action=i===2?(Math.abs(x)>57?(x<0?'follow':'resist'):null):((i===0?y>24:x>110)?'follow':null);
  });
  button.addEventListener('pointercancel',()=>{stop();suppress=false});
  button.addEventListener('pointerup',e=>{
   if(!start||e.pointerId!==start.pointerId)return;
   stop();
   if(suppress&&action){
     // Defer the action until the browser dispatches the terminating click.
     setTimeout(()=>{if(button.isConnected)choose(action==='follow')},0);
   }
  });
  button.addEventListener('click',e=>{
   if(suppress&&e.detail){e.stopPropagation();suppress=false;return}
   if(i===2&&e.detail&&e.clientX>button.getBoundingClientRect().left+button.offsetWidth/2){
     e.stopPropagation();choose(false);
   }
  });
 }
 return {html,mount};
})();
