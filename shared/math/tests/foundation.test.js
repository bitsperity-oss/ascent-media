import test from "node:test";
import assert from "node:assert/strict";
import { Fraction, gcd, random } from "../core/numbers.js";
import { convert } from "../core/units.js";
import { polynomial, equivalent, valueOfTerm, OutsideGrammar } from "../core/expression.js";
import { historyOf } from "../core/history.js";
import { stones, move } from "../models/bowls.js";
import { bowlsIn, layout } from "../models/packing.js";
import { clock, timeline } from "../core/time.js";
import { connection } from "../stage/host.js";

test("exact arithmetic across scales",()=>{
  assert.equal(gcd(-30,18),6n);
  assert.equal(new Fraction(-9,-12).toString(),"3/4");
  assert.equal(Fraction.decimal("−0,1").sub(Fraction.decimal(".2")).toString(),"-3/10");
  assert.equal(new Fraction(3,4).mul(new Fraction(2,3)).toString(),"1/2");
  assert.equal(convert(1000,"cm³","l").toString(),"1");
  assert.equal(convert(1,"ha","m²").toString(),"10000");
  assert.equal(convert(1,"mm","m").mul(convert(1,"m³","l")).toString(),"1");
  assert.throws(()=>convert(1,"cm²","cm"),RangeError);
  assert.throws(()=>new Fraction(2,0),RangeError);
  assert.throws(()=>Fraction.decimal("1,2.1"),TypeError);
});

test("symbolic equality of expressions on the whole domain",()=>{
  for(const s of ["2(n + 2)", "n+2+n+2", "−(−2n−4)", "(4·n+8)/2", "0,5(4n+8)"]){
    assert.ok(equivalent(s,"2n+4","n"),s);
  }
  assert.ok(equivalent("(n−1)+n+(n+1)","3n","n"));
  assert.ok(equivalent("(x+3)²","x^2+6x+9","x"));
  assert.ok(equivalent("-2²","-4"));
  assert.ok(equivalent("3 / 4 × 2 / 3","1/2"));
  assert.ok(!equivalent("20","2n+4","n"));
  assert.ok(!equivalent("n(n+1)","2n","n"));
  assert.ok(valueOfTerm(polynomial("2n+4","n"),8).equals(20));
});

test("syntax, unsafe operations and unsupported answers remain distinct",()=>{
  assert.throws(()=>polynomial("1/0"),RangeError);
  assert.throws(()=>polynomial("0^0"),OutsideGrammar);
  assert.throws(()=>polynomial("(x²−1)/(x−1)","x"),OutsideGrammar);
  for(const term of ["()","x..2","x=5","3x+","5*","n/2n","3 4","4.","+", "1^2^3", "2**3","eval(1)","2".repeat(170)]) {
    assert.throws(()=>polynomial(term,"n"),undefined,term);
  }
});

test("15 unique pebbles survive moves, invalid moves and unlimited exploration",()=>{
  const start = stones([4,5,6]);
  const actions = historyOf(start);
  assert.equal(move(start,0,1,[3,3]),start);
  assert.equal(move(start,2,1,[4]),start);
  assert.equal(move(start,0,0,[1]),start);
  const rng = random(132);
  for(let i=0;i<1000;i++){
    const from = Math.floor(rng()*3), to = Math.floor(rng()*3);
    const chosen = actions.value[from].filter(()=>rng()>0.45);
    actions.set(move(actions.value,from,to,chosen));
    if(i%10===1) actions.undo();
    if(i%13===1) actions.redo();
    assert.deepEqual(actions.value.flat().sort((a,b)=>a-b),start.flat());
  }
  actions.reset();
  assert.equal(actions.value,start);
  actions.undo();
  assert.ok(actions.canRedo);
  actions.set(start);
  assert.ok(!actions.canRedo);
});

test("packing works at every pile size and on both axes",()=>{
  for(const [w,h] of [[640,355],[900,340],[320,450],[243,280],[1111,202]]){
    const bowls = bowlsIn(w,h);
    for(let n=0;n<=15;n++){
      const state=stones([0,n,15-n]);
      const points=layout(bowls,state);
      assert.equal(points.size,15);
      state.forEach((ids,i)=>{
        const b=bowls[i];
        for(const id of ids){
          const p=points.get(id);
          assert.ok(Math.abs(p.x-b.x)+p.r < b.rx && Math.abs(p.y-b.y)+p.r*0.9 < b.ry);
          for(const other of ids){
            if(id===other) continue;
            const q=points.get(other);
            assert.ok(Math.hypot(p.x-q.x,p.y-q.y)>1.9*p.r);
          }
        }
      });
    }
  }
});

test("seek is deterministic and reduced motion preserves both endpoint states",()=>{
  const frame=timeline([{at:0},{at:5},{at:7}],10);
  const x=frame(5.5).between(0,1);
  assert.equal(frame(10).index,2);
  assert.equal(frame(5).index,1);
  assert.equal(frame(5.5).between(0,1),x);
  assert.equal(frame(5.1,true).between(0,1),0);
  assert.equal(frame(5.8,true).between(0,1),1);
  assert.equal(clock(161),"2:41");
  assert.throws(()=>timeline([{at:1}],2));
});

test("only neutral chapter IDs cross the host bridge and a finish is sent once",async()=>{
  const marks=[];
  let visit, ended=0, last;
  const host=connection({onSpot:f=>visit=f,bookmark:async s=>marks.push(s),finished:async()=>ended++});
  host.listen(i=>last=i);
  host.mark("text"); host.mark(-1); host.mark(1); host.mark(1);
  assert.deepEqual(marks,["bild-2"]);
  visit("other"); assert.equal(last,undefined);
  visit("bild-2"); assert.equal(last,1);
  await Promise.all([host.finish(),host.finish()]);
  assert.equal(ended,1);
  host.restart(); await host.finish();
  assert.equal(ended,2);
});
