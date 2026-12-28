import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[55, 70]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  const expected=[["0,5"], ["−1"]];
  assert.equal(texts.length,expected.length);
  for(const [i,words] of expected.entries())for(const n of words)assert.ok(texts[i].includes(n),n+" fehlt: "+texts[i]);
}
