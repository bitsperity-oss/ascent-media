import test from "node:test";
import assert from "node:assert/strict";
import { quadratic,vertexForm } from "../models/quadratic.js";
import { bezier } from "../view/parabola.js";

test("Every point on the stroke belongs to the graph, including partial and asymmetric intervals",()=>{
  for(const f of [quadratic(2,-8,6),vertexForm(-2,3,1),vertexForm(1,-1,0)]){
    for(const [a,b] of [[-5,1],[2,2],[0,9],[-3,5]]){
      const [A,B,C]=bezier(f,a,b);
      for(let i=0;i<=40;i++){
        const t=i/40,u=1-t;
        const [x,y]=A.map((v,j)=>u*u*v+2*u*t*B[j]+t*t*C[j]);
        assert.ok(Math.abs(y-f.value(x))<1e-10);
      }
    }
  }
});
