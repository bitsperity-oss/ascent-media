// Use the bundler's resolver. Source text searches miss dynamic imports,
// re-exports, stylesheets and dependencies shared across many levels.
import { build } from "esbuild";
import { existsSync,globSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { bundle,commonStyle,fontFiles } from "../../shared/math/build.js";
import { load } from "../../vision/mathematik/plan.mjs";
import { entry,folder,indexImports } from "./imports.js";

const root=fileURLToPath(new URL("../../",import.meta.url));
export async function dependencies() {
  const plan=load();
  const topics=[...plan.years.flatMap(y=>y.topics),...plan.bridges];
  const works=topics.flatMap(t=>t.works.filter(w=>existsSync(join(root,entry(w.id)))).map(w=>({
    id:w.id,title:w.title,topic:t.id,subject:t.title,format:plan.formats[w.format].name,
    field:plan.fields[w.field]
  })));
  const modules=globSync(folder+"**/*.{js,css}",{cwd:root,exclude:[folder+"tests/**",folder+"build.js"]})
    .map(p=>p.replaceAll("\\","/")).sort();
  const entries=[...modules,...works.map(w=>entry(w.id))];
  // Every module is also an entry to expose public names and as yet unused
  // drawing tools. Keep the extension in 'out' so tray.js and tray.css coexist.
  const {metafile}=await build({
    absWorkingDir:root,entryPoints:entries.map(path=>({in:path,out:path})),
    outdir:".look/math/graph",bundle:true,format:"esm",target:"es2022",splitting:true,
    write:false,metafile:true,external:["*.woff2"],logLevel:"silent"
  });
  const files={};
  for(const [path,input] of Object.entries(metafile.inputs)){
    const imports=input.imports.filter(i=>!i.external).map(i=>i.path);
    files[path]={imports:[...new Set(imports)],exports:[]};
  }
  for(const output of Object.values(metafile.outputs)){
    if(output.entryPoint&&output.exports?.length)files[output.entryPoint].exports=output.exports;
  }
  for(const font of fontFiles)files[font]={imports:[],exports:[]};
  for(const w of works) files[entry(w.id)].imports.push(commonStyle,...fontFiles);
  return {files,works,modules};
}

async function main(){
  const {values,positionals}=parseArgs({allowPositionals:true,options:{
    json:{type:"boolean"},build:{type:"boolean"},help:{type:"boolean",short:"h"}
  }});
  if(!positionals.length||values.help) {
    console.log("npm run math:uses -- [--build] [--json] scenes/roof-journey.js [weitere Dateien …]");
    return;
  }
  const graph=await dependencies();
  const paths=positionals.map(p=>{
    p=p.replaceAll("\\","/").replace(/^\.\//,"");
    return Object.hasOwn(graph.files,p)?p:folder+p;
  });
  const results=indexImports(graph).trace(paths);
  if(values.build)for(const {work} of results)await bundle(work.id);
  if(values.json)console.log(JSON.stringify(results.map(({work,route})=>({id:work.id,route}))));
  else{
    for(const {work,route} of results){
      console.log(work.id+" · "+work.title+"  →  "+route.slice(1).map(p=>p.replace(folder,"")).join("  →  "));
    }
    console.log(results.length+(results.length===1?" Werk":" Werke")+(values.build?" neu gebaut":" im Importweg"));
  }
}

if(process.argv[1]===fileURLToPath(import.meta.url))await main();
