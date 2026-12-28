import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[17,49.5,79,107,120]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  assert.equal(texts.length,5);
  for(const n of ["4200 m","8800 m"])assert.ok(texts[0].includes(n));
  for(const n of ["4200 m","−6000 m"])assert.ok(texts[1].includes(n));
  for(const n of ["0","6000","4200","−6000"])assert.ok(texts[2].includes(n));
  for(const n of ["10 200 m","8800 m"])assert.ok(texts[3].includes(n));
  assert.ok(texts[4].includes("10 200")&&!texts[4].includes("−6000"));
}
