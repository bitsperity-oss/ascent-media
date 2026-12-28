import test from "node:test";
import assert from "node:assert/strict";
import { cloudPath,scatter } from "../core/cloud-path.js";
import { seedBundles,column,row } from "../models/seed-bundles.js";
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+" statt "+y);

test("Multi-stop transport keeps identity and reverses the whole route, including the lift",()=>{
  const layouts=[[[0,0],[4,0],[11,2]],[[13,3],[2,1],[6,2]],[[7,4],[14,2],[4,3]]];
  const a=cloudPath(layouts,{lift:2});
  assert.deepEqual(a.point(2,.5),[12,.5]);
  assert.deepEqual(a.point(1,1),[6,2]);
  assert.deepEqual(a.point(0,2),[4,3]);
  const b=cloudPath(layouts.slice().reverse(),{lift:2});
  for(const [i,j] of [2,0,1].entries())for(let s=0;s<=32;s++){
    a.point(i,s/16).forEach((x,d)=>near(x,b.point(j,2-s/16)[d]));
  }
  const [u,v]=a.pair,[x,y]=a.point(u,a.at),[xx,yy]=a.point(v,a.at);
  near(a.distance,Math.hypot(x-xx,y-yy));
  layouts[0][0][0]=42;
  assert.deepEqual(a.point(0,-1),[0,0]);
  const one=cloudPath([[[0,4]],[[6,0]]],{lift:2});
  near(one.bounds.top,-.5);
  near(one.radius(10,{gap:.5,swell:2,frame:[-4,-3,10,8]}),1);
  assert.throws(()=>one.point(0,NaN));
  assert.throws(()=>one.radius(1,{swell:.7}));
  assert.throws(()=>one.radius(5,{frame:[0,0,2]}));
  assert.throws(()=>cloudPath([[[0,2]]]));
  assert.throws(()=>cloudPath([[[0,2]],[]]));
  assert.throws(()=>cloudPath([[[0,2]],[[1,2]]],{lift:-1}));
  assert.deepEqual(scatter(13,[1,5,4,8]),scatter(15,[1,5,4,8]).slice(0,13));
  assert.throws(()=>scatter(1,[0,0,-1,2]));
});

test("Every bean stays visible. Combining pairs of fives produces the exact tens and remainder",()=>{
  for(let n=1;n<=40;n++){
    const {path,reading,radius}=seedBundles(n);
    assert.ok(radius>24);
    assert.equal(path.count,n);
    assert.ok(2*radius*1.04+3<=path.distance+1e-8);
    for(const k of [1,2]){
      const unit=5*k,{full,rest}=reading(unit);
      assert.equal(full*unit+rest,n);
      assert.ok(rest>=0&&rest<unit);
      const groups=Array(40/unit).fill(0);
      for(let i=0;i<n;i++){
        const [x,y]=path.point(i,k);
        const j=Math.round((x-column(0))/206),r=+(y>250);
        assert.ok(Math.abs(x-column(j))<=50&&Math.abs(y-row(r,k-1))<=50);
        groups[k===1?2*j+r:j]++;
        near(path.point(i,1)[0]-path.point(i,2)[0],Math.round((x-column(j))/46)*5);
      }
      assert.deepEqual(groups,groups.map((_,j)=>Math.min(unit,Math.max(0,n-unit*j))));
    }
    assert.throws(()=>reading(3));
  }
  assert.throws(()=>seedBundles(41));
});
