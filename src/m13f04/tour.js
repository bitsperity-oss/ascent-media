import { inspectFilm } from "../../tools/math/film-probe.js";
import { normal } from "../../shared/math/models/normal.js";
import { criticalValue } from "../../shared/math/models/mean-interval.js";
import { decimal } from "../../shared/math/view/plot.js";

export default async function({assert,frame}){
  const cases=await inspectFilm(frame,{at:[171.5,174,278,283]});
  const [mid,full,copies,choice]=cases.flatMap(row=>row.samples.map(sample=>sample.ink.map(a=>a.text)));
  const c=criticalValue(.95)/2;
  assert.ok(mid.includes(decimal(100*normal().between(-c,c),1)+" %"));
  assert.ok(!mid.includes("95 %")&&full.includes("95 %"));
  assert.ok(copies.includes("SE = 2 °C"));
  assert.ok(choice.includes("z-Intervall")&&choice.includes("t-Intervall"));
}
