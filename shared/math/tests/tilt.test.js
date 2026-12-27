import test from "node:test";
import assert from "node:assert/strict";
import { tilt } from "../models/tilt.js";

test("All 343 three-rail configurations agree with the exact fourth height and floor section",()=>{
  for(let a=0;a<=6;a++)for(let b=0;b<=6;b++)for(let c=0;c<=6;c++){
    const {E,section,fourth,floor,wall,anchors}=tilt(a,b,c);
    for(const q of [...anchors,[6,6,fourth]])assert.ok(E.contains(q));
    assert.ok(section.points.every(q=>Math.abs(section.dist(q))<1e-9));
    const heights=[a,b,c,fourth],zero=heights.filter(x=>x===0).length;
    assert.equal(floor.kind,zero===4?"face":zero>=2||fourth<0?"segment":zero?"point":"empty");
    assert.equal(wall.kind,(b===0&&fourth<0)||(b===6&&fourth>6)?"point":"segment");
  }
  assert.throws(()=>tilt(-1,4,0));
});
