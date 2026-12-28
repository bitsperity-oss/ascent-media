import {test} from "node:test";
import assert from "node:assert/strict";
import {Fraction} from "../core/numbers.js";
import {decimalDivision} from "../models/decimal-division.js";
import {tenPairs,decimalMarks} from "../models/ten-pairs.js";

test("Cancellation distinguishes two marks of the same duodecimal ruler",()=>{
  const a=tenPairs(3,12),b=tenPairs(5,12),c=tenPairs(7,40);
  assert.equal(String(a.q),"1/4");
  assert.deepEqual(a.end,{base:100n,multiplier:25n,numerator:25n,text:"0,25"});
  assert.deepEqual(a.missing,[5,5]);
  assert.equal(a.places,2);
  assert.deepEqual(b.outside,[3]);
  assert.equal(b.end,null);
  assert.equal(b.places,null);
  assert.deepEqual(c.rows,[{two:true,five:true},{two:true,five:false},{two:true,five:false}]);
  assert.deepEqual(c.end,{base:1000n,multiplier:25n,numerator:175n,text:"0,175"});
  assert.deepEqual(tenPairs(3,125).missing,[2,2,2]);
  assert.equal(tenPairs(3,125).end.text,"0,024");
  assert.deepEqual(tenPairs(0,7).parts,[]);
  assert.equal(tenPairs(0,7).end.text,"0");
  assert.equal(tenPairs(15,3).places,0);
  assert.equal(tenPairs(-3,4).end.text,"−0,75");
});

test("Predictions agree with long division and give the shortest decimal inscription",()=>{
  for(let d=1;d<=160;d++)for(let n=0;n<=36;n++){
    const a=tenPairs(n,d),b=decimalDivision(n,d);
    assert.equal(a.finite,!b.period);
    assert.equal(a.places,a.finite?b.steps.length:null);
    assert.equal(a.q.n*BigInt(a.by),BigInt(n));
    assert.equal(a.q.d*BigInt(a.by),BigInt(d));
    if(a.finite){
      const {numerator,base,text,multiplier}=a.end;
      assert.equal(multiplier,a.missing.reduce((p,k)=>p*BigInt(k),1n));
      assert.equal(a.q.d*multiplier,base);
      assert.equal(a.q.n*multiplier,numerator);
      assert.ok(Fraction.decimal(text).equals(a.q));
      assert.ok(decimalMarks(a.q,a.places).exact);
      if(a.places)assert.ok(!decimalMarks(a.q,a.places-1).exact);
    }else{
      assert.ok(a.outside.length);
      for(const p of a.outside)assert.ok(p>2&&p!==5);
      assert.ok(!decimalMarks(a.q,25).exact);
    }
  }
});

test("Exact lower and upper marks bracket signed heights even beyond visible precision",()=>{
  for(const [n,d] of [[5,12],[3,12],[-5,12],[-3,12],[7,40],[1,125],[5,11],[0,9],[17,9]]){
    const q=new Fraction(n,d);
    for(let k=0;k<=80;k++){
      const {scale,lower,upper,offset,exact}=decimalMarks(q,k);
      assert.equal(upper-lower,exact?0n:1n);
      assert.ok(offset.n>=0n&&offset.n<offset.d);
      assert.ok(offset.add(lower).div(scale).equals(q));
      if(n===5&&d===12&&k>=2)assert.equal(String(offset),"2/3");
    }
  }
  const a=decimalMarks(new Fraction(5,12),3);
  assert.deepEqual([a.left,a.right],["0,416","0,417"]);
  assert.equal(tenPairs(1,2**23).end.text,"0,00000011920928955078125");
  for(const [n,d] of [[1,-2],[1,0],[1,1e8],[0.2,3]])assert.throws(()=>tenPairs(n,d));
  for(const k of [-1,.5,81])assert.throws(()=>decimalMarks(new Fraction(5,12),k));
});
