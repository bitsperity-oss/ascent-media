import test from "node:test";
import assert from "node:assert/strict";
import { expPath } from "../view/exp.js";
import { exponential } from "../models/exp.js";
import { plane } from "../models/plane.js";

test("Exponentials and their reflections respect the viewport, including shifts and decreasing branches",()=>{
  const g=plane([-6,6],[-6,6],[0,0,480,480],true);
  for(const a of [-3,2])for(const q of [.5,3]){
    for(const b of [-10,-2,0,3,11]){
      const f=exponential(a,q,b);
      const points=expPath(g,f),mirror=expPath(g,f,{inverse:true});
      assert.equal(points.length,mirror.length);
      for(const [i,[x,y]] of points.entries()){
        assert.ok(x>=-1e-8&&y>=-1e-8&&x<480.0001&&y<480.0001);
        assert.ok(Math.abs(x+mirror[i][1]-480)<1e-7);
        assert.ok(Math.abs(y+mirror[i][0]-480)<1e-7);
        const [u,v]=g.model(x,y);
        assert.ok(Math.abs(v-f.value(u))<1e-8);
      }
    }
  }
  assert.equal(expPath(g,exponential(1,2,6)).length,0);
  assert.equal(expPath(g,exponential(-1,2,-6)).length,0);
  assert.equal(expPath(g,exponential(1,2),{from:4}).length,0);
  assert.ok(expPath(g,exponential(1,2)).length>20);
});
