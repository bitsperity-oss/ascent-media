import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[24.5,40,62]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  assert.equal(texts.length,3);
  for(const n of ["10-mal"])assert.ok(texts[0].includes(n),n+" fehlt: "+texts[0]);
  for(const n of ["10 · 10 · 10","= 1000","60 000 kg"])assert.ok(texts[1].includes(n),n+" fehlt: "+texts[1]);
  for(const n of ["100 Felder","100-mal","1000-mal","1000 : 100 = 10"])assert.ok(texts[2].includes(n),n+" fehlt: "+texts[2]);
}
