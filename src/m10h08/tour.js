import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cues=await inspectFilm(frame,{at:[17, 42, 55, 67, 87]});
  const texts=cues.flatMap(c=>c.samples).map(s=>s.ink.map(a=>a.text));
  const expected=[["im Mittel 5 Minuten", "10 min"], ["90", "10"], ["9 min", "1 min"], ["5 min", "8,2 min"], ["im Schnitt 10", "18 von 20 Leuten", "2", "18"]];
  assert.equal(texts.length,expected.length);
  for(const [i,words] of expected.entries())for(const n of words)assert.ok(texts[i].includes(n),n+" fehlt: "+texts[i]);
}
