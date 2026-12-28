import { inspectFilm } from "../../tools/math/film-probe.js";
import { normal } from "../../shared/math/models/normal.js";
import { criticalValue } from "../../shared/math/models/mean-interval.js";
import { decimal } from "../../shared/math/view/plot.js";

export default async function({assert,frame}){
  const calm=await frame.evaluate(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);
  const cases=await inspectFilm(frame,{at:[169,171.4,171.5,174,178,278,283]});
  const [start,before,mid,full,tail,copies,choice]=cases.flatMap(row=>row.samples.map(sample=>sample.ink.map(a=>a.text)));
  const c=criticalValue(.95)/2;
  const read=labels=>labels.filter(s=>s.endsWith(" %"));
  assert.deepEqual(read(start),["0 %"]);
  if(calm){
    assert.deepEqual(read(before),["0 %"]);
    assert.deepEqual(read(mid),["95 %"]);
  }else{
    assert.deepEqual(read(mid),[decimal(100*normal().between(-c,c),1)+" %"]);
    assert.ok(!mid.includes("95 %"));
  }
  assert.deepEqual(read(full),["95 %"]);
  assert.deepEqual(read(tail),["95 %","2,5 %","2,5 %"]);
  assert.ok(copies.includes("SE = 2 °C"));
  assert.ok(choice.includes("z-Intervall")&&choice.includes("t-Intervall"));
}
