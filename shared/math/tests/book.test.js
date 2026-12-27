import test from "node:test";
import assert from "node:assert/strict";
import { gridLayout } from "../view/book.js";
test("typed and tapped ledger cells have identical addresses",()=>{
  const {pick,cell}=gridLayout([1,4,3],4,{x:10,y:15,width:480,h:55});
  for(let i=0;i<4;i++)for(let j=0;j<3;j++)assert.deepEqual(pick(...cell(i,j)),[i,j]);
  for(const p of [[9,100],[490,220],[110,14],[243,235]])assert.equal(pick(...p),null);
  assert.deepEqual(pick(70,70),[1,1]);
  assert.throws(()=>gridLayout([-2,3],4));
});
