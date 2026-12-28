import assert from "node:assert/strict";
import test from "node:test";
import { stripCut,doublePatch } from "../models/strip-cut.js";
import { signedArea } from "../models/polygon.js";
import { distance } from "../models/plane.js";

const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+" ≠ "+y);
const area=pts=>Math.abs(signedArea(pts));
test("Schnitt und Verschieben · gleicher Flächeninhalt, geschlossene rechteckige Randlinie",()=>{
  for(const [b,h,d,n] of [[6,3,2,1],[3,4,8,4],[3,4,-8,4],[7,2,0],[6,4,6,1],[.5,2.4,-5.7]]){
    const q=stripCut(b,h,d,n);
    near(q.area,b*h);
    for(const strip of q.strips){
      const {main,tip}=strip.positions(1,1);
      const points=main.concat(tip);
      const min=Math.min(...points.map(([x])=>x)),max=Math.max(...points.map(([x])=>x));
      near(min,d/2);near(max,d/2+b);
      near(area(main)+area(tip),b*h/q.strips.length);
      for(const [u,v] of [[0,0],[.75,0],[1,.32],[1,1]]){
        const {main,tip}=strip.positions(u,v);
        near(area(main),area(strip.body));
        near(area(tip),area(strip.corner));
      }
    }
  }
  assert.throws(()=>stripCut(3,4,8,1),RangeError);
});
test("Verdoppeln · Dreieck und Trapez schließen nach einer halben Drehung genau",()=>{
  for(const [b,c,h,s] of [[4,0,3,1],[3,0,2,5],[5,3,2,1],[5,3,2,0],[2,5,4,-2],[6,6,1,0]]){
    const {area:a,whole,patch,copy}=doublePatch(b,c,h,s);
    near(2*a,(b+c)*h);near(area(whole),2*a);
    const image=copy(1);
    near(distance(image[1],patch[2]),0);
    near(distance(image[2],patch[1]),0);
    near(distance(image[0],whole[2]),0);
    near(distance(image.at(-1),whole[1]),0);
    for(const t of [0,.15,.65,1])near(area(copy(t)),a);
  }
});
