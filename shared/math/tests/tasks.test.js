import test from "node:test";
import assert from "node:assert/strict";
import { number, term, choice, multi, writing, evaluate, checkAnswer } from "../tasks/answer.js";
import { reel } from "../core/reel.js";

test("the number, rule and argument are different evidence",()=>{
  const f=[number("amount","Anzahl",20),term("rule","Regel","n","2n+4")];
  const values={amount:"20",rule:"20"};
  const a=evaluate(f,values);
  assert.equal(a.pending,1);
  assert.equal(a.accepted,false);
  assert.equal(a.evidence[0].state,"ok");
  values.rule="2(n+2)";
  assert.ok(evaluate(f,values).accepted);
  const review=evaluate([...f,writing("why","Warum?")],{...values,why:"Meine Erklärung"});
  assert.ok(review.manual);
  assert.ok(!review.accepted);
});
test("unsupported and incomplete evidence are never silent successes",()=>{
  const f=term("expr","Wert","x","2x");
  assert.equal(checkAnswer(f,"x+x").state,"ok");
  assert.equal(checkAnswer(f,"2x²/x").state,"unsupported");
  assert.equal(checkAnswer(f,"").state,"empty");
  assert.equal(checkAnswer(f,"2x+").state,"syntax");
  assert.equal(checkAnswer(f,"x").state,"retry");
  assert.equal(checkAnswer(number("x","x",0.7,{tolerance:0.01}),"0,706").state,"ok");
});
test("single and multiple choices preserve logical evidence",()=>{
  const pair=[choice("a","",{},"right"),multi("b","",{},["p","q"])];
  assert.ok(evaluate(pair,{a:"right",b:["q","p"]}).accepted);
  assert.ok(!evaluate(pair,{a:"right",b:["p"]}).accepted);
});
test("duration cannot depend on refresh rate, speed changes or a pause",()=>{
  const r=reel(161);
  r.play(0);
  assert.equal(r.read(1234),1.234);
  r.speed(2,2000);
  assert.equal(r.read(2250),2.5);
  r.pause(2500);assert.equal(r.read(6000),3);
  r.seek(132,9000);assert.equal(r.read(13000),132);
  r.play(13000);assert.equal(r.read(28000),161);
  assert.ok(!r.playing);
  r.play(33000);
  assert.equal(r.read(33000),0);
});
