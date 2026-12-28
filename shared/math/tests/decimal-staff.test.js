import {test} from "node:test";
import assert from "node:assert/strict";
import {decimalStaff} from "../models/decimal-staff.js";
import {decimalDivision} from "../models/decimal-division.js";

test("Every inner tick and the spacing of the exact marks match division, including repeated prime factors",()=>{
  for(let d=1;d<=140;d++){
    const scale=decimalStaff(d);
    let count=0;
    assert.equal(scale.fits(0),false);
    assert.equal(scale.fits(d),false);
    for(let n=1;n<d;n++){
      const digits=decimalDivision(n,d);
      assert.equal(scale.fits(n),!digits.period);
      if(!scale.fits(n))continue;
      count++;
      const mark=scale.mark(count);
      assert.equal(mark.n,n);
      assert.ok(mark.finite);
      assert.equal(mark.end.text,"0,"+digits.prefix);
    }
    assert.equal(count,scale.count);
    assert.throws(()=>scale.mark(0));
    assert.throws(()=>scale.mark(count+1));
  }
});

test("The exact marks of the pupil's scale can coincide despite different subdivisions",()=>{
  const answers=[];
  for(let d=6;d<=50;d++){
    const scale=decimalStaff(d);
    if(scale.count!==3)continue;
    answers.push(d);
    assert.deepEqual([1,2,3].map(i=>scale.mark(i).end.text),["0,25","0,5","0,75"]);
  }
  assert.deepEqual(answers,[12,28,36,44]);
  assert.equal(decimalStaff(18).step,9);
  assert.equal(decimalStaff(30).step,3);
  assert.equal(decimalStaff(105).step,21);
  assert.equal(decimalStaff(9999999).count,0);
});
