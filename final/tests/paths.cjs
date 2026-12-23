// Run from any directory with: node tests/paths.cjs
// Load the two dependency-free browser scripts without modifying their globals.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = ['story.js','model.js'].map(f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8')).join('\n');
const { cases, Ledger, sceneText } = vm.runInNewContext(source+'\n;({cases,Ledger,sceneText})');
const seen = new Set();
let visits = 0;
function explore(run){
  const count = run.records.length;
  const info = Ledger.stats(run);
  assert.equal(info.total,count);
  if(count === cases.length){
    assert.equal(info.accuracy,'40%');
    assert.equal(info.compliance,(20*info.follows)+'%');
    const raw = Ledger.ending(run);
    seen.add(raw);
    // A single objection cannot unlock broadcasting. Two distinct ones can.
    run.records[1].flagged=true;
    assert.equal(Ledger.ending(run),raw);
    run.records[3].flagged=true;
    seen.add(Ledger.ending(run));
    assert.equal(Ledger.ending(run),'dissenter');
    visits++;
    return;
  }
  const choices = info.automatic ? [['auto',true]] : [['self',true],['self',false],['delegate',true]];
  for (const [actor,follow] of choices) {
    const next = JSON.parse(JSON.stringify(run));
    const english = sceneText(count,next.records,'en');
    const chinese = sceneText(count,next.records,'zh');
    assert.ok(english.question && chinese.evidence);
    next.phase = 'question';
    Ledger.decide(next,actor,follow);
    assert.equal(next.records.length,count+1);
    assert.equal(next.records[count].priorMode,info.mode);
    assert.equal(next.records[count].consequence, follow ? english.follow : english.resist);
    // A second click while the outcome is on screen must not append another record.
    Ledger.decide(next,actor,follow);
    assert.equal(next.records.length,count+1);
    explore(next);
  }
  if(info.delegated || info.selected){
    const reset = JSON.parse(JSON.stringify(run));
    Ledger.revoke(reset);
    assert.equal(Ledger.stats(reset).mode,'manual');
    assert.equal(reset.records.length,count);
    explore(reset);
  }
}
explore(Ledger.fresh());
assert.deepEqual([...seen].sort(),['believer','dissenter','unknown']);
const late = Ledger.fresh();
for (const who of ['delegate','self','self','self','delegate']) {
  late.phase='question';
  Ledger.decide(late,who,who==='delegate');
}
assert.equal(Ledger.ending(late),'unknown');
assert.match(late.records[3].evidence,/offline/);
console.log('PASS — '+visits+' paths across all three endings, including revocations and late delegation.');
