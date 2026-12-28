import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[49.5,72,86,104]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  assert.equal(texts.length,4);
  for(const n of ["16","17","18"])assert.ok(texts[0].includes(n));
  for(const n of ["alle 2","alle 3","alle 6","alle 9"])assert.ok(texts[1].includes(n)&&texts[2].includes(n));
  assert.ok(texts[1].includes("18 Jahre")&&!texts[1].includes("17 Jahre"));
  assert.ok(texts[2].includes("17 Jahre")&&!texts[2].includes("18 Jahre"));
  for(const n of ["17","34","51"])assert.ok(texts[3].includes(n));
}
