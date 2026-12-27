import test from "node:test";
import assert from "node:assert/strict";
import { entries,transposed,imageOf,multiplication,matrixProduct,matrixPower,identity,inversion,determinant2 } from "../models/rational-matrix.js";
import { exchange } from "../models/exchange.js";
const text=A=>A.map(row=>row.map(String));

test("row times column retains every summand for rectangular products",()=>{
  const A=[[2,-1,1],[0,2,"1/3"]],B=[[3,1],[5,4],[3,-3]];
  const q=multiplication(A,B);
  assert.deepEqual(text(q.result),[["4","-5"],["11","7"]]);
  assert.deepEqual(q.parts[0][1].map(String),["2","-4","-3"]);
  assert.deepEqual(transposed(q.result),matrixProduct(transposed(B),transposed(A)));
  assert.throws(()=>matrixProduct(A,A),RangeError);
  assert.throws(()=>entries([[1],[1,2]]),RangeError);
  assert.throws(()=>matrixPower(A,2),RangeError);
  assert.throws(()=>matrixPower([[1]],-.5),RangeError);
});
test("invert by exact Gauss columns including pivot swaps and rank defects",()=>{
  for(const A of [[[2]],[[0,2],[4,2]],[[2,3,7],[1,0,9],[8,7,-4]]]){
    const {inverse}=inversion(A);
    assert.deepEqual(matrixProduct(A,inverse),identity(A.length));
    assert.deepEqual(matrixProduct(inverse,A),identity(A.length));
    assert.deepEqual(matrixPower(A,0),identity(A.length));
    assert.deepEqual(matrixPower(A,5),matrixProduct(matrixPower(A,3),matrixPower(A,2)));
  }
  assert.equal(inversion([[1,2],[2,4]]).inverse,null);
  assert.equal(determinant2([[1,2],[2,4]]).n,0n);
});
test("three hundred units, two nights, exact inverse and a nonzero stationary exchange",()=>{
  const rule=exchange(.2,.1),v=[300,0];
  assert.deepEqual(rule.after(v).map(String),["240","60"]);
  assert.deepEqual(rule.after(v,2).map(String),["198","102"]);
  const {inverse}=inversion(rule.M);
  assert.deepEqual(text(inverse),[["9/7","-1/7"],["-2/7","8/7"]]);
  assert.deepEqual(imageOf(inverse,[198,102]),rule.after(v));
  assert.equal(String(determinant2(rule.M)),"7/10");
  const fixed=rule.stationary(300);
  assert.deepEqual(fixed.map(String),["100","200"]);
  assert.deepEqual(text(rule.step(fixed).flow),[["80","20"],["20","180"]]);
  assert.deepEqual(rule.after(fixed,24),fixed);
});
test("mass, net change and distance multiplier hold at every tenth including identity and swap",()=>{
  for(let i=0;i<=10;i++)for(let j=0;j<=10;j++){
    const m=exchange(i/10,j/10),s=m.step([72,28]);
    const fixed=m.stationary(100);
    assert.ok(s.to[0].add(s.to[1]).equals(100));
    assert.deepEqual(s.to,m.after([72,28]));
    if(fixed){
      assert.deepEqual(m.step(fixed).to,fixed);
      assert.ok(s.to[0].sub(fixed[0]).equals(s.from[0].sub(fixed[0]).mul(m.factor)));
    }else assert.ok(!i&&!j);
    assert.equal(m.alternating,i===10&&j===10);
    assert.equal(inversion(m.M).inverse===null,i+j===10);
  }
  assert.deepEqual(exchange(1,1).after([72,28],2).map(String),["72","28"]);
  assert.throws(()=>exchange(-.1,.2),RangeError);
  assert.throws(()=>exchange(.2,.1).step([1,-1]),RangeError);
});
