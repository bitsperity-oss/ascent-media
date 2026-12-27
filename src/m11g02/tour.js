import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cases=await inspectFilm(frame,{at:[179,187.9,188,194.9]});
  const labels=cases.flatMap(row=>row.samples.map(s=>s.ink.map(a=>a.text)));
  assert.equal(labels.length,4);
  assert.equal(labels[0].filter(t=>t==="t = 1,5").length,3);
  assert.ok(labels[1].includes("t = 1,25")&&labels[1].includes("Kein gemeinsames t"));
  for(const screen of labels.slice(2)){
    assert.ok(screen.includes("1 + 0t = 4")&&screen.includes("1 ≠ 4"));
    assert.equal(screen.filter(t=>t==="t = 1,5").length,2);
  }
}
