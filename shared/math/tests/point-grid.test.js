import test from "node:test";
import assert from "node:assert/strict";
import { pointGrid } from "../models/point-grid.js";
import { plane } from "../models/plane.js";
import { figurePoint } from "../stage/stroke.js";

test("the same 4225 quarter-litre positions on paper and in a panned, letterboxed close-up",()=>{
  const g=plane([0,16],[0,16],[62,50,304,304],true);
  const {hit,shift}=pointGrid(g,.25);
  const boxes=[[280,148,18,4],[1140,600,-258,71],[690,413,-3.25,-44.5],[3060,1600,-671,-480]];
  for(let i=0;i<=64;i++)for(let j=0;j<=64;j++){
    const q=[i/4,j/4],[x,y]=g.point(...q);
    assert.deepEqual(shift([0,0],i,j),q);
    for(const [width,height,left,top] of boxes){
      const k=Math.min(width/760,height/400);
      const event={clientX:left+width/2+(x-380)*k,clientY:top+height/2+(y-200)*k};
      const tapped=hit(figurePoint({width,height,left,top},event));
      assert.deepEqual(tapped,q);
    }
  }
});

test("nudging uses exact decimal stops from the origin and never leaves the visible grid",()=>{
  const g=plane([-2.4,2.4],[-1.85,3.98],[0,0,600,300]);
  const {nearest,shift,hit}=pointGrid(g,.1);
  let q=nearest([-2.4,-5]);
  assert.deepEqual(q,[-2.4,-1.8]);
  for(let i=0;i<60;i++){
    q=shift(q,1,1);
    assert.deepEqual(q,[Math.min(i-23,24)/10,Math.min(i-17,39)/10]);
  }
  assert.deepEqual(hit(g.point(2.4,3.98)),[2.4,3.9]);
  assert.equal(hit(g.point(2.48,2)),undefined);
  assert.equal(hit(),undefined);
  assert.equal(hit([Infinity,NaN]),undefined);
  const half=pointGrid(g,.5);
  assert.deepEqual(half.hit(g.point(-2.4,-1.85)),[-2,-1.5]);
  assert.deepEqual(half.shift([0,0],-1,1),[-.5,.5]);
  assert.deepEqual(half.nearest([-.1,-.1]),[0,0]);
  assert.throws(()=>shift([0,0],.5,0),RangeError);
  for(const step of [0,-1,Infinity,1e-10,1/3,1e20,1e22])assert.throws(()=>pointGrid(g,step),RangeError);
  assert.throws(()=>pointGrid(plane([.1,.2],[-1,1],[0,0,1,1])),RangeError);
});
