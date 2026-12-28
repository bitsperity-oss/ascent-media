import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[24,68.5,85]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  assert.equal(texts.length,3);
  for(const n of ["?","dein Tipp"])assert.ok(texts[0].includes(n),n+" fehlt: "+texts[0]);
  for(const n of ["bleiben","wechseln","1","2","3"])assert.ok(texts[1].includes(n),n+" fehlt: "+texts[1]);
  for(const n of ["95","205"])assert.ok(texts[2].includes(n),n+" fehlt: "+texts[2]);
}
