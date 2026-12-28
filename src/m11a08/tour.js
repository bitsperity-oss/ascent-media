import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[26, 41, 58, 80, 87]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  const expected=[["Schwerpunkt", "+ 1/4"], ["ganz draußen", "+ 1/8"], ["Schluss bei 1", "2", "3"], ["1.674 Steine", "4"], ["15 Längen", "Erde", "Sonne"]];
  assert.equal(texts.length,expected.length);
  for(const [i,words] of expected.entries())for(const n of words)assert.ok(texts[i].includes(n),n+" fehlt: "+texts[i]);
}
