import test from "node:test";
import assert from "node:assert/strict";
import { sphere,sphereThrough } from "../models/sphere.js";
import { checkAnswer } from "../tasks/answer.js";
import { sphereEquation,readSphere } from "../tasks/sphere-equation.js";

test("Check an implicit sphere algebraically up to any nonzero rational factor",()=>{
  const E=sphereEquation("s","K",sphere([1,1,1],3));
  for(const raw of ["(x-1)^2+(y-1)^2+(z-1)^2=9","9=(1-x)²+(y-1)²+(z-1)²",
    "x²+y²+z²=6+2(x+y+z)","-x²-y²-z²+2x+2y+2z=-6",
    "xy+0,5x²+0,5y²+0,5z²=3+x+y+z+yx"])
    assert.equal(checkAnswer(E,raw).state,"ok",raw);
  for(const raw of ["x²+y²+z²=6+2(x+y+z)+1/10000000000","(x+1)²+(y-1)²+(z-1)²=9",
    "x²+y²+z²=3","z+y+x=1","x+x²+3y²+z²=1","x²+y²+z²+xy=9","x²+y²+z²=0","0=0","=0",
    "(x²+y²+z²=6+2(x+y+z))","y/y+x²+y²+z²=7+2(x+y+z)","(x²+y²+z²-6-2(x+y+z))²=0"])
    assert.notEqual(checkAnswer(E,raw).state,"ok",raw);
  const K=sphereThrough(["1/2",1,3],[1,1,4]);
  const raw="(2x-1)²+4(y-1)²+4(z-3)²=5";
  assert.deepEqual(readSphere(raw),{M:K.M,radius2:K.radius2});
  assert.equal(checkAnswer(sphereEquation("k","K",K),raw).state,"ok");
});
