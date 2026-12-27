import test from "node:test";
import assert from "node:assert/strict";
import { productChange } from "../models/product-change.js";
import { Fraction as Q } from "../core/numbers.js";

test("Product change keeps the corner including for signed increments",()=>{
  for(const a of [-4,0,2])for(const b of [-3,0,3])for(const d of [-2,1])for(const e of [0,.5,-3]){
    const f=productChange(a,b,d,e);
    assert.ok(f.parts.reduce((x,y)=>x.add(y)).equals(f.change));
    assert.ok(f.change.equals(Q.decimal((a+d)*(b+e)-a*b)));
  }
  const h=new Q(-1,10),s=productChange(6,4,h.mul(2),h);
  assert.deepEqual(s.per(h).parts.map(String),["8","6","-1/5"]);
  assert.equal(s.per(h).total.toString(),"69/5");
  assert.throws(()=>s.per(0));
});
