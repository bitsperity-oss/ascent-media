// Use the bundler's resolver. Source text searches miss dynamic imports,
// re-exports, stylesheets and dependencies shared across many levels.
import { build } from "esbuild";
import { existsSync,globSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { bundle,commonStyle,fontFiles } from "../../shared/math/build.js";
import { load } from "../../vision/mathematik/plan.mjs";
import { scriptPath } from "../../vision/mathematik/einstiege/index.js";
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
  for(const w of works){
    const opening=scriptPath(w.id);
    files[opening]??={imports:[],exports:[]};
    const main=files[entry(w.id)];
    main.imports.push(commonStyle,...fontFiles,opening);
    const book="src/"+w.id+"/stimme.json";
    if(w.id.startsWith("m06")){
      const studio="shared/math/audio/six/";
      const audio=[studio+"tal.ogg"];
      if(existsSync(join(root,book)))audio.push(book,book.replace(".json",".ogg"),studio+"voice.css");
      for(const path of audio){
        files[path]??={imports:[],exports:[]};
        main.imports.push(path);
      }
      main.imports.push(studio+"desk.js");
    }
  }
  return {files,works,modules};
}

async function main(){
  const {values,positionals}=parseArgs({allowPositionals:true,options:{
    json:{type:"boolean"},build:{type:"boolean"},primer:{type:"boolean"},help:{type:"boolean",short:"h"}
  }});
  if(!positionals.length||values.help) {
    console.log("npm run math:uses -- [--build | --primer] [--json] scenes/roof-journey.js [weitere Dateien …]");
    return;
  }
  const graph=await dependencies();
  const paths=positionals.map(p=>{
    p=p.replaceAll("\\","/").replace(/^\.\//,"");
    return Object.hasOwn(graph.files,p)?p:folder+p;
  });
  let results=indexImports(graph).trace(paths);
  if(values.primer){
    if(values.build)throw Error("Einstiege im lokalen Player öffnen oder mit npm run math:scenes ansehen.");
    const {primerLibrary}=await import("./primer/library.js");
    const {exampleImports}=await import("./example-imports.js");
    const {items}=await primerLibrary();
    results=exampleImports({...graph,works:[],primers:items}).trace(paths);
  }
  if(values.build)for(const {work} of results)await bundle(work.id);
  if(values.json)console.log(JSON.stringify(results.map(({work,route})=>({id:work.id,route,question:work.primer?.key,line:work.primer?.line}))));
  else{
    for(const {work,route} of results){
      const label=work.primer?work.primer.key+" · "+work.primer.file+" Zeile "+work.primer.line:work.id;
      console.log(label+" · "+work.title+"  →  "+route.slice(1).map(p=>p.replace(folder,"")).join("  →  "));
    }
    const names=values.primer?[" Einstieg"," Einstiege"]:[" Werk"," Werke"];
    console.log(results.length+names[Number(results.length!==1)]+(values.build?" neu gebaut":" im Importweg"));
  }
}

if(process.argv[1]===fileURLToPath(import.meta.url))await main();
