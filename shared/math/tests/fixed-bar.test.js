import test from "node:test";
import assert from "node:assert/strict";
import { fixedBar } from "../view/fixed-bar.js";

import { histogram,histScale } from "../view/histogram.js";
import { palette } from "../material/editions.js";
import { unitBins } from "../models/histogram.js";

// Observe what reaches the actual canvas API, including partial opacity.
function recordBars(){
  const marks=[],stack=[];
  const ctx=new Proxy({
    globalAlpha:.75,
    save(){stack.push(this.globalAlpha);},
    restore(){this.globalAlpha=stack.pop();},
    roundRect(x,y,w,h){marks.push({x,y,w,h,alpha:this.globalAlpha});},
    measureText(text){return {width:String(text).length*11};}
  },{get:(state,key)=>state[key]??(()=>{})});
  return {ctx,marks};
}

test("emphasis never changes bar endpoints, sign or surrounding opacity",()=>{
  for(const tip of [15,230,99.99]){
    const {ctx,marks}=recordBars();
    const before=ctx.globalAlpha;
    for(const phase of [0,.5,1,.25]){
      fixedBar(ctx,4,12,100,tip,"#567123",{phase,opacity:.6});
      assert.equal(ctx.globalAlpha,before);
    }
    assert.equal(marks.length,4);
    for(const {x,y,w,h,alpha} of marks){
      assert.deepEqual([x,y,w,h],[4,Math.min(100,tip),8,Math.abs(100-tip)]);
      assert.ok(alpha>0&&alpha<=before*.6);
    }
    assert.ok(marks[0].alpha<marks[3].alpha&&marks[3].alpha<marks[1].alpha&&marks[1].alpha<marks[2].alpha);
  }
  const {ctx,marks}=recordBars();
  fixedBar(ctx,0,9,80,80,"#565656");
  fixedBar(ctx,3,3,80,40,"#565656");
  assert.deepEqual(marks,[]);
});

test("the shaded area of four coin tosses stays one throughout a staggered reveal",()=>{
  const p=palette("linen"),g=histScale(4,{max:.41});
  const bins=unitBins([1,4,6,4,1].map(n=>n/16));
  for(let i=0;i<=100;i++){
    const {ctx,marks}=recordBars();
    const phase=b=>Math.min(1,Math.max(0,(i-15*b.i)/40));
    histogram(ctx,p,g,bins,{phase,focus:b=>b.i===2});
    assert.equal(marks.length,5);
    assert.ok(Math.abs(marks.reduce((s,{w,h})=>s+w*h,0)/(g.sx*g.sy)-1)<1e-12);
    assert.equal(marks[2].y,g.y(6/16));
  }
});
