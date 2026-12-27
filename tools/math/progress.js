// An explicit receipt keeps the queue resumable without recording any student activity.
import { readFile,writeFile,access } from "node:fs/promises";
import { load,validate } from "../../vision/mathematik/plan.mjs";
import { execFileSync } from "node:child_process";

const [id, ...note] = process.argv.slice(2);
const plan=load();
const {next}=validate(plan);
if(id!==next || !note.join(" ").trim()) throw new Error("Nächster Auftrag "+next+" braucht einen Prüfbeleg.");
if(/^m/.test(id)){
  await access("src/"+id+"/main.js");
  const work=JSON.parse(await readFile("works/"+id+"/work.json","utf8"));
  if(work.name!==id) throw new Error("Falsches Werk");
  await access("works/"+id+"/"+work.preview);
}
plan.status.completed[id]=note.join(" ");
plan.status.resume=null;
validate(plan);
await writeFile("vision/mathematik/fortschritt.json", JSON.stringify(plan.status,null,2)+"\n");
execFileSync(process.execPath,["vision/mathematik/plan.mjs","render"],{stdio:"inherit"});
