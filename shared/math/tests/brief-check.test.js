import test from "node:test";
import assert from "node:assert/strict";
import { number,choice,multi,writing } from "../tasks/answer.js";
import { briefCheck } from "../tasks/brief-check.js";

const fields=[number("x","Wert","1/2"),choice("s","Grund",{a:"A",b:"B"},"a")];

test("syntax, missing input and substantive feedback are different",()=>{
  const trial=briefCheck(fields);
  assert.equal(trial.compare(),false);
  assert.equal(trial.check().pending,0);
  trial.edit("x","1/");trial.check();
  assert.equal(trial.assisted,false);
  trial.edit("s","b");trial.check();
  assert.equal(trial.assisted,true);
  trial.edit("s","a");trial.edit("x","0,5");trial.check();
  assert.equal(trial.status(),"assisted");
});

test("returning to an explanation keeps an earlier success until it is edited",()=>{
  const trial=briefCheck(fields);
  trial.edit("s","a");trial.edit("x","3/6");trial.check();
  trial.help();
  assert.equal(trial.edit("s","a"),false);
  assert.equal(trial.status(),"solo");
  trial.edit("s","b");
  assert.equal(trial.shown,false);
  assert.equal(trial.status(),"practice");
  trial.edit("s","a");trial.check();
  assert.equal(trial.status(),"assisted");
  assert.equal(briefCheck(fields).status(),"open");
});

test("seeing an answer never awards credit, even when pressing Enter again",()=>{
  const spec=multi("m","Mehrere",{a:"A",b:"B",c:"C"},["a","b"]);
  const trial=briefCheck([spec]);
  trial.showHint();assert.ok(trial.compare());
  assert.equal(trial.status(),"viewed");assert.equal(trial.solved,false);
  trial.check();assert.equal(trial.status(),"viewed");
  const values=["a","b"];
  trial.edit("m",values);values.pop();
  assert.equal(trial.shown,false);
  assert.equal(trial.check().accepted,true);
  assert.equal(trial.status(),"assisted");
  assert.equal(trial.edit("m",["a","b"]),false);
  assert.throws(()=>trial.edit("x",1));
  assert.throws(()=>briefCheck([]));
  assert.throws(()=>briefCheck([spec,spec]));
  assert.throws(()=>briefCheck([writing("p","Beweis")]));
});
