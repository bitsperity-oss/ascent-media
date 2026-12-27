import { inspectFilm } from "../../tools/math/film-probe.js";

// A paused comparison must agree with both rulers until the very last
// frame of the caption. Reading only the transcript misses motion errors.
export default async function({assert,frame,jump,snap}){
  const checks=[
    [[14,17.9],["1 min","3 cm","<","5 cm"]],
    [[25,28.9],["2 min","5 cm","<","6 cm"]],
    [[34,41.9],["3 min","7 cm","=","7 cm"]]
  ];
  const rows=await inspectFilm(frame,{at:checks.flatMap(([times])=>times)});
  assert.equal(rows.length,checks.length);
  for(const [index,row] of rows.entries()){
    const [times,expected]=checks[index];
    assert.deepEqual(row.samples.map(s=>s.t),times);
    for(const {t,ink} of row.samples)assert.deepEqual(ink.slice(-4).map(x=>x.text),expected,t+" s");
  }
  assert.equal(rows[0].math,"3 cm < 5 cm");
  await jump(17.9);await snap("still");
}
