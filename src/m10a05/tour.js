import { inspectFilm } from "../../tools/math/film-probe.js";

// Recompute from the time visible in the paused drawing, independently
// of the author's interpolation curve, film speed and motion preference.
export default async function({assert,frame}){
  const at=[0,7.3,9,16.9,17,25,25.9,41.4,43,144,148.8,151,159.7,164,170.1,181];
  const rows=await inspectFilm(frame,{at}),samples=rows.flatMap(r=>r.samples);
  assert.deepEqual(samples.map(s=>s.t),at);
  for(const {ink,t} of samples){
    const labels=ink.map(l=>l.text),early=t<44;
    const time=labels.find(x=>x.startsWith(early?"Tag ":"x = "));
    const height=labels.find(x=>x.endsWith(" dm"));
    const number=s=>Number(s.match(/[\d,]+/)[0].replace(",","."));
    const x=number(time),value=(early?2:0)+6*.5**x;
    const target=Number(value.toFixed(early?4:5));
    assert.equal(number(height),target,t+" s · "+time+" · "+height);
    assert.equal(height.includes("≈"),target!==value,t+" s · "+height);
  }
}
