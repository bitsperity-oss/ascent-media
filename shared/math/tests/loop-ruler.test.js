import {test} from "node:test";
import assert from "node:assert/strict";
import {distance} from "../models/plane.js";
import {loopRuler,commonFactors} from "../models/loop-ruler.js";
import {sharedUnit} from "../models/shared-unit.js";

const near=(x,y,e=.000001)=>assert.ok(Math.abs(x-y)<e,x+" ≠ "+y);
const product=xs=>xs.reduce((a,b)=>a*(b??1),1);

test("Unwrapping the loop keeps distance, direction, ticks, and only the intended seam",()=>{
  const length=648;
  const {n,counts:[first,second]}=sharedUnit([[5,12],[7,18]]);
  assert.equal(first-second,1);
  for(const u of [...Array.from({length:181},(_,i)=>i/180),1-1e-14]){
    const {sample}=loopRuler(length,u);
    near(distance(sample(0).point,sample(1).point),u===1?length:length*Math.sin((1-u)*Math.PI)/(Math.PI*(1-u)));
    if(u>0&&u<1)assert.ok(distance(sample(0).point,sample(1).point)>0);
    for(let i=0;i<36;i++){
      const t=i/n,{point,angle}=sample(t);
      const h=1e-6,[x,y]=sample(t+h).point;
      near((x-point[0])/h,length*Math.cos(angle),.003);
      near((y-point[1])/h,length*Math.sin(angle),.003);
      near(distance(sample(t,-24).point,sample(t,24).point),48);
      if(i%3===0)near(distance(point,sample((i/3)/12).point),0);
      if(i%2===0)near(distance(point,sample((i/2)/18).point),0);
    }
  }
  const tape=loopRuler(length,1);
  near(distance(tape.sample(5/12).point,tape.sample(7/18).point),18);
  assert.throws(()=>loopRuler(1,-1),RangeError);
  assert.throws(()=>loopRuler(3,0).sample(1,1),RangeError);
});

test("Every copy of a prime needed for one or both rows contributes once to the common denominator",()=>{
  assert.deepEqual(commonFactors(12,18),{n:36,items:[2,2,3,3],rows:[[2,2,3,null],[2,null,3,3]]});
  for(let a=1;a<=72;a++)for(let b=1;b<=72;b++){
    const {n,rows,items}=commonFactors(a,b);
    let first=a;while(first%b)first+=a;
    assert.equal(n,first);
    assert.deepEqual(rows.map(product),[a,b]);
    assert.equal(product(items),n);
    for(const [i,p] of items.entries())assert.ok(rows.some(row=>row[i]===p));
  }
});
