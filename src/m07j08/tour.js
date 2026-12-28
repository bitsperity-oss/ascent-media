import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[35,55,73,81,92,102]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  assert.equal(texts.length,6);
  const row=["0,2","0,3","0,4","0,5","0,6","0,7","2,5","4"];
  for(const i of [0,2])for(const n of row)assert.ok(texts[i].includes(n));
  assert.ok(texts[1].includes("überall 1 m"));
  assert.ok(texts[3].includes("Median")&&texts[3].includes("0,5 m"));
  assert.ok(texts[4].includes("tiefste Stelle")&&texts[4].includes("4 m"));
  for(const n of ["1 m","0,5 m","4 m"])assert.ok(texts[5].includes(n));
}
