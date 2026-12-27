import { witness,basedOn,equalPair } from "../tasks/witness.js";
import { evaluate } from "../tasks/answer.js";
import test from "node:test";
import assert from "node:assert/strict";

test("Witness-dependent checks use the actual pair after every edit",()=>{
  const list=[witness("u","U"),witness("v","V",(v,read)=>!equalPair(v,read("u"))||"gleich"),
    basedOn("f","Bild",read=>[read("u")[0],0],"Bild prüfen")];
  const values={u:"1/3|-2",v:"1/3|2",f:"(2/6|0)"};
  assert.ok(evaluate(list,values).accepted);
  const a=evaluate(list,{...values,u:"1|2"});
  assert.equal(a.pending,2);
  assert.equal(a.evidence[2].message,"Bild prüfen");
  const b=evaluate(list,{...values,v:"(1/3|-2)"});
  assert.equal(b.evidence[1].message,"gleich");
  assert.equal(evaluate(list,{v:"1|2",f:"1|2"}).pending,0);
  assert.equal(evaluate(list,{...values,u:"1/0|2"}).pending,0);
});
