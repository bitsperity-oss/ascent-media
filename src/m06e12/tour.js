import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[17, 53, 88]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  assert.equal(texts.length,3);
  for(const n of ["0,99", "Rest 0,01"])assert.ok(texts[0].includes(n),n+" fehlt: "+texts[0]);
  for(const n of ["Lücke 0,001?", "0,9999"])assert.ok(texts[1].includes(n),n+" fehlt: "+texts[1]);
  for(const n of ["0,999 …", "=", "1"])assert.ok(texts[2].includes(n),n+" fehlt: "+texts[2]);
}
