import test from "node:test";
import assert from "node:assert/strict";
import { sideOffset } from "../core/side-offset.js";
import { meetsLine } from "../core/footprints.js";

test("Upright labels on steep lines · both sides clear the entire text box in every direction",()=>{
  for(let i=0;i<720;i++){
    const theta=i*Math.PI/360,x=Math.cos(theta),y=Math.sin(theta);
    for(const [w,h] of [[92,31],[14,14],[43,82]]){
      const offset=sideOffset([13*x,13*y],[w,h],8);
      const points=[[w,h],[-w,h],[w,-h],[-w,-h]];
      const gap=Math.min(...points.map(([a,b])=>offset-y*a/2+x*b/2));
      assert.ok(Math.abs(gap-8)<1e-10);
      for(const d of [1,-1]){
        assert.equal(meetsLine([-offset*y*d,offset*x*d,w,h],[-300*x,-300*y],[300*x,300*y],10),false);
      }
    }
  }
  assert.throws(()=>sideOffset([0,0],[12,45]),RangeError);
  assert.throws(()=>sideOffset([1,1],[9,-1]),RangeError);
});
