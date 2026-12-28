import test from "node:test";
import assert from "node:assert/strict";
import { sectorRow } from "../models/sector-row.js";
import { distance } from "../models/plane.js";
import { signedArea } from "../models/polygon.js";

test("Kreiskeile bleiben starr und teilen in der Reihe genau eine Schnittkante",()=>{
  for(const n of [4,6,8,12,16,24,32,64,96,128,512]){
    const r=129,row=sectorRow(r,n),O=[0,0];
    const tips=row.pieces.map(p=>p.target);
    for(const part of row.pieces){
      const {i,target,at}=part;
      const {direction}=at(1,O,O);
      for(const s of [-1,1]){
        const neighbour=i+s;
        if(!tips[neighbour])continue;
        const angle=direction+(part.up?1:-1)*s*row.half;
        const end=[target[0]+r*Math.cos(angle),target[1]+r*Math.sin(angle)];
        assert.ok(distance(end,tips[neighbour])<1e-10);
      }
      for(const t of [0,.16,.3,.7,.95,1]){
        const a=at(t,[10,20],[80,40]);
        assert.ok(Math.abs(a.direction-a.turn-part.original)<1e-10);
      }
    }
    assert.ok(Math.abs(n*row.piece.area-Math.PI*r*r)<1e-9);
    assert.ok(Math.abs(row.topLength-Math.PI*r)<1e-9);
  }
});
test("Innere Sehnenfigur und äußeres Rechteck nähern sich derselben Fläche",()=>{
  const r=71,A=Math.PI*r*r;
  let previous=Infinity;
  for(let n=4;n<=512;n*=2){
    const row=sectorRow(r,n);
    const inside=Math.abs(signedArea(row.interior)),outside=row.outer.width*row.outer.height;
    assert.ok(Math.abs(inside-row.chords*row.h)<1e-8);
    assert.ok(inside<A&&A<outside);
    assert.ok(row.chords<row.topLength&&row.h<r);
    assert.ok(outside-inside<previous);
    previous=outside-inside;
  }
  for(const n of [2,3,7,10.5,1024])assert.throws(()=>sectorRow(r,n),RangeError);
});
