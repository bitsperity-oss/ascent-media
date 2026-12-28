import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const calm=await frame.evaluate(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);
  // A reduced track cuts at the midpoint. Check both sides of each cut.
  const at=calm?[102.9,103,104,110.9,111,112,119.9,120,121]:[101,103,104,111,112,119.9,120,121];
  const steps=await inspectFilm(frame,{at});
  const counts=steps.flatMap(row=>row.samples.map(sample=>sample.ink.find(a=>a.text.startsWith("k = 6 ")).text));
  const prefix=["25 von 100 25 %","125 von 550 22,73 %","227 von 1000 22,7 %",
    "1391 von 5500 25,29 %","2487 von 10000 24,87 %"];
  const schedule=calm?[0,2,2,2,4,4,4,4,4]:[0,1,2,3,4,4,4,4];
  assert.deepEqual(counts.map(text=>text.replace(/\s+/g," ")),schedule.map(i=>"k = 6 "+prefix[i]));
  const cases=await inspectFilm(frame,{at:[242.9,243,250.9,251,259]});
  const [model,estimate,last,dependence,selection]=cases.flatMap(row=>row.samples.map(s=>s.ink.map(a=>a.text)));
  for(const image of [model,estimate,last,dependence,selection]){
    assert.ok(image.includes("H = 0,6")&&image.includes("H = 0,7"));
    assert.equal(image.some(text=>text.includes("p = 0,6")),image===model);
  }
  assert.ok([estimate,last].every(image=>image.some(text=>text.includes("p unbekannt"))));
  assert.ok(dependence.some(text=>text.includes("unabhängig")));
  assert.ok(selection.some(text=>text.includes("Plätze")));
}
