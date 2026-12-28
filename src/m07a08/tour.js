import { inspectFilm,inkHints } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const frames=await inspectFilm(frame,{at:[15.2,21.1,34.9,43.5],layers:true});
  for(const sample of frames.flatMap(c=>c.samples)){
    for(const text of ["A","B","A   3 s","B   5 s"]){
      assert.equal(sample.ink.filter(a=>a.text===text).length,1,"Eine gemeinsame Spur in der Dämmerung");
    }
    const hints=inkHints(sample);
    assert.ok(hints.traced>=8);
    assert.deepEqual(hints.covered,[]);
  }
}
