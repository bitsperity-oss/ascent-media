import test from "node:test";
import assert from "node:assert/strict";
import { decimalLens,placeText } from "../models/decimal-lens.js";
import { Fraction as Q } from "../core/numbers.js";

test("Terminal zeroes encode a choice of unit, never a float approximation",()=>{
  assert.equal(placeText(4),"0,04");
  assert.equal(placeText(40),"0,40");
  assert.equal(placeText(-100,0),"−100");
  assert.equal(placeText(-4n,3),"−0,004");
  assert.equal(placeText(123456789012345678901n,5),"1234567890123456,78901");
  assert.throws(()=>placeText(.55));
  assert.throws(()=>placeText(1,-1));
});

test("Every magnified hundredth has the same position on the entire scale",()=>{
  const seen=new Set();
  for(let i=0;i<10;i++){
    for(let j=0;j<=10;j++){
      const q=decimalLens(i,j);
      assert.ok(Q.decimal(q.a).add(new Q(j,100)).equals(q.point));
      assert.ok(Q.decimal(q.b).sub(new Q(10-j,100)).equals(q.point));
      assert.ok(Q.decimal(q.text).equals(q.point));
      seen.add(q.text);
    }
    if(i<9)assert.equal(decimalLens(i,10).text,decimalLens(i+1,0).text);
  }
  assert.equal(seen.size,101);
  for(const [a,b] of [[10,0],[0,11],[1,-1],[0,2.4]])assert.throws(()=>decimalLens(a,b));
});
