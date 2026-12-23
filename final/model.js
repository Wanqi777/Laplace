// Derived permissions, audit and endings all read the same local decision trail.
const Ledger = (() => {
  function fresh(){return {phase:'walk', records:[], clue:false, choice:null, revokedAt:0}}
  function stats(s){
    const rows=s.records, total=rows.length;
    const since=rows.slice(s.revokedAt);
    const follows=rows.filter(r=>r.follow).length;
    const delegated=since.filter(r=>r.actor==='delegate').length;
    const automatic=delegated>=2;
    const selected=since.length>=2 && since.slice(-2).every(r=>r.follow);
    const hits=rows.filter(r=>r.correct).length;
    const flags=rows.filter(r=>r.flagged&&!r.correct).length;
    const percent=n=>total?Math.round(n*100/total)+'%':'—';
    return {total,delegated,automatic,selected,flags,hits,follows,compliance:percent(follows),accuracy:percent(hits),
      mode:automatic?'auto':selected?'preset':'manual'};
  }
  function decide(s,actor,follow){
    if(s.phase!=='question'||s.records.length>=cases.length)return;
    const permission=stats(s),c=cases[s.records.length];
    const scene=sceneText(s.records.length,s.records,'en');
    if((actor==='auto')!==permission.automatic)return;
    s.records.push({id:c.id,confidence:c.confidence,correct:c.correct,
      prediction:c.en.prediction,recommendation:c.en.advice,
      actor,follow,evidence:scene.evidence,clue:s.inspected||s.clue,flagged:false,
      decision:follow?c.en.advice:c.en.alternative,
      observation:c.en.observed,consequence:follow?scene.follow:scene.resist,
      priorMode:permission.mode});
    s.clue=false;s.inspected=false;s.choice=null;s.phase='outcome';
  }
  function ending(s){
    const p=stats(s);
    if(p.flags>=2)return 'dissenter';
    const tookOver = s.records.slice(s.revokedAt).some(r=>r.actor==='auto');
    if(tookOver||(!s.revokedAt&&p.follows>=4))return 'believer';
    return 'unknown';
  }
  function revoke(s){s.revokedAt=s.records.length;s.choice=null}
  return {fresh,stats,decide,ending,revoke};
})();
