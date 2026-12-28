import test from "node:test";
import assert from "node:assert/strict";
import { random } from "../core/numbers.js";
import { matchClouds } from "../core/transport.js";
import { portions } from "../models/portions.js";

function optimum(a,b){
  const used=new Set();
  let best=Infinity;
  function branch(i,total){
    if(i===a.length){best=Math.min(best,total);return;}
    const [x,y]=a[i];
    for(const [j,[u,v]] of b.entries()){
      if(used.has(j))continue;
      used.add(j);
      branch(i+1,total+(x-u)**2+(y-v)**2);
      used.delete(j);
    }
  }
  branch(0,0);
  return best;
}
const separation=([x,y],[u,v])=>Math.hypot(u-x,v-y);

test("Two interchangeable clouds · exact optimum against all permutations up to eight",()=>{
  const rng=random(826);
  for(let n=1;n<=8;n++){
    const points=()=>Array.from({length:n},()=>[Math.floor(rng()*21)-10,Math.floor(rng()*21)-10]);
    for(let trial=0;trial<5;trial++){
      const a=points(),b=points();
      const f=matchClouds(a,b);
      assert.equal(new Set(f.order).size,n);
      assert.equal(f.cost,optimum(a,b));
      for(const [i,j] of f.order.entries()){
        assert.deepEqual(f.point(i,0),a[i]);
        assert.deepEqual(f.point(i,1),b[j]);
        for(let k=0;k<i;k++){
          const [x,y]=a[k],[u,v]=b[f.order[k]];
          assert.ok((x-a[i][0])*(u-b[j][0])+(y-a[i][1])*(v-b[j][1])>=0);
        }
      }
      if(n===1){assert.equal(f.distance,Infinity);continue;}
      const [i,j]=f.pair;
      assert.ok(Math.abs(separation(f.point(i,f.at),f.point(j,f.at))-f.distance)<1e-10);
      for(let k=0;k<=20;k++)for(let r=1;r<n;r++)for(let l=0;l<r;l++)
        assert.ok(separation(f.point(l,k/20),f.point(r,k/20))>=f.distance-1e-10);
    }
  }
});

test("Closest point in mid-air · ties, repeated points, random access, frozen targets",()=>{
  const a=[[0,-2],[0,2]],b=[[-2,0],[2,0]];
  const f=matchClouds(a,b);
  assert.deepEqual(f.order,[0,1]);
  assert.equal(f.at,.5);
  assert.equal(f.distance,Math.SQRT2*2);
  a[0][0]=42;b[1][1]=100;
  const p=f.point(0,.5);p[1]=100;
  assert.deepEqual(f.point(0,.5),[-1,-1]);
  assert.deepEqual(f.point(1,1.3),[2,0]);
  assert.deepEqual(f.point(0,-1),[0,-2]);
  assert.equal(matchClouds([[0,0],[0,0]],b).distance,0);
  assert.throws(()=>matchClouds([],[]),RangeError);
  assert.throws(()=>matchClouds(a,[[0,0]]),RangeError);
  assert.throws(()=>matchClouds(a,[[0,NaN],[0,0]]),RangeError);
  assert.throws(()=>matchClouds(a,Array(2)),RangeError);
  assert.throws(()=>f.point(2,.5),RangeError);
  assert.throws(()=>f.point(1,NaN),RangeError);
});

test("Equal portions · every nut has a place and clear continuous travel, including incomplete trays",()=>{
  for(let unit=2;unit<=8;unit++)for(let count=1;count<=unit*10;count++){
    const {motion,boxes,r,rest,groups}=portions(count,unit);
    assert.equal(groups*unit+rest,count);
    assert.ok(0<=rest&&rest<unit);
    assert.equal(boxes.filter(b=>b.full).length,groups);
    assert.ok(motion.distance>r*2&&r>8);
    const quantities=boxes.map(()=>0);
    for(let i=0;i<count;i++){
      const [x,y]=motion.point(i,0);
      assert.ok(x-r>0&&x+r<760&&y-r>0&&y+r<290);
      const [u,v]=motion.point(i,1);
      const j=boxes.findIndex(b=>u-r>=b.x+10&&u+r<=b.x+b.w-10&&v-r>=b.y+10&&v+r<=b.y+b.h-10);
      assert.ok(j>=0);
      quantities[j]++;
    }
    assert.deepEqual(quantities,boxes.map(b=>b.count));
  }
  for(const [n,k] of [[0,2],[5,1],[9,9],[26,2],[5.3,4]])assert.throws(()=>portions(n,k),RangeError);
});
