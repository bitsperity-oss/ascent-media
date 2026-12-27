import test from "node:test";
import assert from "node:assert/strict";
import { sketch,samePoint } from "../models/sketch.js";
import { incircle } from "../models/geometry.js";
import { circumcircle } from "../models/loci.js";
import { distance } from "../models/plane.js";

test("replay respects the metric, tangency, both mirror images and invalid steps",()=>{
  const base={A:[0,0],B:[70,0]};
  const intersect=[["radius","A",4],["radius","B",5],["cross",0,1]];
  const first=sketch(base,intersect,10);
  assert.notDeepEqual(first.points.C,first.points.D);
  for(const name of ["C","D"])assert.ok(Math.abs(distance(first.points[name],base.A)-40)<1e-8);
  assert.equal(Object.keys(sketch({...base,B:[90,0]},intersect,10).points).length,3);
  assert.throws(()=>sketch({...base,B:[100,0]},intersect,10),/Schnitt/);
  assert.throws(()=>sketch(base,[["line","A","A"]]),/verschiedene/);
  assert.throws(()=>sketch(base,[["line","A","B"],["cross",0,0]]),/verschiedene/);
});
test("feet give the same radius after moving the apex and reordering sides",()=>{
  const common=[["angle","C"],["angle","A"],["cross",1,0],
    ["foot","D","AB"],["foot","D","BC"],["foot","D","CA"],["circle","D","F"]];
  for(const C of [[5,3],[2,4],[12,3]]){
    const base={A:[0,0],B:[8,0],C};
    const data=sketch(base,common);
    const {center,radius}=incircle(...Object.values(base));
    assert.ok(samePoint(data.points.D,center));
    for(const k of ["E","F","G"])assert.ok(Math.abs(distance(center,data.points[k])-radius)<1e-8);
    assert.ok(Math.abs(data.curves[2].radius-radius)<1e-8);
    const out=sketch(base,[["mid","BC"],["mid","AB"],["cross",0,1],["mid","CA"],["cross",0,2]]);
    assert.ok(samePoint(out.points.D,circumcircle(...Object.values(base)).center));
    assert.equal(out.points.E,undefined);
  }
});
