import {test} from "node:test";
import assert from "node:assert/strict";
import {Fraction} from "../core/numbers.js";
import {catchment} from "../models/catchment.js";
import {observeRain,rainEvidence} from "../models/rain-balance.js";
import {practiceBook} from "../models/practice-book.js";
import {evidenceSheets} from "../../../src/m06l11/cases.js";
import {evaluate,checkAnswer} from "../tasks/answer.js";

const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,x+" ≠ "+y);
const within=(x,[a,b])=>a.sub(x).n<=0n&&x.sub(b).n<=0n;
test("An unobserved outflow yields sharp bounds. Each measured overflow inverts the forward problem exactly",()=>{
  for(const area of [.5,1.5,2,2.5])for(let depth=0;depth<=8;depth++)
    for(let i=0;i<=6;i++)for(let rate=0;rate<=100;rate+=10){
      const initial=new Fraction(i,2),capacity=3;
      const actual=catchment({area,depth,initial,capacity,loss:rate});
      const data={area,depth,initial,capacity,end:actual.available};
      const blank=rainEvidence(data),measured=rainEvidence({...data,spill:actual.overflow});
      assert.equal(blank.contradiction,false);
      assert.equal(measured.open,false);
      assert.ok(within(actual.inlet,blank.ranges.intake));
      assert.ok(within(actual.lost,blank.ranges.pending));
      assert.ok(within(actual.overflow,blank.ranges.runoff));
      assert.ok(measured.ranges.pending.every(x=>x.equals(actual.lost)));
      assert.ok(measured.ranges.runoff.every(x=>x.equals(actual.overflow)));
      assert.ok(measured.ranges.intake.every(x=>x.equals(actual.inlet)));
      for(const intake of blank.ranges.intake){
        const {level,runoff}=observeRain(blank,intake,1);
        near(level,actual.available.number());
        near(runoff,intake.sub(blank.rise).number());
      }
      for(let j=0;j<=10;j++){
        const flow=observeRain(measured,actual.inlet,j/10);
        near(flow.level+flow.runoff,initial.add(actual.inlet.mul(j).div(10)).number());
        assert.ok(flow.level>=0&&flow.level<=capacity);
        if(flow.runoff>0)near(flow.level,capacity);
      }
    }
});

test("An empty pail is a measurement. A blank is not. Impossible totals retain their sign for the next investigation",()=>{
  const data={initial:2,capacity:10,end:10,area:2,depth:6};
  const r=rainEvidence(data),empty=rainEvidence({...data,spill:0});
  assert.equal(r.open,true);
  assert.equal(r.measured,null);
  assert.equal(empty.open,false);
  assert.equal(String(empty.measured),"0");
  assert.deepEqual(r.ranges.pending.map(String),["0","4"]);
  assert.deepEqual(empty.ranges.pending.map(String),["4","4"]);
  const bad=rainEvidence({...data,spill:4.5});
  assert.equal(bad.contradiction,true);
  assert.equal(bad.ranges,null);
  assert.equal(String(bad.rest),"-1/2");
  for(const change of [{initial:11},{initial:-1},{capacity:9},{area:0},{depth:-1},
      {end:1},{end:8,spill:1},{spill:-1},{spill:""}])assert.throws(()=>rainEvidence({...data,...change}));
  for(const t of [-1,1.001,NaN])assert.throws(()=>observeRain(empty,2,t));
  assert.throws(()=>observeRain(empty,-1,1));
});

test("Fifteen pieces of evidence distinguish a trace, a bound and a contradiction",()=>{
  const {pages,similar}=practiceBook(evidenceSheets());
  for(const {step,index} of pages){
    const {fields,idea,record:r}=step;
    const values=Object.fromEntries(fields.map(f=>[f.id,f.answer]));
    assert.ok(evaluate(fields,values).accepted);
    assert.equal(pages[similar(index)].step.idea,idea);
    for(const f of fields)for(const text of ["","1/0","3 mm","-3/7","3+5"])
      assert.notEqual(checkAnswer(f,text).state,"ok");
    if(idea==="full")assert.equal(r.open,true);
    if(idea==="later")assert.equal(values.extra,r.contradiction?"excess":r.rest.n?"short":"exact");
    if(idea==="stock")assert.equal(r.full,false);
    if(idea==="sample")assert.ok(step.ml.div(1000).div(step.reference).equals(r.depth));
  }
  const f=i=>pages[i].step.fields[0];
  assert.equal(checkAnswer(f(4),"0").state,"ok");
  assert.equal(checkAnswer(f(4),"").state,"empty");
  assert.match(checkAnswer(f(4),"2").message,/ersten Foto/);
  assert.match(checkAnswer(f(3),"8").message,/darüber hinaus/);
  assert.equal(checkAnswer(f(13),"−0,5").state,"ok");
  assert.equal(checkAnswer(f(13),"0,5").state,"retry");
});
