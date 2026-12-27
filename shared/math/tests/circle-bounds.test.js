import { test } from "node:test";
import assert from "node:assert/strict";
import { circleBounds } from "../models/circle-bounds.js";
import { signedArea } from "../models/polygon.js";
import { distance,interpolate } from "../models/plane.js";
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,x+" ≠ "+y);
test("both polygon perimeters and areas enclose the circle and tighten under doubling",()=>{
  for(const r of [.25,1,7]){
    const center=[13,-4];
    let last;
    for(let n=3;n<=384;n*=2){
      const shape=circleBounds(n,r);
      const {inner,outer}=shape.points(center);
      for(const [i,p] of inner.entries()){
        near(distance(p,center),r);
        near(distance(p,interpolate(outer[(i+n-1)%n],outer[i],.5)),0);
        if(last&&i%2===0)near(distance(p,last.points(center).inner[i/2]),0);
      }
      for(const [poly,values] of [[inner,shape.inside],[outer,shape.outside]]){
        near(Math.abs(signedArea(poly)),values.area);
        near(n*distance(poly[0],poly[1]),values.perimeter);
      }
      for(const [key,value] of [["perimeter",2*Math.PI*r],["area",Math.PI*r*r]]){
        assert.ok(shape.inside[key]<value&&shape.outside[key]>value);
        if(last)assert.ok(last.inside[key]<shape.inside[key]&&last.outside[key]>shape.outside[key]);
      }
      last=shape;
    }
  }
  assert.throws(()=>circleBounds(2),RangeError);
  assert.throws(()=>circleBounds(3,0),RangeError);
});
test("working estimates for the 24-gon",()=>{
  const {inside,outside}=circleBounds(24);
  near(inside.perimeter,6.265257226562476);
  near(outside.perimeter,6.319319884195);
});
