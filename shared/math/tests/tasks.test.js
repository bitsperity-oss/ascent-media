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
test("each attempt records only the answers used to give each piece of feedback",()=>{
  const f=[number("x","x",5),number("y","y",7),
    number("copy","",null,{check:(s,v)=>s===v[v.axis],wrong:(_,v)=>v.tip}),
    number("extra","",null,{check:(_,v)=>"grip" in v||Object.hasOwn(v,"mark")})];
  const values={x:"5",y:"7",axis:"x",copy:"5",tip:"A",extra:"1",mark:true};
  const first=evaluate(f,values);
  assert.ok(first.accepted);
  assert.deepEqual(first.reads.map(s=>[...s]),[["x"],["y"],["copy","axis","x"],["extra","grip","mark"]]);
  const next=evaluate(f,{...values,axis:"y",grip:0});
  assert.equal(next.evidence[2].message,"A");
  assert.deepEqual([...next.reads[2]],["copy","axis","y","tip"]);
  assert.deepEqual([...next.reads[3]],["extra","grip"]);
  assert.ok(!first.reads[2].has("y"));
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

test("queued frames from before play, seeking or a rate change cannot rewind the clock",()=>{
  const r=reel(12);
  r.play(1000);
  assert.equal(r.read(986),0);
  assert.equal(r.read(1250),.25);
  r.speed(2,1500);
  assert.equal(r.read(1484),.5);
  assert.equal(r.read(1625),.75);
  r.seek(4,1700);
  assert.equal(r.read(1688),4);
  assert.equal(r.read(1825),4.25);
  r.speed(.5,6000);
  assert.equal(r.read(6000),12);
  assert.equal(r.playing,false);
});
