import { parse } from "acorn";
import { build } from "esbuild";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { folder } from "../imports.js";
import { load } from "../../../vision/mathematik/plan.mjs";
import { probes } from "./index.js";
import { primerDefinition } from "./definition.js";

const project=new URL("../../../",import.meta.url);
const resolveDir=fileURLToPath(new URL(".",import.meta.url));
const fileOf=key=>"tools/math/primer/"+(key.startsWith("V")?"bridges":key.split("/")[0].slice(0,-1).padStart(2,"0"))+".js";

// Keep the convenient one-file-per-grade format. Slice by syntax node,
// never by line or by a brace occurring inside a question or function.
// Each question is independently importable in the author's browser.
export function separateQuestions(code,file){
  const body=parse(code,{sourceType:"module",ecmaVersion:"latest",locations:true}).body;
  const imports=body.filter(node=>node.type==="ImportDeclaration");
  const spec=body.at(-1),list=spec.declaration?.declarations;
  if(imports.length!==body.length-1||spec.type!=="ExportNamedDeclaration"||list?.length!==1||
    list[0].init?.type!=="ObjectExpression")throw Error(file+" · Einträge direkt als Objekt exportieren");
  const head=imports.map(n=>code.slice(n.start,n.end)).join("\n");
  return list[0].init.properties.map(node=>{
    if(node.type!=="Property"||node.computed||node.kind!=="init"||typeof node.key.value!=="string")
      throw Error(file+" · Themenpaar in Anführungszeichen angeben");
    const key=node.key.value,line=node.loc.start.line;
    return {key,id:"vor-"+key.replace("/","-"),line,file,
      contents:head+"\nexport default "+code.slice(node.value.start,node.value.end)+";"};
  });
}

async function sources(){
  const files=new Set(Object.keys(probes).map(fileOf));
  const table=new Map();
  for(const file of files){
    const code=await readFile(new URL(file,project),"utf8");
    for(const row of separateQuestions(code,file)){
      if(!Object.hasOwn(probes,row.key)||fileOf(row.key)!==file||table.has(row.id))throw Error(file+" · "+row.key);
      table.set(row.id,row);
    }
  }
  if(table.size!==Object.keys(probes).length)throw Error("Einstiege im Verzeichnis prüfen");
  return table;
}

// The TypeScript loader discards imports unused in this particular
// question before traversing them. In particular a marble in one
// question does not make every question of that year import a marble.
export async function primerLibrary(){
  const table=await sources();
  const contents=[
    'import {primerDefinition} from "./definition.js";',
    "switch (selectedPrimerId){",
    ...Array.from(table.keys(),id=>'case "'+id+'":selectedProbe=require("question:'+id+'").default;break;'),
    "default:throw RangeError('Unbekannter Einstieg');}",
    "selectedPrimerResult=primerDefinition(selectedProbe);"
  ].join("\n");
  const {outputFiles,metafile}=await build({
    absWorkingDir:fileURLToPath(project),stdin:{contents,resolveDir},metafile:true,
    bundle:true,format:"iife",write:false,target:"es2022",minify:true,loader:{".css":"empty"},
    plugins:[{name:"single-question",setup({onResolve,onLoad}){
      onResolve({filter:/^question:/},({path})=>({path:path.slice("question:".length),namespace:"question"}));
      onLoad({filter:/.*/,namespace:"question"},({path})=>({contents:table.get(path).contents,resolveDir,loader:"ts"}));
    }}]
  });
  const plan=load(),topics=[...plan.bridges,...plan.years.flatMap(t=>t.topics)];
  const items=Array.from(table.values(),({key,id,file,line})=>{
    const [topic,from]=key.split("/");
    const q=probes[key];
    const {field}=topics.find(t=>t.id===from).works.find(w=>w.id===q.source);
    const subject=topics.find(t=>t.id===topic).title;
    const {kind,entries}=primerDefinition(q);
    const {imports}=metafile.inputs["question:"+id];
    const modules=imports.filter(i=>i.path.startsWith(folder)).map(i=>i.path.slice(folder.length));
    const primer={key,from,source:q.source,file,line,hint:q.hint,solution:q.solution,transfer:q.transfer};
    return {id,title:q.goal,topic,format:"Vorwissen",subject,field:plan.fields[field],
      entries,kind,primer,modules};
  });
  const source=["globalThis.ascentPrimer=function(selectedPrimerId){",
    "  let selectedPrimerResult,selectedProbe;",outputFiles[0].text,
    "  return selectedPrimerResult;","};"].join("\n");
  return {items,source};
}
