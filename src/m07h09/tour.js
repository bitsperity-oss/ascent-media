import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[35,56.5,67,76.5,105]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  assert.equal(texts.length,5);
  assert.ok(texts[0].includes("6 · 60° = 360°"));
  for(const n of ["3 · 108° = 324°","36° Lücke"])assert.ok(texts[1].includes(n));
  assert.ok(texts[2].includes("3 · 120° = 360°"));
  assert.ok(texts[3].includes("3 · 135° = 405°"));
  for(const n of ["45,6 mm","40 mm","37,2 mm"])assert.ok(texts[4].includes(n));
}
