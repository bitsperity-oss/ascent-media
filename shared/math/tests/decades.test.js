import test from "node:test";
import assert from "node:assert/strict";
import { motion } from "../core/motion.js";
import { normalized,metricLength,ten,superscript,decadeSteps,placeZero } from "../models/decades.js";
import { Fraction } from "../core/numbers.js";
test("Changing unit or exponent never requires a floating point logarithm",()=>{
  for(const [text,exp,k,mm] of [["0,000073",-5,"7,3","0,073"],["84000000",7,"8,4","84000000000"],
      ["1000",3,"1","1000000"],["−001,250",-0,"−1,25","−1250"],[".00001",-5,"1","0,01"]]){
    const q=normalized(text);
    assert.equal(q.exponent,exp||0);
    assert.equal(q.coefficient,k);assert.equal(q.plain(3),mm);
    assert.ok(Fraction.decimal(k).mul(ten(exp)).equals(q.value));
    assert.ok(Fraction.decimal(q.plain(3)).equals(q.value.mul(1000)));
  }
  assert.throws(()=>normalized("0,0"));
  assert.equal(superscript(-12),"⁻¹²");
});
test("the decimal point stays fixed and only whole steps carry an equality",()=>{
  for(const raw of ["0,000073","0,000042","84000000","−1200","1","1,02"]){
    const q=normalized(raw),walk=decadeSteps(q);
    assert.equal(walk.at(motion(0)).readAt,0);
    assert.equal(walk.at(motion(walk.end)).place,0);
    for(const quiet of [true,false])for(let i=1000;i>=0;i--){
      const {place,readAt,shift}=walk.at(motion(walk.end*i/1000,quiet));
      if(readAt===null)assert.ok(!quiet&&!Number.isInteger(shift));
      else assert.ok(Fraction.decimal(q.plain(readAt)).mul(ten(-readAt)).equals(q.value));
      for(let j=-8;j<=8;j++){
        const opacity=placeZero(j,place,q.digits.length);
        if(opacity>0)assert.ok(j>place+.5||j<place-q.digits.length+.5);
        if(readAt!==null)assert.equal(opacity,Number(j<=0&&j>place||j>=0&&j<=place-q.digits.length));
      }
    }
  }
  assert.throws(()=>decadeSteps(normalized("4"),{travel:2,period:1}));
});

test("A fixed one-fifth scale bar remains commensurate over eight changes of scale",()=>{
  const units=["4 km","400 m","40 m","4 m","40 cm","4 cm","4 mm","400 µm","40 µm"];
  for(const [i,s] of units.entries())assert.equal(metricLength(4,3-i),s);
  for(let n=-30;n<30;n++)assert.ok(ten(n+1).div(ten(n)).equals(10));
});
