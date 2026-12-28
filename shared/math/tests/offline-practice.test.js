import {test} from "node:test";
import assert from "node:assert/strict";
import {load} from "../../../vision/mathematik/plan.mjs";
import {titles} from "../../../tools/math/uebungen/export.js";
import {exercises} from "../../../tools/math/uebungen/plan.js";
import {further} from "../../../tools/math/uebungen/further.js";

function complete(c){
  for(const f of c.step.fields)c.state.edit(f.id,String(f.answer));
  assert.equal(c.state.check().accepted,true);
}
test("Each mixed path visits all four topics. Both ways to a question use the same record",()=>{
  const model=exercises(),data=titles(load());
  const {cards,units,combos,open,url}=model;
  const seen=new Set(),clues=new Set();
  for(const [j,g] of combos.entries())for(const [v,s] of g.sets.entries()){
    assert.equal(s.entries.length,4);
    assert.deepEqual(new Set(s.entries.map(c=>c.code)),new Set(units.map(t=>t.id)));
    for(const [i,c] of s.entries.entries()){
      const {step,state,code,index}=c;
      assert.equal(c.sheet,v);
      assert.match(data[code].path,/^Science → Mathematics → .* · MSC 97/);
      const [early,meaning,question,sample]=further[step.idea];
      assert.ok(data[early]?.title&&meaning&&question.includes("?")&&sample);
      assert.notEqual(step.question,question);
      assert.ok(!seen.has(c));seen.add(c);clues.add(question);
      const mixed=open(url(g,v,i));
      assert.equal(mixed.section.id,"R"+(j+1));
      assert.equal(open(code+"/"+(v+1)+"/"+(index%5+1)).card,c);
      assert.equal(state.status(),"open");
      complete(c);
      assert.equal(mixed.card.state.status(),"solo");
    }
  }
  assert.equal(seen.size,60);
  assert.equal(cards.length,60);
  assert.equal(clues.size,20);
  assert.ok(exercises().cards.every(c=>c.state.status()==="open"));
});

test("The return address identifies only an exercise, with no draft information or new credit",()=>{
  const {open,detour}=exercises();
  const first=open("R1/1/1"),{state}=first.card;
  state.edit("amount","1/4");
  assert.equal(state.status(),"practice");
  assert.equal(state.compare(),false);
  state.showHint();
  assert.ok(state.compare());
  assert.equal(state.status(),"viewed");
  assert.equal(detour(first),"6D12/2/2~R1/1/1");
  const next=open(detour(first));
  assert.equal(next.card.state.status(),"open");
  assert.equal(detour(next),undefined);
  complete(next.card);
  assert.equal(next.card.state.status(),"solo");
  assert.equal(open(next.back).card.state.values.amount,"1/4");
  complete(first.card);
  assert.equal(state.status(),"assisted");
  assert.equal(open("6D12/1/1").card.state.status(),"assisted");
  open(detour(first)).card.state.edit("amount","0");
  assert.equal(detour(first),undefined);
  for(const key of ["","6D12/1/9","R0/2/1","R1/2/3~R1/1/3","R1/3/1~R1/3/1","6D12/2/2~R1/1/1~6D12/1/1","../6L11","__proto__"])
    assert.equal(open(key),undefined);
});
test("An empty submission stays neutral but even a partial confirmation counts as help",()=>{
  for(const c of exercises().cards){
    c.state.check();
    assert.equal(c.state.assisted,false);
    const f=c.step.fields[0];
    c.state.edit(f.id,String(f.answer));c.state.check();
    assert.equal(c.state.assisted,true);
    assert.equal(c.state.solved,false);
    assert.equal(c.state.shown,false);
    complete(c);
    assert.equal(c.state.status(),"assisted");
    assert.equal(c.state.compare(),false);
    c.state.edit(f.id,"");
    assert.equal(c.state.solved,false);
    assert.equal(c.state.result,null);
  }
});
