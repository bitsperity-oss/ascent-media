import test from "node:test";
import assert from "node:assert/strict";
import { planeWindow,paneOrder,endView } from "../models/plane-window.js";
import { spaceFrame } from "../models/space-frame.js";
import { cross,dotProduct } from "../models/plane.js";

const box=[[-1,1],[-1,1],[-1,1]];
test("An end-on camera collapses lines in the chosen direction, including verticals",()=>{
  for(const d of [[1,-1,1],[0,0,-1],[0,1,1],[-2,5,-4]]){
    const c=spaceFrame({box,...endView(d)});
    assert.ok(c.project(d).every((x,i)=>Math.abs(x-c.project([0,0,0])[i])<1e-8));
    assert.ok(c.depth(d)>0);
  }
});
const area=({points,unit})=>Math.abs(points.reduce((s,p,i)=>s+dotProduct(cross(p,points[(i+1)%points.length]),unit),0))*.5;
test("Box sections include touching vertices, edges, faces and a regular hexagon",()=>{
  for(const [row,n] of [[[1,0,0,3],0],[[1,1,1,3],1],[[1,1,0,-2],2],[[1,1,1,-1],3],
    [[0,-3,0,-3],4],[[.001,.001,0,0],4],[[1,1,1,0],6]]){
    const r=planeWindow(row,box);assert.equal(r.points.length,n);
    for(const p of r.points)assert.ok(Math.abs(r.dist(p))<1e-8&&p.every(v=>v>=-1&&v<=1));
    if(n===6)assert.ok(Math.abs(area(r)-3*Math.sqrt(3))<1e-9);
  }
  assert.throws(()=>planeWindow([0,0,0,0],box));assert.throws(()=>planeWindow([1,1,0],box));
});
test("Pane splitting preserves areas and reverses the order as the camera crosses a divider",()=>{
  const planes=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[1,1,1,.41],[-2,0,0,0]]
    .map((r,i)=>({...planeWindow(r,box),i}));
  for(const d of [1,-1]){
    const pieces=paneOrder(planes,[d,.7,.3]);
    const cut=pieces.findIndex(r=>r.i===0);
    for(const [k,piece] of pieces.entries()){
      const sign=k<cut?-d:d;
      assert.ok(piece.points.every(p=>p[0]*sign>=-1e-9));
    }
    for(const pane of planes){
      const sum=pieces.filter(q=>q.i===pane.i).reduce((s,piece)=>s+area(piece),0);
      assert.ok(Math.abs(sum-area(pane))<1e-9);
    }
  }
});
