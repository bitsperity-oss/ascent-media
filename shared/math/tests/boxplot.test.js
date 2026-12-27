import test from "node:test";
import assert from "node:assert/strict";
import { boxplot,dots } from "../models/boxplot.js";
test("Medians of sorted halves with odd, even, tied and fractional data",()=>{
  const values=[5,6,6,8,2,1,3,2],b=boxplot(values);
  assert.deepEqual(b.marks,[1,2,4,6,8]);
  assert.equal(values[0],5);
  assert.deepEqual(boxplot([0,2,4,8,9]).marks,[0,1,4,8.5,9]);
  assert.deepEqual(boxplot([1,1]).marks,[1,1,1,1,1]);
  assert.equal(boxplot([9,10,10,11,13,14,14,15]).iqr,4);
  assert.deepEqual(dots([4,3,4,4]).map(d=>d.row),[0,0,1,2]);
  assert.throws(()=>boxplot([1]),RangeError);
});
test("Range ends and adjacent-value whiskers differ for flagged observations only",()=>{
  for(const x of [8,12,28]){
    const a=[1,2,2,3,5,6,6,x],b=boxplot(a),c=boxplot(a,{whiskers:"adjacent"});
    assert.equal(b.high,12);
    assert.deepEqual(b.marks,[1,2,4,6,x]);
    assert.deepEqual(b.outliers,x>12?[28]:[]);
    assert.equal(c.right,x>12?6:x);
  }
  const b=boxplot([-11,2,2,2,2,2,9],{whiskers:"adjacent"});
  assert.deepEqual(b.outliers,[-11,9]);
  assert.equal(b.left,2);
  assert.equal(b.right,2);
});
