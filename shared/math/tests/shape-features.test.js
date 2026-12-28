import test from "node:test";
import assert from "node:assert/strict";
import { rotate,reflect,rad,foot } from "../models/geometry.js";
import { regular } from "../models/polygon.js";
import { features } from "../models/shape-features.js";

test("Dreiecke werden nach zwei Fragen eingeordnet",()=>{
  for(const d of [0,40,90,178,225]){
    const f=rotate([1,-3],rad(d));
    const a=features(regular([0,0],6,3).map(f));
    assert.ok(a.equilateral&&a.isosceles&&a.kind==="acute");
    const b=features([[0,0],[6,0],[0,6]].map(f));
    assert.ok(b.isosceles&&!b.equilateral&&b.kind==="right");
    const c=features([[0,0],[4,0],[6,3]].map(f));
    assert.ok(!c.isosceles&&c.kind==="obtuse");
  }
  assert.deepEqual(foot([6,3],[0,0],[4,0]),[6,0]);
  assert.throws(()=>features([[0,0],[3,0],[5,0]]),RangeError);
});
test("Haus der Vierecke · einschließlich aller Sonderfälle bei Spiegelung und Drehung",()=>{
  const keys=["trapezoid","parallelogram","kite","rhombus","rectangle","square"];
  const examples=[
    [[[0,0],[3,0],[4,3],[0,3]],"100000"],
    [[[0,0],[4,0],[6,2],[2,2]],"110000"],
    [[[0,0],[2,1],[0,5],[-2,1]],"001000"],
    [[[0,0],[3,2],[0,4],[-3,2]],"111100"],
    [[[0,0],[4,0],[4,2],[0,2]],"110010"],
    [regular([3,-6],3,4),"111111"]
  ];
  for(const [pts,answer] of examples)for(let i=0;i<4;i++){
    const cycle=pts.slice(i).concat(pts.slice(0,i));
    for(const f of [v=>v,reflect([1,0],[3,4]),rotate([1,0],rad(52))]){
      const r=features(cycle.map(f));
      assert.equal(keys.map(k=>+r[k]).join(""),answer);
    }
  }
  assert.throws(()=>features([[0,0],[2,1],[0,2],[2,0]]),RangeError);
});
