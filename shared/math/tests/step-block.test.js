import test from "node:test";
import assert from "node:assert/strict";
import { stepBlock } from "../models/step-block.js";
import { camera,distance,dotProduct } from "../models/plane.js";

test("Innere Naht fehlt zweimal an der Oberfläche, aber kein Würfel am Volumen",()=>{
  for(const [size,v,o] of [[[2,2,2],32,68],[[4,2,1],32,64],[[4,3,2],48,80]]){
    const block=stepBlock([4,3,2],size);
    assert.deepEqual([block.model.volume,block.model.area],[v,o]);
    const [a,b,c]=size;
    assert.equal(block.model.area,52+2*(a*b+b*c+a*c)-2*block.contact);
  }
  assert.throws(()=>stepBlock([4,3,2],[5,1,1]),RangeError);
});
test("Die Vierteldrehung lässt die gemeinsame Kante fest und erhält alle Abstände",()=>{
  const b=stepBlock([4,3,2],[2,2,2]),c=camera({center:[380,200],scale:1,yaw:.77,pitch:.42});
  b.patch.forEach(([x,y,z])=>assert.deepEqual(b.hinge(0).move([x,y,z]),[x,y,2]));
  for(let i=0;i<=72;i++){
    const {move,frame}=b.hinge(i/72),cam=frame(c);
    assert.deepEqual(move([0,2,0]),[0,2,2]);
    for(const a of b.patch)for(const d of [...b.patch,[2,2,2]]){
      assert.ok(Math.abs(distance(move(a),move(d))-distance(a,d))<1e-10);
      assert.ok(Math.abs(cam.depth(a)-cam.depth([0,0,0])-dotProduct(cam.normal,a))<1e-8);
      assert.ok(move(d)[2]>=2);
    }
  }
  assert.ok(b.hinge(1).frame(c).normal[2]<0);
});
