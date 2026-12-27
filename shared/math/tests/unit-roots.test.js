import { unitRoots } from "../models/unit-roots.js";
import assert from "node:assert/strict";
import test from "node:test";

test("All and only the required evenly spaced directions return to the target",()=>{
  assert.deepEqual(unitRoots(4).angles.map(String),["0","90","180","270"]);
  assert.deepEqual(unitRoots(3,-180).angles.map(String),["60","180","300"]);
  assert.deepEqual(unitRoots(4,180).angles.map(String),["45","135","225","315"]);
  for(const n of [1,2,3,7,11,19,90])for(const a of [-90,0,45,300,720]){
    const roots=unitRoots(n,a);
    assert.equal(new Set(roots.angles.map(String)).size,n);
    for(const angle of roots.angles){
      assert.ok(angle.n>=0n&&angle.n<360n*angle.d);
      assert.ok(roots.has(angle));
      assert.ok(roots.has(angle.sub(360)));
      assert.equal(roots.has(angle.add(1)),false);
    }
    for(let k=0;k<360;k++)assert.equal(roots.has(k),roots.angles.some(q=>q.equals(k)));
  }
  assert.throws(()=>unitRoots(0));assert.throws(()=>unitRoots(4.5));
});
