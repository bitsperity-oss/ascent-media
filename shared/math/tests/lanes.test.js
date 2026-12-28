import test from "node:test";
import assert from "node:assert/strict";
import { lanes,rankPaths,rowPass } from "../core/lanes.js";

test("a sheared dice table preserves all identities, sizes and endpoints in either direction",()=>{
  const pairs=Array.from({length:36},(_,i)=>[Math.floor(i/6),i%6]);
  const start=pairs.map(([r,c])=>[116.5+53*c,87.5+53*r]);
  const end=pairs.map(([r,c])=>[70+62*(r+c),292-38*(Math.min(5,r+c)-r)]);
  const path=lanes(start,end,{extent:[51,38],delay:.4});
  for(let k=250;k>=0;k--){
    const t=k/125,now=pairs.map((_,i)=>path(i,t));
    if(k===250)assert.deepEqual(now,end);
    if(k===0)assert.deepEqual(now,start);
    for(const [i,[x,y]] of now.entries())for(const [u,v] of now.slice(i+1)){
      assert.ok(Math.abs(x-u)>=51||Math.abs(y-v)>=(t<=1?51:37));
    }
  }
  const reverse=lanes(end,start,{first:"y",extent:[51,38]});
  assert.deepEqual(end.map((_,i)=>reverse(i,2)),start);
});

test("row exchanges keep the two full strips apart and stay inside their table",()=>{
  for(const distance of [1,2,5,12]){
    for(let i=0;i<=2000;i++){
      const t=i/2000;
      const {scale,shift,travel,vacate}=rowPass(t);
      const back=rowPass(1-t);
      assert.ok(Math.abs(travel+back.travel-1)<1e-12);
      assert.ok(Math.abs(scale-back.scale)<1e-12&&Math.abs(shift-back.shift)<1e-12);
      assert.ok(scale>0&&shift>=0&&shift+scale/2<=.5);
      assert.ok(2*shift-scale>.039||Math.abs(1-2*travel)*distance-.88*scale>.11);
      if(travel>0&&travel<1)assert.equal(vacate,1);
      if(t===0||t===1)assert.deepEqual({scale,shift,travel,vacate},{scale:1,shift:0,travel:t,vacate:0});
    }
  }
  assert.throws(()=>rowPass(NaN),RangeError);
});

test("reject crossing lanes before a scene can start",()=>{
  const options={extent:[1,1]};
  const a=[[0,0],[1,0]];
  assert.throws(()=>lanes(a,a.toReversed(),options),/Reihenfolge/);
  assert.throws(()=>lanes([[0,0],[1,.5]],a,options),/zwischen/);
  assert.throws(()=>lanes(a,a,{...options,delay:1}),RangeError);
  assert.throws(()=>lanes(a,[[1,NaN],[2,1]],options),RangeError);
});

test("stable sorting in view, even with repeated measurements and reverse seeks",()=>{
  const cases=[[4,5,4,3,5,4,3,4],[6,2,8,1,6,3,2,5],[1],[2,2,2],[5,4,3,2,1],[1,3,2,4,5]];
  for(const a of cases){
    const path=rankPaths(a);
    const ids=a.map((_,i)=>i);
    for(const i of ids)assert.deepEqual(path(i,0),[i,0]);
    assert.deepEqual(ids.toSorted((i,j)=>path(i,1)[0]-path(j,1)[0]),ids.toSorted((i,j)=>a[i]-a[j]));
    for(let k=143;k>=0;k--){
      const points=ids.map(i=>path(i,k/143));
      for(const [i,[x,y]] of points.entries())for(const [u,v] of points.slice(i+1)){
        assert.ok(Math.hypot(x-u,y-v)>=1-1e-10);
      }
    }
  }
});
