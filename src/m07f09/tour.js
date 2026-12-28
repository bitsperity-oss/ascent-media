import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[45,70,129,152,161]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  assert.equal(texts.length,5);
  assert.ok(texts[0].includes("3"));
  for(const n of ["4","8","14","7","10","20","26","13"])assert.ok(texts[1].includes(n));
  assert.equal(texts[1].filter(n=>n==="3").length,2);
  for(const n of ["x","2x","2x + 6","x + 3","3"])assert.ok(texts[2].includes(n));
  assert.ok(texts[3].includes("plus 10")&&!texts[3].includes("5"));
  assert.ok(texts[4].includes("5"));
}
