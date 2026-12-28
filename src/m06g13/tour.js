import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[25, 46.5, 64]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  assert.equal(texts.length,3);
  for(const n of ["9", "3 s", "3 km"])assert.ok(texts[0].includes(n),n+" fehlt: "+texts[0]);
  for(const n of ["6", "2 km"])assert.ok(texts[1].includes(n),n+" fehlt: "+texts[1]);
  for(const n of ["12", "4", "km"])assert.ok(texts[2].includes(n),n+" fehlt: "+texts[2]);
}
