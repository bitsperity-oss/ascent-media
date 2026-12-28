import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { load } from "../../../vision/mathematik/plan.mjs";

test("the optional reader and its design ship together, including indirectly used notation",()=>{
  const plan=load(),active=new Set();
  for(const group of [...plan.bridges,...plan.years.flatMap(t=>t.topics)]){
    for(const {id} of group.works){
      if(!Object.hasOwn(plan.status.completed,id))continue;
      const read=name=>readFileSync(new URL("../../../works/"+id+"/"+name,import.meta.url),"utf8");
      const present=read("main.js").includes("http://www.w3.org/1998/Math/MathML");
      assert.equal(read("style.css").includes(".formula-sheet"),present,id);
      if(present)active.add(id);
    }
  }
  for(const id of ["m07f02","m09c08","m09h02","m09j04","m10h04","m11f02","m12d04","m12f04"]){
    assert.ok(active.has(id),id+" braucht die Lesefassung");
  }
});
