import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cases=await inspectFilm(frame,{at:[87.9,88,95.9,96]});
  const labels=cases.flatMap(row=>row.samples.map(sample=>sample.ink.map(a=>a.text)));
  assert.equal(labels.length,4);
  for(const [index,marks] of labels.entries()){
    const four=index===1||index===2;
    assert.ok(marks.includes(four?"2 ≤ X ≤ 5":"2 ≤ X ≤ 6"));
    assert.ok(marks.includes(four?"Summe ≈ 82,03 %":"Summe ≈ 92,97 %"));
  }
}
