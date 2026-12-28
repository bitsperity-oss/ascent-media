import { inspectFilm,inkHints } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cases=[
    [65,"AB = 9 cm",[]],[76,"AB = 10 cm",[]],[89,"AB = 7 cm",["C"]],
    [194,"a = 4 cm",["A","B₁","B₂"]],[202,"a = 6 cm",["A = B₁","B₂"]],
    [209,"a = 7 cm",["A","B₂"]],[228,"a = 3 cm",["A","B","3 cm"]],[234,"a = 2 cm",["A","3 cm"]]
  ];
  const shots=await inspectFilm(frame,{at:cases.map(([t])=>t),layers:true});
  for(const sample of shots.flatMap(s=>s.samples)){
    const [,readout,points]=cases.find(([t])=>t===sample.t);
    const labels=sample.ink.map(a=>a.text);
    assert.ok(labels.includes(readout),JSON.stringify(labels));
    const visible=labels.filter(t=>sample.t<163?t==="C":["A","A = B₁","B₁","B₂","B","3 cm"].includes(t));
    assert.deepEqual(visible.sort(),points.sort(),readout);
    const hints=inkHints(sample);
    assert.deepEqual(hints.covered,[],readout);
    assert.deepEqual(hints.overlaps,[],readout);
  }
}
