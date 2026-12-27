import assert from "node:assert/strict";
import test from "node:test";
import { schoolPolynomial } from "../models/polynomial.js";
import { halvingLog } from "../models/halving-log.js";
import { bracketLadder } from "../view/bracket-ladder.js";
import { bridgeValue } from "../scenes/measuring-bridge.js";
import { rational } from "../models/triple.js";
import { palette } from "../material/editions.js";

test("A bridge keeps exact abscissae and its overview shrinks by the model factor",()=>{
  const {brackets}=halvingLog(schoolPolynomial("x²−2").exact,1,2,6);
  assert.equal(bridgeValue(brackets[3].a.x),"1,375");
  assert.equal(bridgeValue(rational("-1/3")),"−1/3");
  assert.equal(bridgeValue(rational("1/1000000")),"1/1000000");
  const ctx=new Proxy({globalAlpha:1,measureText:()=>({width:17})},{get:(target,key)=>target[key]??(()=>{})});
  const p=palette("linen");
  for(let i=0;i<brackets.length;i++){
    const result=bracketLadder(ctx,p,brackets,{count:i,center:true,showBound:true});
    assert.equal(result.b-result.a,(677-85)/2**i);
    assert.equal(result.mid,85+(677-85)*((brackets[i].a.x.number()+brackets[i].b.x.number())/2-1));
  }
  assert.throws(()=>bracketLadder(ctx,p,brackets,{count:6.5}),RangeError);
});
