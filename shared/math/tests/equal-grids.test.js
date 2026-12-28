import test from "node:test";
import assert from "node:assert/strict";
import { equalGrids } from "../models/equal-grids.js";

test("Alle 24 Äpfel bleiben beim Umpacken getrennt und dieselben Äpfel erreichen die nächste Kiste",()=>{
  const q=equalGrids(24,[3,6,4,8,12],{x:246,step:37});
  for(let i=0;i<=400;i++){
    const {points,grid}=q.at(i/100);
    assert.equal(points.length,24);
    if(i%100===0){
      assert.equal(grid.rows*grid.cols,24);
      assert.equal(new Set(points.map(p=>p[0])).size,grid.cols);
      assert.equal(new Set(points.map(p=>p[1])).size,grid.rows);
    }else assert.equal(grid,undefined);
    for(const [j,[x,y]] of points.entries())for(const [a,b] of points.slice(j+1)){
      assert.ok(Math.hypot(x-a,y-b)>=q.distance-1e-8);
    }
  }
  for(const n of [1,2,3])for(const direction of [-1,1]){
    const arrived=q.at(n).points;
    q.at(n+direction*1e-7).points.forEach(([x,y],i)=>{
      assert.ok(Math.hypot(x-arrived[i][0],y-arrived[i][1])<.001);
    });
  }
  assert.throws(()=>equalGrids(24,[3,5]),RangeError);
  assert.throws(()=>q.at(5),RangeError);
});
