import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cases=await inspectFilm(frame,{at:[33,40,47.9,48,51.4,51.5,55.9,56,64]});
  const notes=cases.flatMap(row=>row.samples.map(sample=>sample.ink
    .find(a=>a.text.includes(" l/min   ·")||a.text.includes(" Streifen ")).text));
  assert.equal(notes.length,9);
  for(const [i,amount] of ["1,5","1,5","1,5","0,5","0,5","−0,5","−0,5"].entries()){
    assert.equal(notes[i],amount+" l/min   ·   1 min   =   "+amount+" l");
  }
  assert.ok(notes[7].includes("8 Streifen")&&notes[8].includes("32 Streifen"));
}
