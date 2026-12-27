import test from "node:test";
import assert from "node:assert/strict";
import { between,boundaries } from "../models/between.js";
import { schoolPolynomial } from "../models/polynomial.js";
import { islands } from "../models/islands.js";

test("Bounded area counts reverse contributions and even-order contacts",()=>{
  const x=schoolPolynomial("x"),sq=schoolPolynomial("x²"),zero=schoolPolynomial("0");
  const d=between(x,sq,-1,2,[1,0]);
  assert.deepEqual(d.parts.map(s=>String(s.signed)),["-5/6","1/6","-5/6"]);
  assert.deepEqual(boundaries(d).map(s=>s.top),[-1,1,-1]);
  assert.equal(String(d.area),"11/6");assert.equal(String(d.balance),"-3/2");
  assert.ok(between(x,zero,-1,2,[0]).area.mul(2).equals(5));
  assert.equal(String(between(x,sq,0,1,[0,1]).area),"1/6");
  assert.equal(String(between(x,x,-1,2,[]).area),"0");
  const touch=between(sq,zero,-1,1,[0]);
  assert.deepEqual(touch.parts.map(s=>s.top),[1,1]);
  assert.equal(touch.roots[0].change,false);
  assert.throws(()=>between(x,sq,-1,2,[0]));
  assert.throws(()=>between(x,x,-1,2,[0]));
  assert.throws(()=>between(x,sq,2,-1,[0,1]));
});
test("River grips invert the actual curves and areas persist through a tangency",()=>{
  for(let i=-45;i<=30;i++)for(let j=-30;j<=45;j++){
    const a=i/20,b=j/20,w=islands(a,b);
    assert.ok(Math.abs(w.read(-1,1,w.f(-1))-a)<1e-12);
    assert.ok(Math.abs(w.read(1,-1,w.g(1))-b)<1e-12);
    assert.equal(w.parts.length,1+Number(i<=j)+Number(i<j));
    for(const x of w.cuts)assert.ok(Math.abs(w.f(x)-w.g(x))<1e-12);
    for(const q of w.parts)assert.equal(Math.sign(q.signed),q.top);
    const d=b-a;
    const negative=d<=0?0:4/3*d*Math.sqrt(d)*(1-d/45);
    assert.ok(Math.abs(w.balance-(7.2-4*d))<1e-11);
    assert.ok(Math.abs(w.area-w.balance-2*negative)<1e-11);
  }
  assert.ok(islands(-.9,.9).area>6);
});
