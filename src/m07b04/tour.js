import { inspectFilm,inkHints } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cases=await inspectFilm(frame,{at:[56,57.5,59,61,64.4,68.2,73.4]});
  for(const sample of cases.flatMap(c=>c.samples)){
    const labels=sample.ink.map(a=>a.text);
    assert.equal(labels.filter(t=>t==="⅕").length,6);
    assert.deepEqual(inkHints(sample).overlaps,[]);
    if(sample.t>=61){
      assert.ok(labels.includes("6 ÷ 2 = 3"));
      for(let i=1;i<=6;i++)assert.equal(labels.filter(t=>t===String(i)).length,1);
    }
  }
}
