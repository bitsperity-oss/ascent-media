import test from "node:test";
import assert from "node:assert/strict";
import { globeProjection } from "../models/globe-projection.js";

function inside(points,x,y){
  let hit=false;
  for(let i=0,j=points.length-1;i<points.length;j=i++){
    const [a,b]=points[i],[c,d]=points[j];
    if((b>y)!==(d>y)&&x<a+(y-b)*(c-a)/(d-b))hit=!hit;
  }
  return hit;
}
test("Projected cap follows the front ray intersection, including edge-on and high or low cut planes",()=>{
  for(const pitch of [0,.08,.51,1.3,Math.PI/2]){
    for(const h of [-1.1,-1,-.999,-.82,-.15,0,.49,.98,1,1.23]){
      const {cap,near,far,frontZ}=globeProjection(1,h,pitch);
      for(let i=-9;i<=9;i++)for(let j=-9;j<=9;j++){
        const x=i/10,y=j/10,z=frontZ(x,y);
        if(Math.abs(x*x+y*y-1)<.01||Math.abs(z-h)<.004)continue;
        assert.equal(inside(cap,x,y),x*x+y*y<1&&z>h,[h,pitch,x,y,z].join(", "));
      }
      for(const [x,y] of near)assert.ok(Math.abs(frontZ(x,y)-h)<1e-7);
      for(const [x,y] of far)assert.ok(frontZ(x,y)>=h-1e-7);
    }
  }
  assert.throws(()=>globeProjection(1,.5,-.4));
});
