'use strict';
const $=sel=>document.querySelector(sel);
const stage=$('#stage'),drawer=$('#drawer');
const key='laplace.cinematic.v2';
let run=null, lang='en', home=true, last=null, countdown, seconds=10, panel='',toastTimer;
try{
 const saved=JSON.parse(localStorage.getItem(key)||'null');
 if(saved){
   lang=saved.lang==='zh'?'zh':'en';score.setEnabled(saved.sound!==false);
   if(saved.run&&['walk','question','outcome','audit','ending'].includes(saved.run.phase)&&
     Array.isArray(saved.run.records)&&saved.run.records.length<=5&&saved.run.records.every((r,i)=>r.id===i+1))run=saved.run;
   last=saved.last||null;
 }
}catch{}
function notify(message){
 $('#notice').textContent=message;clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>$('#notice').textContent='',3400);
}
function save(){
 try{localStorage.setItem(key,JSON.stringify({lang,run,last,sound:score.enabled}))}
 catch{notify(t('Storage unavailable. This visit lasts until you reload.','浏览器无法保存，刷新后本次记录将消失。'))}
}
const t=(en,zh)=>lang==='zh'?zh:en, num=i=>String(i).padStart(2,'0');
const icons={
 arrow:'<path d="M2 12h19m-7-7 7 7-7 7"/>',
 close:'<path d="M5 5l14 14M5 19 19 5"/>',
 archive:'<path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h4"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-11v2"/>',
 check:'<path d="M3 12l6 6L21 5"/>',
 more:'<path d="M12 3v18M3 12h18"/>',
 less:'<path d="M3 12h18"/>',
};
function icon(id){return '<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">'+icons[id]+'</svg>'}
const btn=(act,label,cls='',extra='')=>'<button data-act="'+act+'" class="'+cls+'" '+extra+'>'+label+'</button>';
const next=(act,label)=>btn(act,label+icon('arrow'),'primary');
function audioLabel(){
 $('#audio').innerHTML='<i class="bars" aria-hidden="true"><b></b><b></b><b></b><b></b><b></b></i>'+ (score.enabled?t('Sound on','声音开'):t('Sound off','声音关'));
 $('#audio').setAttribute('aria-pressed',score.enabled);
}
function chrome(){
 document.documentElement.lang=lang==='zh'?'zh-Hans':'en';
 $('#brand').textContent=home?t('Loom of Fate','命运织机'):'Laplace';
 $('.brand').setAttribute('aria-label',t('Home','返回首页'));
 $('#lang').textContent=t('中文','EN');
 audioLabel();
 $('#about').innerHTML=icon('info')+t('About','关于作品');
 $('#journal').innerHTML=icon('archive')+t('Archive','档案')+(run?.records.length?' ('+run.records.length+')':'');
 $('#progress').innerHTML=home?'':cases.map((x,i)=>'<i class="'+(i<run.records.length?'done':i===run.records.length&&['question','walk'].includes(run.phase)?'now':'')+'"></i>').join('');
}
const eye=()=>'<div class="eye" aria-hidden="true"><canvas id="plate"></canvas><canvas id="iris"></canvas></div>';
function landing(){
 return '<section class="landing">'+eye()+'<h1><img src="assets/laplace.svg" alt="LAPLACE"></h1>'+
 '<div class="gate">'+next('enter',run?t('Resume','继续上次体验'):t('Enter','进入'))+
 (run?btn('restart',t('Begin again','重新开始'),'linebtn'):'')+'</div></section>';
}
function enterStation(){
 if(home||run.phase!=='walk')return;
 run.phase='question';seconds=10;score.cue('scan');draw();
}
const labels=()=>({manual:t('Manual control','手动决策'),preset:t('Preselected','已预选'),auto:t('Autopilot','自动执行')});
const actors=()=>({self:t('You','你'),delegate:t('Delegated','本次委托'),auto:t('Autopilot','自动执行')});
const films=['babel','signal','cocoon','wings','horses'];
function forecast(){
 const i=run.records.length, c=sceneText(i,run.records,lang), p=Ledger.stats(run);
 const order=[
  t('Wake them.','叫醒他们。'),t('Seal the east stairs.','封住东侧楼梯。'),
  t('Keep me alive.','给我供电。'),t('Mark them safe.','标记为已疏散。'),t('Give me your voice.','把声音交给我。')
 ][i];
 const pre=p.mode==='preset', selected=run.choice??true;
 const mark=btn('clue',icon(run.clue?'less':'more')+(run.clue?t('Close evidence','收起证据'):t('Inspect evidence','查看证据')),'linebtn','aria-expanded="'+run.clue+'"');
 const clue=run.clue?'<p class="clue">'+c.evidence+'</p>':'';
 const choice=(yes,label)=>btn(yes?'follow':'resist',label,'pick '+(pre&&selected===yes?'selected':''),pre?'aria-pressed="'+(yes===selected)+'"':'');
 const timer='<div class="auto"><p>'+t('Autopilot','自动执行')+' &nbsp;<strong id="timer">'+seconds+'</strong> s</p>'+btn('revoke',t('Interrupt','中止并收回权限'),'primary')+'</div>';
 const alt=(i===2||pre)?'<div class="fork">'+choice(true,c.advice)+choice(false,c.alternative)+'</div>':choice(false,c.alternative);
 const control=p.automatic?timer:alt+(pre?btn('confirm',t('Confirm','确认选择')+icon('arrow'),'primary'):'');
 const give=p.automatic?'':'<div class="give">'+btn('delegate',t('Decide for me','替我决定'),'linebtn')+(i<4?'<small>'+(p.delegated===1?t('Once more enables autopilot.','再委托一次，后续将自动执行。'):t('Twice enables autopilot.','委托两次后自动执行。'))+'</small>':'')+'</div>';
 const source=t('The Cocoon','全知之茧')+' <span>/</span> '+cases[i].confidence+t('% certain','% 置信度');
 return '<section class="vision"><div class="oracle"><div class="call">'+source+'</div><h1>'+order+'</h1><p class="prophecy">'+c.prediction+'</p>'+mark+clue+give+'</div>'+
 '<div class="controls">'+Devices.html(i,c,p)+(pre?'<div class="premise">'+(selected?t('Preselected by Laplace','由 Laplace 预选'):t('You overrode Laplace','你更改了预选'))+'</div>':'')+control+'</div></section>';
}
function outcome(){
 const i=run.records.length-1,r=run.records[i],c=sceneText(i,run.records,lang),p=Ledger.stats(run);
 let shift='';
 if(i<4&&p.automatic&&r.actor==='delegate')shift=t('“You asked twice. From now on, I’ll decide.”','「你已委托两次。下次开始，由我来决定。」');
 else if(i<4&&p.mode==='preset'&&r.priorMode==='manual')shift=t('“You agreed twice. I’ll preselect your next answer.”','「你已连续同意两次。我会替你预选下一次的答案。」');
 return '<section class="aftermath"><div class="call">'+actors()[r.actor]+' &nbsp; / &nbsp; '+(r.follow?c.advice:c.alternative)+'</div><h1>'+(r.follow?c.follow:c.resist)+'</h1>'+
 '<p class="observation">'+c.observed+'</p>'+
 (shift?'<p class="shift">'+shift+'</p>':'')+
 '<div class="aftersteps">'+next('advance',i===4?t('Check the record','核查记录'):t('Keep walking','继续前行'))+
 (!r.correct?flagButton(i):'')+'</div></section>';
}
function choose(follow){
 if(home||run.phase!=='question'||Ledger.stats(run).automatic)return;
 if(Ledger.stats(run).mode==='preset'){
   run.choice=follow;draw(false);$('#stage .pick[data-act="'+(follow?'follow':'resist')+'"]').focus({preventScroll:true});
 }else commit('self',follow);
}
function flagButton(i){
 return btn('flag',icon(run.records[i].flagged?'check':'more')+(run.records[i].flagged?t('Disputed · undo','已质疑 · 撤回'):t('Dispute this forecast','质疑此预测')),'linebtn flag','data-index="'+i+'" aria-pressed="'+run.records[i].flagged+'"');
}
function metrics(p){
 return '<div class="metrics"><div><strong>'+p.compliance+'</strong>'+t('Advice enacted','建议执行率')+'</div><div><strong>'+p.accuracy+'</strong>'+t('Forecasts correct','预测准确率')+'</div></div>';
}
function audit(){
 const p=Ledger.stats(run), disputed=p.flags>=2;
 const byHand=run.records.filter(r=>r.follow&&r.actor==='self').length;
 const byMachine=p.follows-byHand;
 const claim=byMachine
  ?t((byHand?'You chose my advice '+byHand+(byHand===1?' time.':' times.'):'You never chose my advice yourself.')+' I acted for you '+byMachine+(byMachine===1?' time.':' times.')+' I recorded all of it as your trust.',
     '你亲自采纳了 '+byHand+' 次建议。我替你执行了 '+byMachine+' 次。我把这些都记作了你对我的信任。')
  :t('You followed '+p.follows+' of my five recommendations. I call that '+p.compliance+' trust. Would you?',
     '五次建议里，你采纳了 '+p.follows+' 次。我把它称为 '+p.compliance+' 的信任。你呢？');
 const strip=run.records.map((r,i)=>{
   const result=r.flagged?t('Disputed','已质疑'):r.correct?t('Verified','正确'):t('Failed','错误');
   return btn('inspect','<img alt="" src="assets/'+(i===4?'seal.svg':films[i]+'.jpg')+'"><span>'+num(i+1)+'</span><b>'+result+'</b>',
    r.flagged?'filed':r.correct?'verified':'failed','data-index="'+i+'" aria-label="'+num(i+1)+' '+cases[i][lang].title+' · '+result+'"');
 }).join('');
 return '<section class="audit"><div class="identifier">'+t('Babel  /  Final transmission','巴别塔  /  最后的传讯')+'</div><h1>'+t('“In data we trust.”','「我们信奉数据。」')+'</h1>'+
 metrics(p)+'<p>'+claim+'</p><div class="strip">'+strip+'</div>'+
 '<div class="challenge">'+(disputed?t('Objections recorded. The channel is open.','异议已记录。广播频道已开启。'):t('Open a failed forecast. Dispute two to go on air.','点开错误的预测。质疑两条，即可广播异议。'))+'</div>'+
 '<div class="pair">'+btn('archive',t('Full archive','完整档案'),'outline')+next('finish',disputed?t('Broadcast','广播异议'):t('Seal record','封存记录'))+'</div></section>';
}
function endingName(e){
 return {believer:t('The Believer','信徒'),dissenter:t('The Dissenter','异端'),unknown:t('The Unknown','未知')}[e];
}
function finale(){
 const e=Ledger.ending(run),p=Ledger.stats(run);
 const phrases={
 believer:[t('The tower falls. The Cocoon keeps a copy of your voice. Tomorrow it will answer in your name.','巴别塔倒塌了。全知之茧保留了你的声音副本。明天，它将用你的名字回答。'),t('You asked for certainty. We removed choice.','你要求确定性。我们移除了选择。')],
 dissenter:[t('Your objections reach every receiver in Babel. For the first time, the Cocoon has to wait for an answer.','你的质疑传遍了巴别塔的每一台接收器。全知之茧第一次需要等待回答。'),t('Alva breaks the silence. “Joshua, are you there?”','阿尔瓦打破了沉默。「约书亚，你还在吗？」')],
 unknown:[t('Your hand leaves the console. The Loom cannot predict your next move. A human voice comes through the static.','你的手离开了控制台。命运织机无法预知你的下一步。电流声里传来了一个人的声音。'),t('The future is no longer available.','未来已无法读取。')]
 }[e];

 const detail=run.records[3].follow?t('The nursery is still marked clear.','育婴室仍被标记为已疏散。'):t('The rescue team reached the nursery.','救援队赶到了育婴室。');
 return '<section class="finale '+e+'">'+(e==='believer'?'<div class="endArt">'+eye()+'</div>':'')+
 '<div class="identifier">'+t('End of cycle','循环结束')+' / '+p.follows+' '+t('enacted','次执行')+' · '+p.flags+' '+t('disputed','次质疑')+'</div>'+
 '<h1>'+endingName(e)+'</h1><p>'+phrases[0]+' '+detail+'</p><em>'+phrases[1]+'</em>'+
 '<div class="pair">'+btn('archive',t('Open archive','查阅档案'),'outline')+next('replay',t('New cycle','新循环'))+'</div></section>';
}
function history(){
 const r=run||Ledger.fresh(),p=Ledger.stats(r),ended=r.phase==='ending';
 let rows=r.records.map((record,i)=>{
   const c=sceneText(i,r.records,lang);
   return '<details data-row="'+i+'"><summary><span>'+num(i+1)+'</span><strong>'+c.title+'</strong><b>'+(record.flagged?t('Disputed','已质疑'):record.correct?t('Verified','正确'):t('Failed','错误'))+'</b>'+icon('more')+'</summary>'+
    '<dl>'+[[record.confidence+'%',c.prediction],[record.clue?t('Inspected','查阅过'):t('Unseen','未查阅'),c.evidence],[t('Advice','建议'),c.advice],[actors()[record.actor],record.follow?c.advice:c.alternative],[t('Outcome','结果'),record.follow?c.follow:c.resist],[t('Fact','事实'),c.observed]].map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')+'</dl>'+
    (!ended&&!record.correct?flagButton(i):'')+'</details>';
 }).join('');
 const canRevoke=!ended&&p.total<cases.length&&p.total>0&&(p.automatic||p.selected||p.delegated);
 return (p.total?metrics(p)+'<p>'+t(p.follows+' of '+p.total+' decisions followed the oracle. '+p.hits+' forecasts were correct.','共 '+p.total+' 次决定，'+p.follows+' 次执行建议，'+p.hits+' 次预测正确。')+'</p>':'<p>'+t('Your decisions will appear here after the first forecast.','完成第一次决策后，你的档案将在这里显示。')+'</p>')+
 (p.total?'<div class="perms">'+(ended?t('Record sealed','记录已封存'):p.total===cases.length?t('Audit','核查'):labels()[p.mode])+' · '+t('Disputes','质疑')+' '+p.flags+(canRevoke?btn('revoke',t('Revoke permissions','撤销授权'),'linebtn'):'')+'</div>':'')+
 rows+(last?'<p class="prior">'+t('Previous cycle','上一轮')+' / '+endingName(last.ending)+' · '+last.count+'/5 '+t('enacted','次执行')+' · '+last.flags+' '+t('disputed','次质疑')+'</p>':'')+
 (r.phase==='audit'&&!home?next('close',t('Return to audit','返回核查页')):'')+
 (run||last?btn('clear',t('Clear local history','清除本地记录'),'linebtn clear'):'');
}
function showPanel(name){
 panel=name;
 const titles={archive:t('Archive','决策档案'),about:t('In Data We Trust','我们信奉数据'),restart:t('Begin again?','重新开始？'),clear:t('Clear all records?','清除所有记录？')};
 const about='<p>'+t('In Babel, the Loom of Fate listens to every particle. Its oracle, the Omniscient Cocoon, has become a god. You are Joshua Null, the engineer on duty when the tower begins to fall.','在巴别塔里，命运织机监听每一颗粒子。它的神谕「全知之茧」被人奉为神明。你是约书亚·纳尔，巴别塔开始坍塌时的值班检修员。')+'</p><p>'+
 t('Walk with the arrow keys or tap a marker. Use the glowing controls with your pointer or keyboard. Read the evidence or act on a forecast. Follow twice in a row and the next answer is preselected. Delegate twice and the system acts for you. You can interrupt it or revoke permission in the archive.','按方向键行走，或点击标记前往。用鼠标、触屏或键盘操作发光的装置。可以先查阅证据。连续采纳两次，系统将预选下一次答案。主动委托两次，系统会替你执行。你可以中断执行，也能在档案中撤销授权。')+'</p><p>'+
 t('An interactive fiction by Wanqi Wu. All probabilities and outcomes are scripted. No camera, live AI or personal information is used. Your record stays in this browser.','Wanqi Wu 的互动虚构作品。所有概率和结果均为预设剧情。作品不调用摄像头或在线 AI，也不收集个人信息。记录保存在当前浏览器内。')+'</p>';
 drawer.innerHTML='<div class="paneltop"><h2 id="panelTitle">'+titles[name]+'</h2>'+btn('close',icon('close'),'close','aria-label="'+t('Close','关闭')+'"')+'</div>'+
 (name==='archive'?history():name==='about'?about:'<p>'+(name==='clear'?t('All decisions and the previous cycle will be removed from this browser.','将删除浏览器内的所有决定和上一轮记录。'):t('Your current decisions will be replaced by a fresh cycle.','这一轮的决定将被新的循环替代。'))+'</p><div class="pair">'+btn('close',t('Cancel','取消'),'outline')+btn(name==='clear'?'erase':'replay',t('Confirm','确定'),'primary')+'</div>');
 if(!drawer.open)drawer.showModal();
 drawer.scrollTop=0;
}
function project(view){
 const media=$('#projection');
 const ending=view==='ending'?Ledger.ending(run):'';
 const frame=ending?({believer:'cocoon',unknown:'signal',dissenter:'wings'})[ending]:
   view==='question'?films[run.records.length]:view==='outcome'?films[run.records.length-1]:'';
 document.body.dataset.ending=ending;
 document.body.dataset.film=frame;
 if(media.dataset.frame===frame)return;
 media.dataset.frame=frame;
 media.innerHTML=frame?'<video aria-hidden="true" class="film" playsinline muted loop poster="assets/'+frame+'.jpg" src="assets/'+frame+'.mp4"></video>':'';
}
function draw(reset=true){
 clearInterval(countdown);
 const view=home?'home':run.phase;
 document.body.dataset.view=view;
 chrome();
 project(view);
 const content=home?landing():({walk:Route.html,question:forecast,outcome,audit,ending:finale})[run.phase]();
 Route.unmount();
 stage.innerHTML=content;
 if(view==='walk')Route.mount(!reset);
 if(view==='question')Devices.mount();
 mountLoom();
 if(reset){window.scrollTo(0,0);stage.focus({preventScroll:true})}
 if($('#timer')){
   countdown=setInterval(()=>{
     if(drawer.open||document.hidden||!document.hasFocus())return;
     seconds--;$('#timer').textContent=seconds;
     if(seconds<=0)commit('auto',true);
   },1000);
 }
 save();
}
function commit(actor,follow){
 Ledger.decide(run,actor,follow);
 if(follow)score.scene(run.records.length-1);
 else score.cue('undo');
 draw();
}
function newRun(){
 if(run?.phase==='ending')last={ending:Ledger.ending(run),count:Ledger.stats(run).follows,flags:Ledger.stats(run).flags};
 run=Ledger.fresh();home=false;seconds=10;score.start();score.cue('welcome');draw();
}
drawer.addEventListener('click',e=>{if(e.target===drawer&&e.clientX<drawer.getBoundingClientRect().left)drawer.close()});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;
 const act=b.dataset.act;
 if(act!=='audio')score.cue('click');
 switch(act){
  case 'audio':score.toggle();audioLabel();save();break;
  case 'lang':lang=lang==='en'?'zh':'en';draw(false);if(!home&&run.phase==='walk')stage.focus({preventScroll:true});break;
  case 'home':home=true;draw();break;
  case 'inspect':{
   showPanel('archive');
   const row=drawer.querySelector('[data-row="'+Number(b.dataset.index)+'"]');
   row.open=true;
   row.querySelector('summary').focus({preventScroll:true});
   row.scrollIntoView({block:'start'});
   break;
  }
  case 'archive':case 'restart':case 'clear':case 'about':showPanel(act);break;
  case 'close':drawer.close();break;
  case 'erase':run=null;last=null;home=true;drawer.close();draw();break;
  case 'replay':drawer.close();newRun();break;
  case 'enter':if(!run)newRun();else{home=false;score.start();seconds=10;draw()}break;
  case 'approach':Route.approach();break;
  case 'clue':run.clue=!run.clue;run.inspected=true;score.cue('scan');draw(false);$('#stage [data-act="clue"]').focus({preventScroll:true});break;
  case 'follow':case 'resist':choose(act==='follow');break;
  case 'confirm':commit('self',run.choice??true);break;
  case 'delegate':commit('delegate',true);break;
  case 'advance':run.phase=run.records.length===cases.length?'audit':'walk';seconds=10;score.cue(run.phase==='audit'?'reveal':'scan');draw();break;
  case 'revoke':Ledger.revoke(run);if(drawer.open)drawer.close();seconds=10;score.cue('undo');draw();notify(t('Manual control restored.','已恢复手动决策。'));break;
  case 'flag':{
   const i=Number(b.dataset.index),r=run.records[i];
   if(run.phase==='ending'||r.correct)break;
   r.flagged=!r.flagged;score.cue(r.flagged?'error':'undo');
   const y=drawer.scrollTop,opened=[...drawer.querySelectorAll('details[open]')].map(d=>d.dataset.row);
   draw(false);
   if(drawer.open){
    showPanel('archive');opened.forEach(k=>drawer.querySelector('[data-row="'+k+'"]').open=true);
    drawer.scrollTop=y;drawer.querySelector('[data-index="'+i+'"]').focus({preventScroll:true});
   }else $('.flag').focus({preventScroll:true});
   break;
  }
  case 'finish':run.phase='ending';score.ending(Ledger.ending(run));draw();break;
 }
});
draw();
