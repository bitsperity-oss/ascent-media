import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[46, 57, 67]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  const expected=[["höchstens 3 daneben", "40 %"], ["Stadt", "100.000", "Land", "80 Mio."], ["1000", "4000", "gefragt"]];
  assert.equal(texts.length,expected.length);
  for(const [i,words] of expected.entries())for(const n of words)assert.ok(texts[i].includes(n),n+" fehlt: "+texts[i]);
}
