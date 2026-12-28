import {test} from "node:test";
import assert from "node:assert/strict";
import {observations,readTenth,summarizeTenths} from "../models/measurement-row.js";
import {checkAnswer,evaluate} from "../tasks/answer.js";
import {entry,inspect,mm,readSheet,summary,witness} from "../../../src/m06k13/log.js";

const own=values=>({own:true,rows:values.map(v=>({text:v===null?"7":String(v),omitted:v===null}))});
const fields=["count","sum","mean","median"].map(id=>entry(id,id));
const work=(values,answers)=>evaluate(fields,{sheet:own(values),...answers});
const grade=(low,value)=>checkAnswer(witness(low),String(value)).state;
const date=text=>readTenth({text});

test("An explicit missing date is distinct from a dry day, unfinished input or malformed value",()=>{
  assert.equal(date("  "),undefined);
  assert.equal(date("0,0"),0);
  assert.equal(date(" ,2 "),2);
  assert.equal(date("99.9"),999);
  assert.equal(readTenth({text:"5.1",omitted:true}),null);
  for(const s of ["1,","-0,1","3/4","NaN","100","1e0","000","1.00","12mm","9 1","-","+3","1,5.6"])assert.ok(Number.isNaN(date(s)),s);
  assert.deepEqual(readSheet(own(["4",0,null,"2","8"])),[40,0,null,20,80]);
  const skipped=own([1,null,2,null,4]);
  assert.match(inspect(skipped).error,/vier/);
  assert.match(inspect(own(["1,0","",3,4,0])).error,/Tag 2/);
  assert.equal(summarizeTenths(own(["",null,3,4,5]).rows),null);
  assert.equal(summarizeTenths(own([null,null,null,null,null]).rows),null);
  assert.deepEqual(observations(own([0,2.4,null,0,8]).rows).days,[0,1,3,4]);
});

test("Each accepted answer belongs to this sheet, including every measured zero",()=>{
  const answers={count:"4",sum:"10,5",mean:"10,5 : 4",median:"5/4"};
  const result=work([0,.1,null,2.4,8],answers);
  assert.ok(result.accepted);
  assert.ok(result.reads.every(set=>set.has("sheet")));
  assert.ok(!work([0,.1,4,2.4,8],answers).accepted);
  const mistake=work([0,.1,null,2.4,8],{count:"3",sum:"10.5",mean:"3,5",median:"2,625"});
  assert.match(mistake.evidence[0].message,/Nullwert/);
  assert.match(mistake.evidence[2].message,/Nullen/);
  assert.match(mistake.evidence[3].message,/Mittelwert/);
  assert.match(work([0,.1,null,2.4,8],{...answers,mean:"2,1"}).evidence[2].message,/Lücke/);
  assert.match(summary(own([0,.1,null,2.4,8])),/2,625 mm/);
  assert.ok(work([0,0,0,0,0],{count:"5",sum:"0",mean:"0",median:"0"}).accepted);
  assert.match(summary(own([99.8,99.9,null,99.9,99.9])),/99,875 mm/);
});

test("Mean, median and every transfer preserve tenths including ties and each possible omitted date",()=>{
  const options=[null,0,1,12,135,999];
  let total=0;
  for(let i=0;i<options.length**5;i++){
    const values=Array.from({length:5},(_,j)=>options[Math.floor(i/(options.length**j))%options.length]);
    const measured=values.filter(x=>x!==null),n=measured.length;
    if(n<4)continue;
    const sheet=own(values.map(v=>v===null?null:mm(v)));
    const {report:{transfer,exact}}=inspect(sheet);
    assert.deepEqual(transfer.sorted,measured.slice().sort((x,y)=>x-y));
    const sum=measured.reduce((a,b)=>a+b,0);
    const sorted=measured.slice().sort((a,b)=>a-b);
    const middle=n===4?(sorted[1]+sorted[2])/2:sorted[2];
    assert.ok(exact.mean.mul(n*10).equals(sum));
    assert.ok(exact.median.mul(20).equals(2*middle));
    assert.equal(mm(transfer.mean),String(sum/(n*10)).replace(".",","));
    assert.equal(mm(transfer.median),String(middle/10).replace(".",","));
    for(let k=0;k<=transfer.moves.length*2;k++){
      const {levels}=transfer.at(k/2);
      assert.ok(levels.every(v=>v>=0&&v<=999));
      assert.ok(Math.abs(levels.reduce((a,b)=>a+b,0)-sum)<1e-8);
    }
    total++;
  }
  assert.equal(total,6250);
});

test("Any allowed completion, including tied values, must attain the bound it claims",()=>{
  for(let k=0;k<=999;k++){
    const mid=[30,50,k,60,90].sort((a,b)=>a-b)[2];
    assert.equal(grade(true,mm(k))==="ok",mid===50);
    assert.equal(grade(false,mm(k))==="ok",mid===60);
  }
  for(const bad of ["-1/2","100","1/0","99,900000000000000001"])for(const low of [true,false])assert.notEqual(grade(low,bad),"ok");
  assert.equal(grade(true,"10/2"),"ok");
  assert.equal(grade(false,"12/2"),"ok");
});
