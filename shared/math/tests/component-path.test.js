import assert from "node:assert/strict";
import test from "node:test";
import { spaceFrame } from "../models/space-frame.js";
import { routeGap,componentPath } from "../models/component-path.js";

test("Überkreuzungen und verdeckte Zwischenschritte zeigen sich im projizierten Abstand",()=>{
  assert.equal(routeGap([[0,0],[1,1],[0,1],[1,0]]),0);
  assert.equal(routeGap([[0,0],[3,0],[0,0]]),0);
  assert.equal(routeGap([[0,0],[4,0],[4,2],[0,2]]),2);
  assert.equal(routeGap([[0,0],[3,4]]),5);
  assert.equal(routeGap([[0,0],[4,0],[4,3]]),2.4);
  assert.throws(()=>routeGap([[1,NaN],[0,1]]));
});
test("Der Weg des Leuchtkäfers behält beim Schwenk seine Reihenfolge und erreicht dasselbe Ziel",()=>{
  const pose=t=>spaceFrame({view:[67,50,626,302],box:[[0,5],[0,6],[0,5]],yaw:2.43+.17*t,pitch:.19});
  const views=Array.from({length:33},(_,i)=>pose(i/32));
  const A=[4,1,2],B=[2,5,5],path=componentPath(A,B,views);
  assert.deepEqual(path.order,[1,0,2]);
  assert.deepEqual(path.points,[A,[4,5,2],[2,5,2],B]);
  for(let i=0;i<=3000;i++){
    const t=i/3000,c=pose(t);
    const {point,progress}=path.at(t);
    assert.ok(routeGap(path.points.map(q=>c.project(q)))>72);
    // No horizontal leg hides along the projected x-axis.
    const o=c.project([0,0,0]);
    for(const q of path.points)assert.ok(c.project(q)[1]<o[1]-32);
    assert.ok(progress.filter(v=>v>0&&v<1).length<=1);
    assert.deepEqual(point,A.map((x,j)=>x+(B[j]-x)*progress[j]));
  }
  assert.deepEqual(componentPath(A,[4,1,5],views).order,[2]);
  assert.throws(()=>componentPath(A,A,views));
  assert.throws(()=>componentPath(A,B,[]));
  assert.throws(()=>path.at(2));
});
