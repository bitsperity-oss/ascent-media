import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cases=await inspectFilm(frame,{at:[44,47.9,51,57.9]});
  const labels=cases.flatMap(row=>row.samples.map(sample=>sample.ink.map(a=>a.text)));
  assert.equal(labels.length,4);
  for(const [i,t] of labels.entries()){
    const x=i<2?2:4;
    assert.ok(t.includes("Radius  1/"+x)&&t.includes("Fläche  1/"+(x*x)));
  }
}
