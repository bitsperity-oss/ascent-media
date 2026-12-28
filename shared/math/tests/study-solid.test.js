import test from "node:test";
import assert from "node:assert/strict";
import { cabinet,studySolid,roundProfile,faceSigns } from "../models/study-solid.js";
import { camera,dotProduct } from "../models/plane.js";
import { delta,faceArea } from "../models/hinges.js";

test("Bauteile im Dorf haben geschlossene Flächen, Kantenpaare und äußere Normalen",()=>{
  for(const [i,[v,e,f]] of [[8,12,6],[8,12,6],[6,9,5],[5,8,5]].entries()){
    const s=cabinet[i];
    assert.deepEqual([s.vertices.length,s.edges.length,s.panels.length],[v,e,f]);
    for(const edge of s.edges)assert.equal(edge.sides.length,2);
    for(const panel of s.panels){
      assert.ok(dotProduct(delta(panel.vertices[0],s.centre),panel.normal)>0);
      assert.ok(faceArea(panel.vertices)>0);
    }
    const c=camera({center:[0,0],scale:1,yaw:0,pitch:0});
    assert.ok(faceSigns(s,c).some(k=>k>0));
  }
  assert.throws(()=>studySolid(0,2,4,3),RangeError);
  assert.throws(()=>studySolid(6,2,2,3),RangeError);
});
test("Quader und Zylinder sind von vorn gleich breit und hoch, von oben unterschiedlich",()=>{
  const q=cabinet[1],z=cabinet[4];
  assert.deepEqual([q.w,q.h],[2*z.r,z.h]);
  assert.notEqual(q.d,2*z.r);
  const c=camera({center:[0,0],scale:1,yaw:0,pitch:0});
  assert.equal(new Set(q.vertices.map(v=>String(c.project(v)))).size,4);
  const p=roundProfile(z,0);
  assert.equal(p.depth,0);assert.equal(p.rise,q.h);
  assert.equal(roundProfile(z,Math.PI/2).depth,z.r);
});
test("Die Mantellinien im Kegelumriss gehen ohne Knick in den sichtbaren Rand über",()=>{
  const cone=cabinet[5];
  for(let i=0;i<=180;i++){
    const {r,depth:b,rise:h,tangent:t}=roundProfile(cone,Math.PI*i/360);
    if(t===null){assert.ok(h<=b);continue;}
    const X=r*Math.cos(t),Y=b*Math.sin(t);
    const dx=-r*Math.sin(t),dy=b*Math.cos(t);
    assert.ok(Math.abs(X*dy-(h+Y)*dx)<1e-9);
  }
});
