import test from "node:test";
import assert from "node:assert/strict";
import { splitSquare,differenceSquare,edgesOf,overlaps,tile } from "../models/dissection.js";
import { signedArea } from "../models/polygon.js";
test("whole planks, both mixed rectangles and one corner",()=>{
  for(const [a,b] of [[6,2],[5,5],[2,9],[4.5,2.1]]){
    const tiles=splitSquare(a,b);
    let sum=0;
    for(const [i,t] of tiles.entries()){
      sum+=signedArea(edgesOf(t));
      for(const q of tiles.slice(i+1))assert.ok(!overlaps(t,q));
    }
    assert.ok(Math.abs(sum-(a+b)**2)<1e-9);
  }
  assert.ok(overlaps(tile(1,1,1,3,3),tile(2,2,2,2,2)));
});
test("the moving strip remains intact and disjoint, including the turn",()=>{
  for(const [a,b] of [[8,3],[8,7.99],[6,.1],[4,2],[4,3]]){
    for(let i=0;i<=300;i++){
      const [base,strip]=differenceSquare(a,b,i/300);
      assert.ok(!overlaps(base,strip));
      assert.ok(Math.abs(signedArea(edgesOf(base))+signedArea(edgesOf(strip))-(a-b)*(a+b))<1e-9);
      if(i===300)for(const [x,y] of edgesOf(strip)){
        assert.ok(x>=a-1e-9&&x<=a+b+1e-9&&y>=b-1e-9&&y<=a+1e-9);
      }
    }
  }
  assert.throws(()=>differenceSquare(3,3,0));
});
import { inLine } from "../scenes/square.js";
import { motion } from "../core/motion.js";
test("separating the deck does not hide either mixed term",()=>{
  for(const calm of [false,true])for(let i=0;i<=320;i++){
    const parts=inLine(motion(i/10,calm));
    for(const [j,p] of parts.entries()){
      for(const q of parts.slice(j+1))assert.ok(!overlaps(p,q));
    }
  }
});
