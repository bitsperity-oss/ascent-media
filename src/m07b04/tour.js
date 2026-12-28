import { inspectFilm,inkHints } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const pours=await inspectFilm(frame,{at:[12.2,15.2,18.1,23.9,27.1,32.6],layers:true});
  const equation=t=>pours.find(c=>c.samples.some(p=>p.t===t)).math;
  for(const t of [15.2,23.9])assert.ok(!equation(t).includes("="));
  assert.equal(equation(18.1),"2/5 l + 2/5 l = 4/5 l");
  assert.equal(equation(27.1),"4/5 l + 2/5 l = 6/5 l");
  for(const sample of pours.flatMap(c=>c.samples)){
    const n=sample.t<20?1:sample.t<29?2:3;
    for(let i=1;i<=n;i++)assert.equal(sample.ink.filter(a=>a.text===String(i)).length,1);
    const hints=inkHints(sample);
    assert.ok(hints.traced>=n);
    assert.deepEqual(hints.covered,[],"Die gezählten Portionen vor dem Becher zeigen");
  }
  const cases=await inspectFilm(frame,{at:[56,57.5,59,61,64.4,68.2,73.4]});
  for(const sample of cases.flatMap(c=>c.samples)){
    const labels=sample.ink.map(a=>a.text);
    assert.equal(labels.filter(t=>t==="⅕").length,6);
    assert.deepEqual(inkHints(sample).overlaps,[]);
    if(sample.t>=61){
      assert.ok(labels.includes("6 ÷ 2 = 3"));
      for(let i=1;i<=6;i++)assert.equal(labels.filter(t=>t===String(i)).length,1);
    }
  }
}
