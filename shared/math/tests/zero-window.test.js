import test from "node:test";
import assert from "node:assert/strict";
import { zeroWindow } from "../view/zero-window.js";
import { pieces } from "../models/plane.js";
import { palette } from "../material/editions.js";

test("A hole in a zero search cannot create a point or a segment across two signs",()=>{
  const z=zeroWindow(x=>{assert.notEqual(x,0);return 1/x;},[-1,1],[-4,4],{exclude:[0]});
  assert.equal(z.mark(null,palette("linen"),0),null);
  const arcs=pieces(z.g,z.value,{exclude:[0]});
  assert.equal(arcs.length,2);
  assert.ok(arcs[0].every(([x,y])=>x<z.g.x(0)&&y>z.g.y(0)));
  assert.ok(arcs[1].every(([x,y])=>x>z.g.x(0)&&y<z.g.y(0)));
  assert.throws(()=>zeroWindow(x=>x,[1,2],[0,2]));
});
