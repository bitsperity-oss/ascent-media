import test from "node:test";
import assert from "node:assert/strict";
import { waterParcel,pipePath } from "../models/water-parcel.js";

test("the marked litre survives inlet, elbow and partial transfer into the vessel",()=>{
  const path=pipePath([[0,0],[6,0],[6,2]],4);
  const parcel=waterParcel(4,0,1,2);
  assert.deepEqual(path.span(2.5,3.5),[[5,0],[6,0],[6,1]]);
  for(let i=0;i<=55;i++){
    const r=parcel.at(i/10);
    assert.ok(Math.abs(r.inPipe+r.inTank-1)<1e-14);
    assert.ok(r.bottom>=0&&r.top<=r.level);
  }
  assert.equal(parcel.at(3).inTank,0);
  assert.equal(parcel.at(3.75).inTank,.75);
  assert.equal(parcel.at(4).level,6);
  assert.equal(parcel.at(5).bottom,1);
  assert.deepEqual(path.span(4,4),[]);
  assert.throws(()=>parcel.at(-1),RangeError);
  assert.throws(()=>path.point(4.1),RangeError);
  assert.throws(()=>waterParcel(4,3,5),RangeError);
});
