import test from "node:test";
import assert from "node:assert/strict";
import { typeset,pow,root,frac,parens,sub } from "../view/notation.js";
const ctx={save(){},restore(){},measureText(t){return {width:parseFloat(this.font.split(" ")[1])*t.length*.6};}};
test("Compound math reserves room for nested scripts, radical bars and fraction rules",()=>{
  const measure=n=>typeset(ctx,n,40,"#000");
  const a=measure("a"),b=measure(pow("a",frac("m","n")));
  assert.ok(b.up>a.up&&b.down===a.down);
  const c=measure(root(pow("a",frac("m","n")),"k"));
  assert.ok(c.up>b.up&&c.w>b.w);
  const d=measure(parens(sub("x","0")));
  assert.ok(d.down>a.down&&d.up>a.up&&d.w>a.w);
  assert.throws(()=>measure([]));
});
