import test from "node:test";
import assert from "node:assert/strict";
import { drum,polar,tau,rotate } from "../models/rotation.js";

const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,x+" ≠ "+y);
test("The wheel composes rotations without changing a radius",()=>{
  for(const a of [-11,0,1.7,tau,5*tau]){
    const p=rotate(polar(5,1.2),a);
    near(Math.hypot(...p),5);near(p[0],5*Math.cos(a+1.2));near(p[1],5*Math.sin(a+1.2));
  }
});
test("A reversal preserves phase and does not change ink already on the spool",()=>{
  const s=drum([[1,0],[0,2]],{speed:tau/4});
  s.advance(1);
  near(s.read().points[0][1],1);
  s.drive(-tau/4);s.advance(1);
  near(s.read().angle,0);near(s.read(.5).angle,tau/8);
  const old=s.traces()[0].at(-1).at(-1);
  s.place(0,[0,-.8]);
  near(old[1],0);near(s.read().points[0][1],-.8);near(s.read().points[1][1],2);
  s.advance(.5);
  const lines=s.traces()[0];
  near(lines.at(-2).at(-1)[1],0);near(lines.at(-1)[0][1],-.8);
  near(lines.at(-1).at(-1)[1],s.read().points[0][1]);
  s.advance(10);
  assert.equal(s.traces()[0].length,1);
  assert.throws(()=>s.read(0));assert.throws(()=>s.advance(-1));
});
