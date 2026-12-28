import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cases=await inspectFilm(frame,{at:[39,43.9,44,52.9]});
  const labels=cases.flatMap(row=>row.samples.map(sample=>sample.ink.map(a=>a.text)));
  assert.equal(labels.length,4);
  for(const [i,t] of labels.entries()){
    assert.ok(t.includes(i<2?"Genau 4":"Genau 5"));
    assert.ok(t.includes(i<2?"Summe ≈ 0,2001":"Summe ≈ 0,1029"));
  }
}
