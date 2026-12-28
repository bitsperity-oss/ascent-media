import { inspectFilm,inkHints } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const cases=await inspectFilm(frame,{at:[17,20.2,21,23,24,25,30,43.4,101,103,105,106],layers:true});
  for(const sample of cases.flatMap(c=>c.samples)){
    const labels=sample.ink.map(a=>a.text);
    assert.deepEqual(inkHints(sample).covered,[]);
    if(sample.t>=100){
      if(sample.t>=105){
        assert.ok(labels.includes("2x + 1"));
        assert.ok(labels.includes("7 − x"));
      }
      continue;
    }
    assert.equal(labels.includes("y"),sample.t<23);
    assert.deepEqual(inkHints(sample).overlaps,[]);
    if(sample.t>=25)assert.equal(labels.filter(text=>text==="2x + 1").length,2);
  }
}
