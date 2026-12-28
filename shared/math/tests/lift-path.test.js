import {test} from "node:test";
import assert from "node:assert/strict";
import {Fraction} from "../core/numbers.js";
import {liftPath,metres} from "../models/lift-path.js";
import {practiceBook} from "../models/practice-book.js";
import {checkAnswer,evaluate} from "../tasks/answer.js";
import {winchSheets} from "../../../src/m06f12/tracks.js";

test("A reversal preserves distance and space below zero while reversing the height change",()=>{
  for(let a=-300;a<=300;a+=25)for(let b=-300;b<=300;b+=25)for(let c=-300;c<=300;c+=50){
    if(a===b||b===c)continue;
    const q=liftPath([a,b,c]),r=liftPath([c,b,a]);
    assert.equal(q.distance,Math.abs(a-b)+Math.abs(b-c));
    assert.equal(q.change,c-a);
    assert.equal(q.change+r.change,0);
    assert.equal(q.distance,r.distance);
    assert.equal(q.below,r.below);
    const above=liftPath([-a,-b,-c]).below;
    assert.equal(above+q.below,q.distance);
    assert.equal(q.distance===Math.abs(q.change),Math.sign(b-a)===Math.sign(c-b));
    const turn=new Fraction(Math.abs(b-a),q.distance);
    assert.ok(q.after(turn).height.equals(b));
    const f=q.after(new Fraction(3,8)),g=r.after(new Fraction(5,8));
    assert.ok(f.height.equals(g.height));
    assert.ok(f.walked.add(g.walked).equals(q.distance));
    assert.ok(f.height.equals(f.change.add(a)));
  }
});

test("The winch uses an exact position, even on a fractional centimetre or at the starting height again",()=>{
  const trail=liftPath([-120,100,-120]);
  assert.equal(trail.change,0);
  assert.equal(trail.distance,440);
  assert.equal(trail.below,240);
  assert.equal(String(trail.after(new Fraction(1,3)).height),"80/3");
  for(const [initial,final] of [[-120,-120],[-500,200]]){
    const q=liftPath([initial,0,final]);
    assert.ok(q.after(0).height.equals(initial));
    assert.ok(q.after(1).height.equals(final));
  }
  for(const p of [[],[1],[0,0],[0,1.5],[1,1,2],[0,NaN],[0,1,Infinity],[Number.MAX_SAFE_INTEGER,-1]])
    assert.throws(()=>liftPath(p));
  for(const f of [-1,2,new Fraction(4,3)])assert.throws(()=>trail.after(f));
  assert.deepEqual([-110,-10,0,1,85,200,1250].map(h=>metres(h,true)),
    ["−1,1","−0,1","0","+0,01","+0,85","+2","+12,5"]);
});

test("All fifteen rides separate levels from signed changes, travel lengths and the local water line",()=>{
  const {pages,similar}=practiceBook(winchSheets());
  assert.equal(pages.length,15);
  for(const {step,index} of pages){
    const {fields,idea,route:q}=step;
    const values=Object.fromEntries(fields.map(f=>[f.id,f.answer]));
    assert.ok(evaluate(fields,values).accepted);
    assert.equal(pages[similar(index)].step.idea,idea);
    for(const f of fields){
      for(const value of [null,"","1/0","2+3","m","0,0m"])assert.notEqual(checkAnswer(f,value).state,"ok");
      if(f.type==="number"&&f.answer!=="0")
        assert.equal(checkAnswer(f,f.answer.startsWith("-")?f.answer.slice(1):"−"+f.answer).state,"retry");
      if(f.unit==="cm")assert.equal(checkAnswer(f,metres(q.distance)).state,"retry");
      if(f.type==="number"&&f.id==="span")assert.notEqual(checkAnswer(f,"-1/2").state,"ok");
    }
    if(idea==="fraction"){
      assert.equal(step.stop,q.after(step.share).height.number());
      assert.equal(step.travel,q.after(step.share).walked.number());
    }
    if(idea==="return")assert.ok(q.distance>Math.abs(q.change));
    if(index>=10)assert.ok(q.stops.every(([,height])=>height+300>0));
  }
  const last=pages.at(-1).step;
  assert.equal(last.stop,-125);
  assert.equal(checkAnswer(last.fields.at(-1),"1,75").state,"ok");
  assert.equal(checkAnswer(last.fields.at(-1),"0,75").state,"retry");
  assert.equal(pages[4].step.route.distance,400);
  assert.equal(pages[4].step.route.change,0);
});
