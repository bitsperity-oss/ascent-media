import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[19.5, 39, 53]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  assert.equal(texts.length,3);
  for(const n of ["1000", "10 cm breit"])assert.ok(texts[0].includes(n),n+" fehlt: "+texts[0]);
  for(const n of ["1 000 000", "1 m breit"])assert.ok(texts[1].includes(n),n+" fehlt: "+texts[1]);
  for(const n of ["1 000 000", "Sekunden", "etwa 11½ Tage"])assert.ok(texts[2].includes(n),n+" fehlt: "+texts[2]);
}
