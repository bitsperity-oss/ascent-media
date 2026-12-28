import { inspectFilm } from "../../tools/math/film-probe.js";
import { polar } from "./place.js";

export default async function({assert,frame}){
  // Every corner between the nails is a right angle.
  const c=[440,236],a=polar(c,172,180),b=polar(c,172,0);
  for(let d=5;d<180;d+=5){const p=polar(c,172,d);assert.ok(Math.abs((a[0]-p[0])*(b[0]-p[0])+(a[1]-p[1])*(b[1]-p[1]))<1e-6);}
  const cues=await inspectFilm(frame,{at:[42,50,66,90,98,116]});
  assert.equal(cues.flatMap(q=>q.samples).length,6);
}
