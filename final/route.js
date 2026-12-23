const Route=(()=>{
 const cues=[
  [['Bell tower','警钟台'],['Joshua, it’s Alva. Babel is coming apart.','约书亚，我是阿尔瓦。巴别塔要塌了。'],['Everyone’s still asleep. Can you reach the bell?','大家还在睡。你能赶到钟楼吗？']],
  [['East stairs','东侧楼梯'],['I’m at the east stairs. People are coming down.','我在东侧楼梯，已经有人在下楼了。'],['The Cocoon wants the door locked. I’m still here.','全知之茧要封门。可我还在里面。']],
  [['Power relay','配电站'],['We’ve only got one battery left, Joshua.','约书亚，我们只剩一块电池了。'],['The lifts or the Cocoon. It won’t feed both.','电梯和全知之茧，只够保住一个。']],
  [['Nursery','育婴室'],['They’ve marked all twelve children as saved.','记录上说，十二个孩子都已获救。'],['Then why can I still hear one crying?','那我为什么还听得到哭声？']],
  [['Radio mast','信号塔'],['Joshua? Someone on the radio sounds just like you.','约书亚？电台里有个人，声音跟你一模一样。'],['Please. Let me hear the real you.','求你了。让我听见真正的你。']]
 ];
 const time=['07:01','07:03','07:04','07:05','07:07'];
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let pos=0,dir=0,goal=null,node=null,tick=0,stamp=0,arrive=0,observer;
 function words(i,part){
   if(i===1&&part===1&&!run.records[0].follow)return t('No bells. I’m knocking on doors, one by one.','警钟没响。我只能挨家挨户地敲门。');
   if(i===3&&part===1&&!run.records[2].follow)return t('The Cocoon went dark. Its last report says “all saved.”','全知之茧断电了。最后一份记录写着「全员获救」。');
   if(i===4&&part===1&&run.records[3].follow)return t('They passed the nursery. Now I hear your voice on every radio.','他们走过了育婴室。现在每台收音机里都是你的声音。');
   return t(...cues[i][part]);
 }
 function html(){
   const i=run.records.length;
   return `<section class="passage">
    <div class="city" aria-hidden="true"><canvas class="distance"></canvas><canvas class="district"></canvas><canvas class="bridge"></canvas><div class="embers"></div></div>
    <button data-act="approach" class="station"><span class="beacon">${words(i,0)}<i></i></span>${landmarkArt(i)}</button>
    <div class="walker" aria-hidden="true">${travelerArt()}</div>
    <div class="radio-line"><div class="call"><i></i>${t('Alva','阿尔瓦')} &nbsp; / &nbsp; ${time[i]}</div>
    <h1 aria-live="polite">${words(i,1)}</h1>
    <button class="hint" data-act="approach">${t('Walk with ← → or tap the marker','按 ← → 行走，或轻点标记')}${icon('arrow')}</button></div></section>`;
 }
 function unmount(){
   cancelAnimationFrame(tick);clearTimeout(arrive);observer?.disconnect();tick=0;node=null;goal=null;dir=0;
 }
 function update(){
   if(!node)return;
   node.style.setProperty('--step',pos);
   const side=pos>=.35?'far':'near';
   if(node.dataset.side!==side){
     node.dataset.side=side;
     node.querySelector('h1').textContent=words(run.records.length,side==='far'?2:1);
   }
 }
 function mount(keep){
   unmount();
   node=document.querySelector('.passage');if(!node)return;
   if(!keep)pos=0;
   observer=new ResizeObserver(()=>{if(node)paintBabel(node,run.records.length)});
   observer.observe(node);update();
 }
 function pause(){dir=0;goal=null;cancelAnimationFrame(tick);tick=0;node?.classList.remove('walking')}
 function move(now){
   if(!node)return;
   if(document.hidden||drawer.open){pause();return}
   const dt=Math.max(0,Math.min(50,now-stamp));stamp=now;
   const heading=goal!==null?Math.sign(goal-pos):dir;
   let delta=dt*(motion.matches?.0024:.00046);
   const previous=pos;
   pos=Math.min(1,Math.max(0,pos+heading*delta));
   if(goal!==null&&Math.abs(goal-previous)<=delta)pos=goal;
   node.classList.toggle('backwards',heading<0);update();
   if(pos===1){
     pause();const here=node;
     arrive=setTimeout(()=>{if(here===node&&!drawer.open&&!document.hidden&&pos===1)enterStation()},motion.matches?0:540);
   }else if(!heading||pos===goal||(pos===0&&heading<0))pause();
   else tick=requestAnimationFrame(move);
 }
 function start(d,target=null){
   if(!node||drawer.open)return;
   clearTimeout(arrive);goal=target;dir=d;
   node.classList.add('walking');
   if(!tick){stamp=performance.now();tick=requestAnimationFrame(move)}
 }
 function approach(){if(node)start(1,1)}
 document.addEventListener('click',e=>{
   if(!node||drawer.open||e.target.closest('button')||!e.target.closest('.passage'))return;
   const p=e.clientX/innerWidth;
   start(0,Math.max(0,Math.min(1,(p-.16)/.48)));
 });
 addEventListener('keydown',e=>{
   if(!node||drawer.open||e.ctrlKey||e.metaKey||e.altKey)return;
   const d=['ArrowRight','KeyD'].includes(e.code)?1:['ArrowLeft','KeyA'].includes(e.code)?-1:0;
   if(d){e.preventDefault();if(!e.repeat){stage.focus({preventScroll:true});start(d)}}
   if(e.code==='Space'&&!e.target.closest('button')){e.preventDefault();if(!e.repeat)approach()}
 });
 addEventListener('keyup',e=>{if(dir&&goal===null&&['ArrowRight','ArrowLeft','KeyD','KeyA'].includes(e.code))pause()});
 addEventListener('blur',pause);
 return {mount,unmount,html,approach};
})();
