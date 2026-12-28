import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[12, 64, 80]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  assert.equal(texts.length,3);
  for(const n of ["45 cm", "2"])assert.ok(texts[0].includes(n),n+" fehlt: "+texts[0]);
  for(const n of ["40 cm", "4", "9"])assert.ok(texts[1].includes(n),n+" fehlt: "+texts[1]);
  for(const n of ["8", "9", "2", "3"])assert.ok(texts[2].includes(n),n+" fehlt: "+texts[2]);
}
