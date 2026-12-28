import test from "node:test";
import assert from "node:assert/strict";
import { aperture } from "../view/aperture.js";

function context(){
  let depth=0,box;
  return {save(){depth++;},restore(){depth--;},get depth(){return depth;},
    rect(...r){box=r;},get box(){return box;},clip(){},beginPath(){},
    globalAlpha:1,translate(){},rotate(){},scale(){}};
}

test("all four corners of tilted copies stay inside the visible slot before letters appear",()=>{
  const ctx=context(),frame=[55,103,639,135];
  aperture(ctx,frame,fits=>{
    assert.equal(ctx.depth,1);
    assert.deepEqual(ctx.box,frame);
    assert.equal(fits(90,128,70,50),true);
    assert.equal(fits(90,128,70,50,.03),false);
    assert.throws(()=>fits(95,130,-20,1),RangeError);
    for(let i=0;i<481;i++){
      const a=i/480*Math.PI*2;
      for(const [x,y] of [[61,150],[530,131],[653,166],[102,199],[199,214],[300,160]]){
        let inside=true;
        for(const u of [-48,48])for(const v of [-20,20]){
          const X=x+u*Math.cos(a)-v*Math.sin(a),Y=y+u*Math.sin(a)+v*Math.cos(a);
          if(X<55||X>694||Y<103||Y>238)inside=false;
        }
        assert.equal(fits(x,y,96,40,a),inside);
      }
    }
  });
  assert.throws(()=>aperture(ctx,[0,0,0,8],()=>{}),RangeError);
  assert.throws(()=>aperture(ctx,frame,()=>{throw Error("Abbruch");}),/Abbruch/);
  assert.equal(ctx.depth,0);
});
