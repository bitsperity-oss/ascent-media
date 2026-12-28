import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[48.5,64]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  assert.equal(texts.length,2);
  for(const n of ["3,5 m"])assert.ok(texts[0].includes(n),n+" fehlt: "+texts[0]);
  for(const n of ["5","11","17","23"])assert.ok(texts[1].includes(n),n+" fehlt: "+texts[1]);
}
