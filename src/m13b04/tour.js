import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  // Both coupled channels used to jump one second apart at 69/70 s.
  // Include all held poses and the boundaries of the previous failure.
  await inspectFilm(frame,{at:[62,65.9,66,68.9,69,69.9,70,73.9,74,77.9]});
  const cases=await inspectFilm(frame,{at:[44,47.9,51,57.9]});
  const labels=cases.flatMap(row=>row.samples.map(sample=>sample.ink.map(a=>a.text)));
  assert.equal(labels.length,4);
  for(const [i,t] of labels.entries()){
    const x=i<2?2:4;
    assert.ok(t.includes("Radius  1/"+x)&&t.includes("Fläche  1/"+(x*x)));
  }
}
