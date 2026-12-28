import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[5, 38, 77]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  assert.equal(texts.length,3);
  for(const n of ["14,8 cm", "10,5 cm"])assert.ok(texts[0].includes(n),n+" fehlt: "+texts[0]);
  for(const n of ["Falz", "offener Rand"])assert.ok(texts[1].includes(n),n+" fehlt: "+texts[1]);
  for(const n of ["155 cm² Papier", "51 cm herum", "≈ 190 cm herum"])assert.ok(texts[2].includes(n),n+" fehlt: "+texts[2]);
}
