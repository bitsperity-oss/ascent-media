import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { load } from "../../../vision/mathematik/plan.mjs";
import { workCode,workId } from "../../../tools/math/work-code.js";

const plan=load(),ids=plan.years.flatMap(y=>y.topics.flatMap(t=>t.works.map(w=>w.id)));

test("Lesson codes name one work independently of its position in a playlist",()=>{
  const codes=ids.map(workCode);
  assert.equal(new Set(codes).size,ids.length);
  for(const id of ids){
    const code=workCode(id);
    assert.ok(code,id);
    assert.equal(workId(code),id);
    assert.equal(workId(code.toLowerCase()),id);
  }
  for(const route of ["6A","7F","V1","MV01","6X11","tal/6","6A13/2","06A13","6A013","m06a13","13L1","14A01"])assert.equal(workId(route),undefined);
});
test("All lesson references in the grade six trial guide resolve to a work",()=>{
  const guide=readFileSync(new URL("../../../vision/mathematik/Erprobung-6.md",import.meta.url),"utf8");
  const refs=[...guide.matchAll(/\b6[A-L]\d\d\b/g)];
  assert.ok(refs.length>12);
  for(const [code] of refs)assert.ok(ids.includes(workId(code)),code);
  assert.equal(workId("6A13"),"m06a13");
});
