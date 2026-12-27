import test from "node:test";
import assert from "node:assert/strict";
import { decision,criticalCounts,fromShare } from "../models/binomial-test.js";
import { binomialLaw } from "../models/bernoulli.js";
import { rational } from "../models/triple.js";

const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-12,[x,y].join(" ≠ "));
test("Each critical region respects its own exact budget and certifies the neighbor",()=>{
  for(const n of [1,5,10,20,30])for(const p of [0,.16,.5,.8,1]){
    const law=binomialLaw(n,p);
    for(const side of ["left","right","both"]){
      const t=criticalCounts(law,.05,side);
      assert.ok(t.risks.reject.sub(t.level).n<=0n);
      for(const q of [t.risks.lower,t.risks.upper])assert.ok(q.sub(t.budget).n<=0n);
      for(const q of [t.nextLeft,t.nextRight])if(q)assert.ok(q.sub(t.budget).n>0n);
      for(let k=0;k<=n;k++)assert.equal(t.rejects(k),t.pValue(k).sub(t.level).n<=0n);
      near(t.risks.reject.number(),t.at(p).reject);
      near(t.risks.keep.number(),t.at(p).keep);
    }
  }
  assert.equal(criticalCounts(binomialLaw(5,.5),"1/32").right,5);
  assert.equal(criticalCounts(binomialLaw(5,.5),"1/32","left").left,0);
  assert.equal(criticalCounts(binomialLaw(5,.5),"1/33").right,6);
});
test("Actual risk, nominal level and p-value at the observation are separate",()=>{
  const law=binomialLaw(20,.5),a=criticalCounts(law),b=criticalCounts(law,.05,"both");
  assert.deepEqual([a.right,b.left,b.right],[15,5,15]);
  assert.ok(a.risks.reject.equals(rational("21700/1048576")));
  near(a.nextRight.number(),.057659149169921875);
  assert.ok(b.risks.reject.equals(a.risks.reject.mul(2)));
  near(a.pValue(16).number(),.005908966064453125);
  assert.ok(b.pValue(16).equals(a.pValue(16).mul(2)));
  assert.ok(b.pValue(4).equals(b.pValue(16)));
  assert.ok(b.pValue(10).equals(1));
  assert.equal(b.rejects(15),true);assert.equal(b.rejects(6),false);
  const c=criticalCounts(binomialLaw(5,.5),.05,"both");
  assert.deepEqual([c.left,c.right],[-1,6]);
  assert.ok(c.pValue(5).equals(rational("1/16")));
  const d=criticalCounts(binomialLaw(30,.8));
  assert.equal(d.right,28);near(d.risks.reject.number(),.04417898515199701);
  near(d.pValue(27).number(),.12271080639416332);
  const e=decision(10,{right:9});
  assert.ok(e.exact(binomialLaw(10,.5)).reject.equals(rational("11/1024")));
});
test("Compare both risks for a fixed share. A higher right boundary decreases power.",()=>{
  const a=fromShare(20,.6),b=fromShare(100,.6);
  assert.deepEqual([a.right,b.right,fromShare(21,.6).right],[12,60,13]);
  near(a.exact(binomialLaw(20,.5)).reject.number(),.25172233581542963);
  near(b.exact(binomialLaw(100,.5)).reject.number(),.02844396682049);
  near(a.exact(binomialLaw(20,.7)).keep.number(),.1133314628769785);
  near(b.exact(binomialLaw(100,.7)).keep.number(),.012498407166438229);
  const t=decision(20,{right:13});
  for(let i=0;i<100;i++){
    const p=i/100,q=(i+1)/100;
    assert.ok(a.at(p).reject<=a.at(q).reject+2e-15);
    assert.ok(a.at(p).keep<=t.at(p).keep+2e-15);
  }
  for(const q of [-1,0,1,1.2])assert.throws(()=>criticalCounts(binomialLaw(2,.5),q));
  assert.throws(()=>decision(10,{left:6,right:6}));
  assert.throws(()=>fromShare(10,1.1));assert.throws(()=>decision(1).rejects(2));
  assert.throws(()=>decision(5).exact(binomialLaw(3,.8)));
  assert.throws(()=>decision(20).at(-.2));
});
