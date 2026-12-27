import test from "node:test";
import assert from "node:assert/strict";
import { inkHints,cutHints,inspectFilm } from "../../../tools/math/film-probe.js";

const ink=(text,l,t,options={})=>({text,l,t,r:l+40,b:t+20,px:24,alpha:1,...options});
test("film labels are compared in transformed pixels and reported in CSS pixels",()=>{
  const hints=inkHints({w:300,h:200,ratio:.5,t:7,ink:[
    ink("a",10,0),ink("−2",40,4),ink("h",276,13),ink("R",22,0,{rotated:true}),
    ink("b",19,0,{alpha:.3}),ink("cm",0,116,{px:16})
  ]});
  assert.deepEqual(hints.overlaps,[["a","−2",20]]);
  assert.deepEqual(hints.clips,[["h",8]]);
  assert.deepEqual(hints.small,[["cm",8]]);
});
test("German words for zero are valid, leaked JS and TeX are errors",()=>{
  const labels=["unter null","null","Nullstelle","NaN","x = undefined","Infinity","\\sqrt{2}"];
  const hints=inkHints({w:500,h:100,t:14,ratio:1,ink:labels.map((s,i)=>ink(s,50*i,20))});
  assert.deepEqual(hints.bugs,labels.slice(3));
});
test("caption pacing is a review flag, counting symbols as code points",async()=>{
  const short={caption:"𝑥".repeat(17),math:" ",len:1,samples:[]};
  const pass=cutHints(short);
  assert.equal(pass.textRate,17);
  assert.equal(pass.dense,false);
  assert.equal(cutHints({...short,math:"x² ∈ ℝ"}).dense,true);
  await assert.rejects(inspectFilm(null,{at:[-1]}));
  await assert.rejects(inspectFilm(null,{fractions:[1]}));
});
