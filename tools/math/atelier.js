// Static workshops. All pages work offline inside a checkout.
import { readFile,writeFile,mkdir } from "node:fs/promises";
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import { dependencies } from "./dependencies.js";
import { primerLibrary } from "./primer/library.js";
import { commonStyle } from "../../shared/math/build.js";
const destination=new URL("../../.look/math/",import.meta.url);
const read=name=>readFile(new URL(name,import.meta.url),"utf8");

// The handbook is the only place to maintain didactic examples. Pair each
// named export with an actual import path in one of the linked examples.
async function handbook() {
  const entries=[];
  for(const row of (await read("../../shared/math/README.md")).split("\n")){
    if(!row.startsWith("| "))continue;
    const [,title,links,note]=row.split("|").map(s=>s.trim());
    const ids=[...links.matchAll(/src\/(m\w+)\/(?:main|tour)\.js/g)].map(m=>m[1]);
    const pairs=[...links.matchAll(/\[([A-Z\d]+)\/([A-Z\d]+)\]\(.*?tools\/math\/primer\//g)];
    for(const [,to,from] of pairs)ids.push("vor-"+to+"-"+from);
    const demo=links.includes("tools/math/map-preview.js")?"map":links.includes("tools/math/sort-preview.js")?"sort":undefined;
    if(ids.length||demo)entries.push({title,ids,demo,note:note.replaceAll("`",""),names:[...note.matchAll(/`(\w+)`/g)].map(m=>m[1])});
  }
  return entries;
}

async function existingScenes(){
  try{
    const html=await readFile(new URL("scenes.html",destination),"utf8");
    const data=html.match(/<script type="application\/json" id="data">(.+?)<\/script>/)?.[1];
    return data?JSON.parse(data).map(item=>item.id):[];
  }catch(error){
    if(error.code==="ENOENT")return [];
    throw error;
  }
}

export async function atelier({scenes=false,fresh=false}={}) {
  await mkdir(destination,{recursive:true});
  const [graph,primer]=await Promise.all([dependencies(),primerLibrary()]);
  const ids=scenes?(await (await import("./scene-book.js")).sceneBook(graph,undefined,{fresh,primer})).items.map(item=>item.id):await existingScenes();
  // style.css is normally copied next to a work's fonts. Here the pages use
  // the original files in shared/ so font URLs need the checkout prefix.
  const style=(await read("../../"+commonStyle)).replaceAll("url(fonts/","url(../../shared/together/public/fonts/");
  for(const name of ["gallery","studio","components"]) {
    const script=(await build({entryPoints:["tools/math/"+name+".js"],write:false,bundle:true,format:"iife"})).outputFiles[0].text;
    const template=await read(name+".html");
    const data=name==="components"?{...graph,examples:await handbook(),scenes:ids,
      primers:primer.items.map(({entries,primer,...rest})=>({
        ...rest,primer:{file:primer.file,key:primer.key,line:primer.line,from:primer.from,source:primer.source}
      }))}:null;
    const html=template.replace('<link rel="stylesheet" href="../../'+commonStyle+'">',()=>"<style>"+style+"</style>")
      .replace(/<script [^>]+><\/script>/,()=>(
        (data?'<script type="application/json" id="data">'+JSON.stringify(data).replaceAll("<","\\u003c")+"</script>":"")+
        "<script>"+script.replaceAll("</script","<\\/script")+"</script>"));
    await writeFile(new URL(name+".html",destination),html);
  }
  return destination;
}
if(process.argv[1]===fileURLToPath(import.meta.url)) {
  const scenes=process.argv.includes("--scenes");
  const output=await atelier({scenes,fresh:process.argv.includes("--fresh")});
  const pages=["gallery","studio","components"];
  if(scenes)pages.push("scenes");
  for(const name of pages)console.log(fileURLToPath(new URL(name+".html",output)));
}
