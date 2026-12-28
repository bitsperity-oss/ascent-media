import {test} from "node:test";
import assert from "node:assert/strict";
import {Fraction} from "../core/numbers.js";
import {evaluate} from "../tasks/answer.js";
import {practiceBook} from "../models/practice-book.js";
import {cordOrder} from "../models/cord-orders.js";
import {ropeSheets} from "../../../src/m06d12/orders.js";

test("Counting templates and reconstructing a whole return distinct quantities at equal numerical values",()=>{
  for(let n=2;n<=12;n++)for(let m=2;m<=9;m++)for(let a=1;a<n;a++)for(let b=1;b<m;b++){
    if(a*m<=b*n)continue;
    const left=[a,n],right=[b,m];
    const get=key=>cordOrder(key,left,right);
    const measure=get("measure"),whole=get("whole");
    assert.equal(measure.unit,"copies");
    assert.equal(whole.unit,"metres");
    assert.ok(whole.result.equals(measure.result));
    assert.ok(measure.length.equals(new Fraction(a,n)));
    assert.ok(whole.length.equals(new Fraction(a*m,n*b)));
    assert.ok(whole.piece.mul(whole.b.n).equals(whole.a));
    assert.ok(whole.piece.mul(whole.b.d).equals(whole.length));
    assert.ok(measure.piece.mul(measure.full).add(measure.rest).equals(measure.a));
    assert.ok(measure.rest.n>=0n&&measure.rest.sub(measure.b).n<0n);
    assert.ok(measure.rest.div(measure.b).equals(measure.tail));
    assert.ok(get("gap").length.add(measure.b).equals(measure.a));
    assert.ok(get("join").length.sub(measure.b).equals(measure.a));
    assert.ok(get("part").piece.mul(Number(measure.b.n)).equals(get("part").length));
  }
  for(const [a,b] of [[[1,2],[0,2]],[[1,2],[1,1]],[[2,4],[1,2]],[[1,2],[2,3]]])
    assert.throws(()=>cordOrder("measure",a,b));
  assert.equal(String(cordOrder("whole",[6,8],[2,4]).piece),"3/4");
  assert.throws(()=>cordOrder("constructor",[3,4],[1,2]));
});

test("Every note at the boathouse needs the right operation, amount AND unit",()=>{
  const sheets=ropeSheets();
  const {pages,similar}=practiceBook(sheets);
  assert.equal(pages.length,15);
  for(const {step,index} of pages){
    const {q,fields,solution}=step;
    const [op,,unit]=fields;
    const values={op:q.symbol,amount:String(q.result),unit:q.unit};
    assert.ok(evaluate(fields,values).accepted);
    assert.ok(solution.includes(String(q.result)),step.title);
    for(const [op,amount] of Object.entries(q.results))if(op!==q.symbol&&!amount.equals(q.result)){
      const answer=evaluate(fields,{...values,op,amount:String(amount)});
      assert.match(answer.evidence[1].message,/andere Aufgabe/);
      assert.notEqual(answer.evidence[0].message,answer.evidence[1].message);
    }
    const next=pages[similar(index)].step;
    assert.equal(step.idea,next.idea);
    assert.ok(!q.a.equals(next.q.a)||!q.b.equals(next.q.b),step.title);
    assert.ok(q.result.n%q.result.d||q.idea!=="measure");
    const wrong={...values,amount:op.options[q.symbol]};
    assert.equal(evaluate(fields,wrong).evidence[1].state,"syntax");
    for(const k of Object.keys(op.options))for(const u of Object.keys(unit.options)){
      for(const amount of [...Object.values(q.results).map(String),"0","1",String(q.full),String(q.tail)]){
        const result=evaluate(fields,{op:k,unit:u,amount});
        assert.equal(result.accepted,k===values.op&&u===values.unit&&amount===values.amount,step.title+" · "+amount);
        for(const e of result.evidence)assert.doesNotMatch(e.message,/undefined|NaN/);
      }
    }
  }
  assert.ok(pages.slice(0,5).every(p=>p.step.q.a.equals(new Fraction(3,4))&&p.step.q.b.equals(new Fraction(1,2))));
});
