import test from "node:test";
import assert from "node:assert/strict";
import { checkTotal,copyShares } from "../models/share-formula.js";

test("Alle drei Meldungen genau einmal in einer Summe erfassen",()=>{
  for(const s of ["=SUMME(B2:B4)","=summe ( b2 : $B4 )","=SUM($B$4:B2)","=B4+B2+B3","=SUMME(B2;B4;B3)"])
    assert.equal(checkTotal(s),true,s);
  for(const s of ["=SUMME(B2:B5)","=B2+B3+B2","=C2+B3+B4","=SUMME(B3:B4)"])
    assert.equal(checkTotal(s),false,s);
  for(const s of ["=20","B2+B3+B4","=B 2+B3+B4","=SUMME(B:B)","=SUMME(1:20)"])
    assert.throws(()=>checkTotal(s),SyntaxError);
});
test("Beim Herunterkopieren ist die Zeile des Nenners fest, der Zähler wechselt",()=>{
  const counts=[12,5,3];
  for(const s of ["=B2/B$5","=$B2/$B$5","= ( b2 / $b$5 )","=$B2/B$5"]){
    const sheet=copyShares(s,counts);
    assert.equal(sheet.issue,"");
    assert.deepEqual(sheet.rows.map(r=>r.value.toString()),["3/5","1/4","3/20"]);
    assert.deepEqual(sheet.rows.map(r=>r.part),[2,3,4]);
  }
  const moving=copyShares("=B2/$B5",counts);
  assert.match(moving.issue,/B6/);
  assert.equal(moving.rows[1].formula,"=B3/$B6");
  assert.equal(moving.rows[1].value,null);
  assert.match(copyShares("=B$2/B$5",counts).issue,/Zähler/);
  assert.match(copyShares("=B2/B$4",counts).issue,/B5/);
  assert.match(copyShares("=B2/B$4",[12,5,0]).rows[0].reason,/null/);
  const added=copyShares("=B2/B$5",[12,5,8]);
  assert.deepEqual(added.rows.map(r=>r.value.mul(100).number()),[48,20,32]);
  assert.throws(()=>copyShares("=B2/20",counts),SyntaxError);
  assert.throws(()=>copyShares("=B2/B5*100",counts),SyntaxError);
  assert.throws(()=>copyShares("=B2/B$5",[0,0,0]),RangeError);
});
