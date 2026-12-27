import test from "node:test";
import assert from "node:assert/strict";
import { shower } from "../models/rain.js";
test("one simultaneous rain window, no double count or water before arrival",()=>{
  const s=shower();
  assert.deepEqual(s.events,shower().events);
  assert.equal(s.catchment(313,54,0),0);
  assert.ok(s.catchment(313)>=32);
  assert.ok(s.catchment(395)<s.catchment(313));
  assert.ok(s.catchment(655)>s.catchment(152));
  for(let x=80;x<=680;x+=10){
    assert.ok(s.catchment(x)<=60);
    assert.ok(s.catchment(x,54,4)<=s.catchment(x));
  }
  assert.equal(s.catchment(380,380),8*2*4+48+7);
});
