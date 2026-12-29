import {test} from "node:test";
import assert from "node:assert/strict";
import {checkAnswer,evaluate} from "../tasks/answer.js";
import {original,A,B,note,station,location,pin,spots,width,examples,chosen,first,second,area}
  from "../../../src/m06i15/field.js";

const hit=(spec,v,values={})=>checkAnswer(spec,String(v),values).state==="ok";
test("One measurement can distinguish the sketches at three of the five available stations",()=>{
  for(const s of [0,4,8,12]){
    for(const plan of [A,B,note])assert.ok(plan.survey.at(s).equals(original.at(s)));
  }
  for(const [spec,n] of [[original,32],[note.survey,34],[A.survey,36],[B.survey,28]])
    assert.ok(spec.area.equals(n));
  assert.ok(A.survey.at(5).equals(note.survey.at(5)));
  assert.equal(String(note.survey.at(6)),"14/3");
  assert.ok(!B.survey.at(5).equals(note.survey.at(5)));
  const choices={5:[5,3],6:[6,2],7:[5,3]};
  for(const {id} of spots){
    const values={pins:[id]};
    assert.equal(!location(values),id in choices);
    assert.equal(station(values).x,Number(id));
    for(let n=0;n<12;n++){
      for(const [i,k] of ["a","b"].entries())assert.equal(hit(width(k),n,values),choices[id]?.[i]===n);
    }
  }
  for(const pins of [undefined,[],["5","6"],["05"],["4"],["5","5"]]){
    assert.ok(location({pins}));
    assert.equal(pin({show:true,values:{pins}}).x,5);
  }
  const attempt=evaluate([width("a"),width("b")],{a:"5",b:"3",pins:["5"]});
  assert.ok(attempt.accepted);
  for(const deps of attempt.reads)assert.ok(deps.has("pins"));
});

test("Every half-metre pair is compared with the area of its own two pieces",()=>{
  const answers=[];
  for(let i=2;i<=14;i++)for(let j=2;j<=14;j++){
    const p=i/2,q=j/2;
    const values={first:String(p),second:String(q)};
    const matches=p!==4&&3*p+2*q===20;
    const draft=chosen({values});
    assert.equal(draft.balanced,matches);
    assert.ok(draft.right.survey.area.mul(2).equals(80+3*(i-8)+2*(j-8)));
    assert.equal(hit(first,p),[2,3,5,6].includes(p));
    assert.equal(hit(second,q,values),matches);
    for(let k=0;k<=20;k++)assert.equal(hit(area,k/2,values),matches&&k/2===Math.abs(3*(p-4)));
    if(matches)answers.push([p,q]);
  }
  assert.deepEqual(answers,[[2,7],[3,5.5],[5,2.5],[6,1]]);
  assert.equal(examples.length,4);
  const successful=evaluate([first,second,area],{first:"15/3",second:"2,5",piece:"6/2"});
  assert.ok(successful.accepted);
  assert.ok(successful.reads[2].has("first")&&successful.reads[2].has("second"));
  for(const values of [{},{first:"2,2",second:"6,7"},{first:"4,5",second:"3,25"},{first:"0",second:"10"}]){
    assert.ok(!evaluate([first,second,area],{...values,piece:"3"}).accepted);
    assert.ok(chosen({values,show:true}).balanced);
  }
});
