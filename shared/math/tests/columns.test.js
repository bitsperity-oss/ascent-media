import test from "node:test";
import assert from "node:assert/strict";
import { numericRow,columns } from "../tasks/columns.js";

test("only complete expressions become table entries, no missing entries represented by zeros",()=>{
  const keys=["a","b","c","d","e","f","g"];
  const row=numericRow({a:"0",b:"−2*3",c:"1/3",d:"   ",e:"1/0",g:"1,2"},keys);
  assert.deepEqual(row.map(x=>x==null?null:String(x)),["0","-6","1/3",null,null,null,"6/5"]);
  assert.throws(()=>columns({xs:[1],ys:[]}));
  assert.throws(()=>columns({xs:[1,2],ys:[2,4],keys:["a","a"]}));
});
