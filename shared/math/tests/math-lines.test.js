import test from "node:test";
import assert from "node:assert/strict";
import { mathLines } from "../view/math-lines.js";
import { motion } from "../core/motion.js";
import { palette } from "../material/editions.js";

function sample(t,calm){
  const words=[];
  const ctx={globalAlpha:1,save(){},restore(){},translate(){},scale(){},rotate(){},
    setLineDash(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},measureText:()=>({width:42}),
    fillText:s=>words.push(s)};
  mathLines(ctx,palette("linen"),motion(t,calm),[[0,"Start"],[0,"Mitte"],[0,"Ende"],[5,"Später"]]);
  return words;
}
test("A still worksheet renders every zero-time row but never leaks a future film step",()=>{
  for(const calm of [false,true]){
    assert.deepEqual(sample(0,calm),["Start","Mitte","Ende"]);
    assert.deepEqual(sample(5,calm),["Start","Mitte","Ende"]);
    assert.deepEqual(sample(7,calm),["Start","Mitte","Ende","Später"]);
  }
});
