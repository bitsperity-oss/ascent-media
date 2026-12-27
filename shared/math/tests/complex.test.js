import assert from "node:assert/strict";
import test from "node:test";
import { complex } from "../models/complex.js";
import { quarterTurn,turnOrbit } from "../models/turn-orbit.js";
import { complexPlane } from "../view/complex-plane.js";

const i=complex(0,1),z=complex(2,1),w=complex(1,1);
test("The real line is embedded as a subfield and i acts by a quarter turn",()=>{
  assert.ok(complex(3).mul(-5).add(1).div(3).equals("-14/3"));
  assert.ok(i.pow(2).equals(-1));
  assert.deepEqual(z.add(w).point,[3,2]);
  assert.deepEqual(z.mul(w).point,[1,3]);
  assert.equal(w.modulus,Math.SQRT2);
  assert.equal(w.angle,Math.PI/4);
  assert.equal(complex(-1).angle,Math.PI);
  assert.equal(complex(0).angle,null);
  assert.ok(complex(0).pow(2).zero);
  assert.throws(()=>complex(0).pow(0));
  assert.throws(()=>complex(0).pow(-1));
  assert.throws(()=>i.pow(1.2));
  assert.throws(()=>i.div(0));
  for(let n=-12;n<=12;n++){
    assert.deepEqual(i.pow(n).mul(z).point,quarterTurn(z.point,n));
    assert.deepEqual(i.pow(n).mul(complex(0)).point,[0,0]);
  }
});
test("Products and sums agree with exact pair arithmetic, including denominators",()=>{
  for(const a of [complex(0),i,complex("2/7","-5/11"),w,z,complex("-4/3","2/5")]){
    assert.ok(a.mul(a.conj()).equals(a.norm2));
    assert.ok(a.add(a.conj()).equals(a.re.mul(2)));
    if(!a.zero)assert.ok(a.pow(-3).mul(a.pow(3)).equals(1));
    for(const b of [i,z,w,complex("-1/4","-4/7")]){
      assert.ok(a.mul(b).div(b).equals(a));
      assert.ok(a.mul(b).equals(b.mul(a)));
      assert.ok(a.mul(b).norm2.equals(a.norm2.mul(b.norm2)));
      assert.ok(a.mul(b.add(z)).equals(a.mul(b).add(a.mul(z))));
      assert.ok(a.mul(b).mul(z).equals(a.mul(b.mul(z))));
    }
  }
});
test("The animated orbit agrees with integer powers on both sides of the real axis",()=>{
  for(const a of [-135,-45,45,135]){
    const b=complex(Math.sign(Math.cos(a*Math.PI/180)),Math.sign(a));
    const orbit=turnOrbit(z.point,a,b.modulus);
    for(let n=0;n<16;n++){
      const v=b.pow(n).mul(z).point;
      assert.ok(Math.hypot(...orbit.at(n).map((x,j)=>x-v[j]))<1e-10);
    }
  }
  for(const s of [complex(1),i,complex(-1),i.mul(-1)])assert.ok(s.pow(4).equals(1));
});
test("A positive angular turn maps right to up in the same frame as the draggable handles",()=>{
  const g=complexPlane({center:[230,210],unit:46});
  assert.deepEqual(g.polar(2,Math.PI/2),[230,118]);
  assert.deepEqual(g.at(w),[276,164]);
  assert.deepEqual(g.snap(...g.at(z)),[2,1]);
  assert.deepEqual(g.snap(...g.at(z.mul(i))),[-1,2]);
});
