import test from "node:test";
import assert from "node:assert/strict";
import { sceneIndex,readStamp } from "../../../tools/math/scene-index.js";

const field={msc:"97H20",path:["Algebra","Expressions"]};
const base={field,title:"Drei Steine",topic:"7F",subject:"Terme",modules:["view/share.js"]};
const film={...base,id:"m07f02",kind:"film",format:"Film",seconds:100,entries:[
  {step:1,at:0,title:"Welcher Stein?",paper:"linen",duration:18},
  {step:2,at:18,title:"Größe der Mitte",math:"s²",paper:"clay",duration:82}
]};
const drawing={...base,id:"m07f08",kind:"drawing",format:"Transfer",entries:[
  {step:1,title:"Abstand −2",duration:3.6,paper:"clay",hintOpens:false},
  {step:3,title:"Die Summe",duration:0,paper:"linen"},
  {step:4,title:"Die Halbe",duration:5,paper:"dusk",hintOpens:true}
]};

test("a scene match belongs to one step or cue",()=>{
  const {search}=sceneIndex([film,drawing]);
  assert.equal(search({query:"steine GROssE s2"}).length,1);
  assert.equal(search({query:"welcher mitte"}).length,0);
  assert.equal(search({query:"97H20 -2"}).length,1);
  assert.deepEqual(search({query:"share",paper:"clay",kind:"clip",grade:"7"})[0].entries,[drawing.entries[0]]);
  assert.deepEqual(search({query:"7F",kind:"still"})[0].entries,[drawing.entries[1]]);
  assert.equal(search({query:"Halbe",kind:"film"}).length,0);
  const number={...film,id:"m07c02",topic:"7C",field:{...field,msc:"97F60"}};
  assert.deepEqual(sceneIndex([film,number]).search({query:"7F Stein"}).map(s=>s.work.id),[film.id]);
});

test("a pair of links restores the exact cuts and respects the explanation gate",()=>{
  const {parse,address}=sceneIndex([film,drawing]);
  const [a,b]=parse("#m07f08/1/erfolg/2.187~m07f02/18");
  assert.deepEqual(a,{id:drawing.id,step:1,phase:"erfolg",t:2.187});
  assert.equal(b.step,2);
  assert.deepEqual(parse(address(a)+"~"+address(b)),[a,b]);
  assert.equal(parse("m07f08/1/hilfe/3.6")[0].t,0);
  assert.equal(parse("m07f08/4/hilfe/30")[0].t,5);
  assert.equal(parse("m07f08/3/erfolg/30")[0].t,0);
  assert.equal(parse("m07f08/3/toString/3")[0].phase,"start");
  assert.equal(parse("m07f08/1/erfolg")[0].t,3.6);
  assert.equal(parse("m07f02/10000")[0].t,100);
  assert.equal(parse("m07f02/NaN")[0].t,0);
  assert.equal(parse("bad~bad")[1],null);
  const c={...a,calm:false},d={...b,calm:true};
  assert.deepEqual(parse(address(c)+"~"+address(d)),[c,d]);
});

test("a bookmark just before a boundary must not jump to the next explanation",()=>{
  const {parse,address}=sceneIndex([film,drawing]);
  const [a,b]=parse("#m07f02/17.999999999999996~m07f08/1/erfolg/3.5999999");
  assert.equal(a.step,1);
  assert.deepEqual(parse(address(a)+"~"+address(b)),[a,b]);
  assert.equal(readStamp("1:07,1",70),67.1);
  assert.equal(readStamp(" 01 : 07.11 s",70),67.11);
  assert.equal(readStamp("3,60",3.6),3.6);
  assert.equal(readStamp("0",3.6),0);
  assert.equal(readStamp("80",80),80);
  for(const s of ["","1:60","1:-3","2.4.4","0,25 min","1e3","Infinity","22."])assert.throws(()=>readStamp(s,140),SyntaxError);
  assert.throws(()=>readStamp("1:00,01",60),RangeError);
});
