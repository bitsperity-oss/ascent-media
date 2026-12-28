import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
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
