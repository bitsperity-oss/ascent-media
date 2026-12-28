import { test } from "node:test";
import assert from "node:assert/strict";
import { plane } from "../models/plane.js";
import { readingPath } from "../models/reading-path.js";

test("Reading a value in both directions · boundaries, nonzero origins and unequal scales",()=>{
  for(const square of [true,false]){
    const g=plane([-2,8],[6,42],[91,35,612,218],square);
    for(let i=-2;i<=8;i++)for(let j=6;j<=42;j+=3){
      const xy=[i,j],forward=readingPath(g,xy),backward=readingPath(g,xy,true);
      assert.deepEqual(forward(1).path,[g.point(i,6),g.point(i,j),g.point(-2,j)]);
      assert.deepEqual(backward(1).path,forward(1).path.reverse());
      for(let k=0;k<=100;k++){
        const a=forward(k/100),b=backward(1-k/100);
        assert.equal(a.arrived,k>=44);
        assert.equal(a.done,k===100);
        const [x,y]=a.path.at(-1),[u,v]=b.path.at(-1);
        assert.ok(Math.hypot(u-x,v-y)<1e-10);
        assert.ok(g.x(i)===x||g.y(j)===y);
      }
    }
    assert.throws(()=>readingPath(g,[2,0]),RangeError);
    assert.throws(()=>readingPath(g,[NaN,8]),RangeError);
  }
});
