import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { mkdir,readFile,rename,writeFile } from "node:fs/promises";
import { entry,indexImports } from "./imports.js";

const project=new URL("../../",import.meta.url);
const digest=data=>createHash("sha256").update(data).digest("hex");
const source=path=>digest(readFileSync(new URL(path,project)));
const tools=["scene-cache","scene-catalog","scene-definition","scene-source","drawing-states","imports"];

// Include the complete transitive import tree, even CSS, fonts, and
// helpers shared by many works. Read each file once per build. Keep
// metadata only. The actual drawing code is bundled afresh every time.
export function sceneKeys(graph,{read=source,common=tools.map(name=>"tools/math/"+name+".js")}={}){
  const imports=indexImports(graph),hashes=new Map();
  function file(path){
    if(!hashes.has(path))hashes.set(path,read(path));
    return [path,hashes.get(path)];
  }
  const base=digest(JSON.stringify(common.map(file)));
  return work=>{
    const paths=[entry(work.id),...imports.parts(work.id)].sort();
    return digest(JSON.stringify([base,work,paths.map(file)]));
  };
}

// A single replaceable checkpoint in .look. A partial book never
// replaces the last complete page. If a batch fails, a repeat can
// reuse all successfully inspected entries, including empty ones.
export async function sceneCache(graph,file,{fresh=false}={}){
  const keyOf=sceneKeys(graph);
  const items=new Map();
  if(!fresh){
    try{
      const data=JSON.parse(await readFile(file,"utf8"));
      if(Array.isArray(data))for(const row of data){
        if(!row||!Array.isArray(row.meta?.entries)||!["film","drawing"].includes(row.meta.kind))continue;
        if(row.check!==digest(JSON.stringify([row.key,row.meta])))continue;
        items.set(row.key,row);
      }
    }catch(error){
      if(error.code!=="ENOENT"&&!(error instanceof SyntaxError))throw error;
    }
  }
  const live=new Map();
  function lookup(work){
    const key=keyOf(work),row=items.get(key);
    if(row)live.set(key,row);
    return row?.meta;
  }
  function save(work,meta){
    const key=keyOf(work);
    live.set(key,{key,meta,check:digest(JSON.stringify([key,meta]))});
  }
  async function flush(){
    const tmp=new URL("./.scene-index-"+process.pid+".tmp",file);
    await mkdir(new URL("./",file),{recursive:true});
    await writeFile(tmp,JSON.stringify([...live.values()]));
    await rename(tmp,file);
  }
  return {lookup,save,flush};
}
