import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[28, 47, 57, 77]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  const expected=[["Tempo", "Tempo · Zeit"], ["zurück", "nach Osten", "468"], ["468 nach Osten", "297", "nach Norden"], ["Nest", "Futter", "zu weit"]];
  assert.equal(texts.length,expected.length);
  for(const [i,words] of expected.entries())for(const n of words)assert.ok(texts[i].includes(n),n+" fehlt: "+texts[i]);
}
