import test from "node:test";
import assert from "node:assert/strict";
import { house,faceArea,painterOrder,plate } from "../models/hinges.js";
import { distance } from "../models/plane.js";
function near(x,y){assert.ok(Math.abs(x-y)<1e-8,x+" ≠ "+y);}
test("Bark panels remain rigid and connected throughout both folds",()=>{
  const flat=house(0);
  assert.ok(flat.every(p=>p.vertices.every(v=>v[2]===0)));
  for(let k=0;k<=50;k++){
    const pose=house(k/50);
    for(const [i,p] of pose.entries()){
      near(faceArea(p.vertices),faceArea(flat[i].vertices));
      for(const [j,a] of p.vertices.entries())for(const [l,b] of p.vertices.entries()){
        near(distance(a,b),distance(flat[i].vertices[j],flat[i].vertices[l]));
        assert.ok(a[2]>=-1e-8);
      }
    }
    for(const suffix of ["-1","1"]){
      const wall=pose.find(p=>p.name==="wall"+suffix),roof=pose.find(p=>p.name==="roof"+suffix);
      for(const x of [0,4])near(distance(wall.at([x,wall.h]),roof.at([x,0])),0);
    }
    const parts=painterOrder(pose,[.3,.7,.5]);
    near(parts.reduce((s,f)=>s+faceArea(f.vertices),0),pose.reduce((s,f)=>s+faceArea(f.vertices),0));
  }
});
test("Every edge in the closed house is shared by exactly two panels",()=>{
  const edges=new Map();
  const id=v=>v.map(x=>Math.round(x*1e8)).join(",");
  for(const {vertices} of house(1))vertices.forEach((v,i)=>{
    const key=[id(v),id(vertices[(i+1)%vertices.length])].sort().join("|");
    edges.set(key,1+(edges.get(key)??0));
  });
  assert.equal(edges.size,15);assert.ok([...edges.values()].every(n=>n===2));
});
test("An intersecting face is split across both sides of a divider",()=>{
  const flat=plate("floor",[-1,-1,0],[1,0,0],[0,1,0],2,2);
  const wall=plate("wall",[0,-1,-1],[0,1,0],[0,0,1],2,2);
  const parts=painterOrder([flat,wall],[1,1,1]);
  assert.deepEqual(parts.map(p=>p.plate.name),["wall","floor","wall"]);
  near(faceArea(parts[0].vertices),2);
});
