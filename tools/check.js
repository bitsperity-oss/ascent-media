// Run the official strict checker on disjoint groups. The CLI remembers
// names within one invocation, so all copies of a name must stay together.
import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { availableParallelism } from "node:os";
import { join } from "node:path";
import { DESCRIPTION,readWorkJson } from "@bitsperity/ascent-work";
import { checkerGroups } from "./checker-groups.js";

const paths=process.argv.slice(2);
if(!paths.length)throw Error("No work folders to check");
const inputs=[];
for(const folder of paths){
  let name;
  try { name=readWorkJson(await readFile(join(folder,DESCRIPTION),"utf8")).name; }
  catch { /* Leave invalid folders in the batch for the CLI's diagnostics. */ }
  inputs.push({folder,name});
}
const batches=checkerGroups(inputs,Math.min(3,availableParallelism()));
const results=await Promise.all(batches.map(batch=>new Promise((resolve,reject)=>{
  const child=spawn("ascent-work",["--strict",...batch],{stdio:"inherit"});
  child.on("error",reject);
  child.on("close",code=>{
    if(code!==0)console.error("Strict check failed in batch beginning with "+batch[0]);
    resolve(code??1);
  });
})));
if(results.some(code=>code!==0))process.exitCode=1;
