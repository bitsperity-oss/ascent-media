import { included } from "../models/oblique.js";
import { rad } from "../models/geometry.js";
import test from "node:test";
import assert from "node:assert/strict";

const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8);
test("The altitude works inside, on and outside the baseline",()=>{
  for(const [b,c,alpha] of [[5,8,60],[5,7,90],[9,4,36],[6,9,119],[8,5,170],[7,10,9]]){
    const t=included(b,c,alpha);
    near(t.h,t.a*Math.sin(rad(t.beta)));
    near(t.a*t.a,b*b+c*c-2*b*c*Math.cos(rad(alpha)));
    near(t.beta+t.gamma+alpha,180);
    near(t.a/Math.sin(rad(alpha)),t.c/Math.sin(rad(t.gamma)));
    near(t.area,b*t.a*Math.sin(rad(t.gamma))/2);
  }
  near(included(5,8,60).a,7);
  assert.ok(included(9,4,36).beta>90);
  assert.throws(()=>included(3,5,180));
});
