import test from "node:test";
import assert from "node:assert/strict";
import { spaceFrame,basis,delta3,scale3,add3,move3,shadow3,corners3 } from "../models/space-frame.js";

const close=(a,b)=>assert.ok(Math.hypot(...delta3(a,b))<1e-9);
test("Each draggable plane inverts its own drawing, never an edge-on plane",()=>{
  for(const oblique of [true,false])for(const yaw of [-1.22,.3,2.4,2.9])for(const pitch of [-.6,.01,.64]){
    const f=spaceFrame({oblique,yaw,pitch,box:[[-2,5],[1,8],[-1,4]]});
    for(const a of [...corners3(f.box),[.25,2,0],[1,5,3.8]]){
      const p=f.project(a);
      assert.ok(p[0]>=59.999&&p[0]<=700.001&&p[1]>=42.999&&p[1]<=354.001);
      close(p,f.project(move3(a,f.normal,4)));
      for(let j=0;j<3;j++){
        close(a,f.coords(p,j,a[j]));
        const q=shadow3(a,j);
        close(q,f.coords(f.project(q),j));
        close(add3(q,scale3(basis[j],a[j])),a);
      }
    }
  }
  assert.equal(spaceFrame({yaw:0}).coords([0,0],0),null);
  assert.equal(spaceFrame({pitch:0}).coords([0,0],2),null);
});
test("Oblique school drawing compresses a depth of two to one at 45 degrees",()=>{
  const c=spaceFrame({oblique:true,unit:10});
  close(c.directions[1],[10,0]);
  close(c.directions[2],[0,-10]);
  close(c.directions[0],[-5*Math.SQRT1_2,5*Math.SQRT1_2]);
});
