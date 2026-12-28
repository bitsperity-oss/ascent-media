import {test} from "node:test";
import assert from "node:assert/strict";
import {practiceBook,illustrated} from "../models/practice-book.js";
import {number,choice,writing,checkAnswer} from "../tasks/answer.js";
import {readResult,finalValue} from "../tasks/final-value.js";

function make(){
  const item=(idea,n)=>illustrated({idea,title:"Titel",question:"Frage",hint:"Tipp",solution:"Beispiel",
    scene:{paint(){},duration:3,alt:"vorher",explain:"nachher"},
    fields:[choice("op","Rechnung",{pos:"Mehr",neg:"Weniger"},"pos"),number("n","Anzahl",n)]});
  return [
    {name:"I",steps:[item("a",2),item("b",3)]},
    {name:"II",steps:[item("b",4),item("a",5)]},
    {name:"III",steps:[item("a",6),item("b",7)]}
  ];
}
test("Each optional sheet carries the same ideas exactly once, in any order",()=>{
  const sheets=make();
  for(const sample of [[],[sheets[0]],[sheets[0],sheets[0]],[{name:"I",steps:[]},sheets[1]]])
    assert.throws(()=>practiceBook(sample));
  const {pages,similar}=practiceBook(sheets);
  assert.deepEqual(pages.map(p=>similar(p.index)),[3,2,5,4,0,1]);
  assert.equal(similar(6),undefined);
  sheets[2].steps[0].fields.push(writing("x","Text"));
  assert.throws(()=>practiceBook(sheets));
  sheets[2].steps[0]=sheets[1].steps[0];
  assert.throws(()=>practiceBook(sheets));
});
test("A new problem with the same mathematical role can be solved independently after support",()=>{
  const {pages,similar}=practiceBook(make());
  const first=pages[0],r=first.record;
  first.check({});
  first.check({n:"-",op:""});
  assert.equal(r.attempts,0);
  assert.equal(r.assisted,false);
  first.check({op:"pos",n:""});
  assert.equal(r.assisted,true);
  first.check({op:"pos",n:"2"});
  assert.ok(r.done&&r.assisted);
  first.edit({op:"pos",n:"20"});
  assert.ok(r.assisted&&!r.done);
  assert.equal(r.last,null);
  first.help(true);
  assert.equal(r.seen,true);
  const clip=first.step.clip;
  assert.ok(clip.visible(r));
  assert.equal(clip.frame(r,0,true).alt,"nachher");
  assert.equal(clip.frame(r,0,true).t,3);
  assert.equal(r.done,false);
  const next=pages[similar(0)];
  assert.equal(clip.frame(next.record,1).alt,"vorher");
  next.check({op:"pos",n:"5"});
  assert.ok(next.record.done&&!next.record.assisted);
  next.help(true);
  assert.equal(next.record.assisted,false);
  assert.equal(next.record.seen,false);
  const last=pages[similar(0)];
  assert.equal(last.index,4);
  last.edit({n:"6"});
  assert.equal(similar(0),undefined);
  assert.equal(r.values.n,"20");
  assert.equal(next.record.values.n,"5");
  assert.equal(similar(1),2);
});
test("An exact numerical result keeps mixed, decimal and fraction notation separate from the operation",()=>{
  for(const [text,value] of [["0","0"],["+4","4"],["5⁄2","5/2"],["2 1/2","5/2"],["2½","5/2"],
    ["−2 1/2","-5/2"],["  3  2 / 3  ","11/3"],[".25","1/4"],["1,75","7/4"],["−⅓","-1/3"]])
    assert.equal(String(readResult(text)),value);
  for(const text of ["","-","+","−−2","2 2","3 2/2","1.5/2","3/4/2","6/00","2/0","1 1/0",
    "1″3","1,5 cm","3/4 : 1/2","5+1/2","0⁰","3*(5-1)","1".repeat(81)])assert.equal(readResult(text),undefined,text);
  const field=finalValue("count","Wie viele?","3/2",{diagnose:v=>v.equals(1)?"Nur volle Gruppen.":false});
  for(const s of ["6/4","¾","1 1/2","1½","1,50","1.500"]){
    assert.equal(checkAnswer(field,s).state,s==="¾"?"retry":"ok",s);
  }
  assert.equal(checkAnswer(field,"1").message,"Nur volle Gruppen.");
  assert.equal(checkAnswer(field,"3/4 : 1/2").state,"syntax");
  for(let n=-60;n<=60;n++)for(let d=1;d<=36;d++){
    const answer=finalValue("answer","Wert",n+"/"+d);
    const value=(n<0?"−":"")+Math.floor(Math.abs(n)/d)+" "+Math.abs(n)%d+"/"+d;
    assert.equal(checkAnswer(answer,value).state,"ok");
    assert.equal(checkAnswer(answer,(n+1)+"/"+d).state,"retry");
  }
});
