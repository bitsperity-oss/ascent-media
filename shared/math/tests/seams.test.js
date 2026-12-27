import { test } from "node:test";
import assert from "node:assert/strict";
import { schoolPrism,schoolPyramid } from "../models/paper-solid.js";
import { seam } from "../tasks/seams.js";
import { checkAnswer } from "../tasks/answer.js";

test("the selected edges have to meet, a matching length alone is insufficient",()=>{
  for(const {net} of [schoolPrism(),schoolPyramid()]){
    const second=seam("second","",net,{other:"first"});
    for(const [a,b] of net.pairs){
      const s=a+" "+b;
      assert.equal(checkAnswer(second,s).state,"ok");
      assert.equal(checkAnswer(second,[...b].reverse().join("")+"+"+a,{first:s}).state,"retry");
    }
    assert.equal(checkAnswer(second,net.creases[0]+" "+net.boundary[0]).state,"retry");
  }
  const task=seam("cut","",schoolPrism().net);
  assert.match(checkAnswer(task,"BC AE").message,/Länge stimmt/);
});
