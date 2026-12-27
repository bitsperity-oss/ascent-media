import assert from "node:assert/strict";
import { test } from "node:test";
import { geodesic } from "../models/geodesic.js";
import { dotProduct } from "../models/plane.js";

test("regular refinements fill the sphere radially and squeeze the surface without substituting r for any height",()=>{
  for(const r of [1,3]){
    let before=0;
    for(let i=0;i<=4;i++){
      const g=geodesic(i,r),edges=new Map();
      assert.equal(g.faces.length,8*4**i);
      assert.ok(g.min>before&&g.max<r);before=g.min;
      assert.ok(g.min*g.area/3<=g.volume+1e-8&&g.area*r/3>g.volume);
      assert.ok(g.volume<=4*Math.PI*r**3/3&&g.volume>=4*Math.PI*g.min**3/3);
      assert.ok(g.area<4*Math.PI*r*r);
      for(const {vertices,normal,h} of g.faces)for(const [j,q] of vertices.entries()){
        assert.ok(Math.abs(Math.hypot(...q)-r)<1e-10);
        assert.ok(Math.abs(dotProduct(q,normal)-h)<1e-10);
        const key=[q.join(),vertices[(j+1)%3].join()].sort().join("|");
        edges.set(key,1+(edges.get(key)??0));
      }
      assert.ok([...edges.values()].every(n=>n===2));
    }
  }
  assert.throws(()=>geodesic(6),RangeError);
});
