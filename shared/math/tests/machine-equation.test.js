import test from "node:test";
import assert from "node:assert/strict";
import { machineEquation } from "../tasks/machine-equation.js";
import { checkAnswer } from "../tasks/answer.js";

test("Maschinengleichung akzeptiert beide Leserichtungen, aber keinen bloßen Zahlenwert",()=>{
  const question=machineEquation("way","Maschine","2x-3",-8);
  const check=s=>checkAnswer(question,s);
  for(const s of ["2x−3=−8","-8 = x + x - 3","−3 + x · 2 = −16 : 2","(x−1,5)·2=−8"])
    assert.equal(check(s).state,"ok");
  for(const s of ["x=-2,5","−5=2x","4x-6=-16"])assert.match(check(s).message,/Startwert passt/);
  assert.match(check("x=x").message,/immer/);
  for(const s of ["−8","2(x-3)=-8","-5=-5","2x-3=-8=x","2x-3=-8/0","2y-3=-8","(2x=−8)","2x-3=x-8"])
    assert.notEqual(check(s).state,"ok");
  assert.throws(()=>machineEquation("way","Maschine","x-x",0),RangeError);
});
test("Auch rationale Zahlen und andere Buchstaben erhalten die Rechenvorschrift",()=>{
  const task=machineEquation("way","Fahrt","t/2+3/4","3/8",{variable:"t"});
  assert.equal(checkAnswer(task,"0,375 = 0,5t + 0,75").state,"ok");
  assert.match(checkAnswer(task,"t=−3/4").message,/Startwert passt/);
});
