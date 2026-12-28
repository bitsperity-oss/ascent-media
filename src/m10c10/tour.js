import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[75]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  const expected=[["3 Kreise", "12 Kreise", "100 Kreise"]];
  assert.equal(texts.length,expected.length);
  for(const [i,words] of expected.entries())for(const n of words)assert.ok(texts[i].includes(n),n+" fehlt: "+texts[i]);
}
