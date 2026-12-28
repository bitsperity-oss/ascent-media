import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[31, 53, 72.5]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  assert.equal(texts.length,3);
  for(const n of ["5 von 40, also 1 von 8"])assert.ok(texts[0].includes(n),n+" fehlt: "+texts[0]);
  for(const n of ["≈ 400", "50"])assert.ok(texts[1].includes(n),n+" fehlt: "+texts[1]);
  for(const n of ["zusammen 61 von 480", "300"])assert.ok(texts[2].includes(n),n+" fehlt: "+texts[2]);
}
