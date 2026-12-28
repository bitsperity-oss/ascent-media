import { inspectFilm } from "../../tools/math/film-probe.js";

export default async function({assert,frame}){
  const calm=await frame.evaluate(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);
  const at=[36.7,40.9,41,43.7,45.4,57.9,58,58.1,64,69,75,82.6];
  const rows=await inspectFilm(frame,{at}),samples=rows.flatMap(r=>r.samples);
  assert.deepEqual(samples.map(s=>s.t),at);
  for(const {ink,t} of samples){
    const labels=ink.map(l=>l.text),clock=labels.find(l=>l.endsWith(" min"));
    if(!clock&&calm){
      assert.ok(labels.includes("Am Anfang    ·    5 l")||labels.includes("Bestand in l"));
      continue;
    }
    const number=s=>Number(s.match(/[−\d,]+/)[0].replace(",",".").replace("−","-"));
    const event=clock.includes("≈"),u=event?4-Math.SQRT2:number(clock);
    if(event)assert.equal(clock,"≈ 2,586 min");
    if(!calm&&t>=57.9&&t<=58.1)assert.equal(Math.sign(u-(4-Math.SQRT2)),Math.sign(t-58));
    const a=5+4*u-u*u/2,lost=u>4?1:Math.max(0,a-12);
    if(!calm&&t===36.7){
      assert.equal(clock,"0,1 min");
      assert.ok(labels.includes("Im Becken   ≈ 5,4 l"));
    }
    for(const [name,value] of [["Im Becken",a-lost],["Überlauf",lost],["Äußere Rate",4-u]]){
      const label=labels.find(l=>l.startsWith(name));
      assert.ok(label,t+" s · "+name);
      assert.ok(Math.abs(value-number(label))<.005000001,t+" s · "+clock+" · "+label);
    }
  }
}
