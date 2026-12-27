import assert from "node:assert/strict";
import test from "node:test";
import { Fraction } from "../core/numbers.js";
import { euros,ledger } from "../models/balance.js";

test("rounding and settlement are separate from the recurring balance",()=>{
  assert.equal(euros(Fraction.decimal("1,005")),"1,01 €");
  assert.equal(euros(Fraction.decimal("-1.005")),"−1,01 €");
  const opts={initial:200,rate:3,periods:4};
  assert.deepEqual(ledger(opts).slice(0,3).map(r=>euros(r.value)),["206,00 €","212,18 €","218,55 €"]);
  const savings=ledger({...opts,deposit:10});
  assert.equal(savings.find(r=>r.value.sub(250).n>0n).period,4);
  assert.ok(savings[2].value.equals(Fraction.decimal("249.4544")));
  assert.ok(ledger({...opts,deposit:10,roundEach:true})[2].value.equals(Fraction.decimal("249.45")));
  const debt=ledger({initial:200,rate:5,periods:3,payment:110});
  assert.deepEqual(debt.map(r=>Number(r.value.n)),[100,0,0]);
  assert.ok(debt[1].transfer.equals(-105));
});
