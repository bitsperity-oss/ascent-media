import test from "node:test";
import assert from "node:assert/strict";
import { exercises } from "../../../tools/math/exercise-source.js";

test("Werkstattprobe nur für ausdrücklich genannte Aufgaben, Abnahme unverändert",()=>{
  const works=[{id:"m06a01",format:"K"},{id:"m06a02",format:"D"},{id:"m06a03",format:"E"}];
  const plan={years:[{topics:[{id:"6A",works}]}],bridges:[],status:{completed:{m06a01:{}}}};
  assert.deepEqual(exercises(["6A"],{plan}),["m06a01"]);
  assert.throws(()=>exercises(["m06a02"],{plan}),/fertige/);
  const draft={draft:true,plan};
  assert.deepEqual(exercises(["m06a02","m06a02","m06a01"],draft),["m06a02","m06a01"]);
  for(const key of [[],["*"],["6A"],["m06a03"],["m99q99"]])
    assert.throws(()=>exercises(key,draft),/Aufgabe/);
  assert.deepEqual(exercises([],{plan}),["m06a01"]);
});
