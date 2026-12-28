import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[30,51.5,76,95.5,123]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  assert.equal(texts.length,5);
  for(const n of ["3 l","4"])assert.ok(texts[0].includes(n),n+" fehlt: "+texts[0]);
  for(const n of ["4","12","120","1200"])assert.ok(texts[1].includes(n),n+" fehlt: "+texts[1]);
  for(const n of ["12 : 3 = 4","3 · 4 = 12"])assert.ok(texts[2].includes(n),n+" fehlt: "+texts[2]);
  for(const n of ["0 · ? = 12","0 · 1000 = 0"])assert.ok(texts[3].includes(n),n+" fehlt: "+texts[3]);
  for(const n of ["x ≠ 0"])assert.ok(texts[4].includes(n),n+" fehlt: "+texts[4]);
}
