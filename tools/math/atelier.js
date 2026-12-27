// Static workshops. All three pages work offline inside a checkout.
import { readFile,writeFile,mkdir } from "node:fs/promises";
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import { dependencies } from "./dependencies.js";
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
    const demo=links.includes("tools/math/map-preview.js")?"map":undefined;
    if(ids.length||demo)entries.push({title,ids,demo,note:note.replaceAll("`",""),names:[...note.matchAll(/`(\w+)`/g)].map(m=>m[1])});
  }
  return entries;
}

export async function atelier() {
  await mkdir(destination,{recursive:true});
  // style.css is normally copied next to a work's fonts. Here the pages use
  // the original files in shared/ so font URLs need the checkout prefix.
  const style=(await read("../../"+commonStyle)).replaceAll("url(fonts/","url(../../shared/together/public/fonts/");
  for(const name of ["gallery","studio","components"]) {
    const script=(await build({entryPoints:["tools/math/"+name+".js"],write:false,bundle:true,format:"iife"})).outputFiles[0].text;
    const template=await read(name+".html");
    const data=name==="components"?{...await dependencies(),examples:await handbook()}:null;
    const html=template.replace('<link rel="stylesheet" href="../../'+commonStyle+'">',()=>"<style>"+style+"</style>")
      .replace(/<script [^>]+><\/script>/,()=>(
        (data?'<script type="application/json" id="data">'+JSON.stringify(data).replaceAll("<","\\u003c")+"</script>":"")+
        "<script>"+script.replaceAll("</script","<\\/script")+"</script>"));
    await writeFile(new URL(name+".html",destination),html);
  }
  return destination;
}
if(process.argv[1]===fileURLToPath(import.meta.url)) {
  const output=await atelier();
  for(const name of ["gallery","studio","components"])console.log(fileURLToPath(new URL(name+".html",output)));
}
