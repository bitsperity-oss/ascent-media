import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[41,50,130,136.5,158]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  assert.equal(texts.length,5);
  for(const n of ["7 Faltungen"])assert.ok(texts[0].includes(n),n+" fehlt: "+texts[0]);
  for(const n of ["12 Faltungen"])assert.ok(texts[1].includes(n),n+" fehlt: "+texts[1]);
  for(const n of ["41 Faltungen","220 000 km"])assert.ok(texts[2].includes(n),n+" fehlt: "+texts[2]);
  for(const n of ["42 Faltungen","440 000 km"])assert.ok(texts[3].includes(n),n+" fehlt: "+texts[3]);
  for(const n of ["42"])assert.ok(texts[4].includes(n),n+" fehlt: "+texts[4]);
}
