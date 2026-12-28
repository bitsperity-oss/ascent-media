import { readFile,mkdir,writeFile } from "node:fs/promises";
import { build } from "esbuild";
import { commonStyle } from "../../shared/math/build.js";
import { entry,folder } from "./imports.js";
import { sceneCatalog } from "./scene-catalog.js";

const read=path=>readFile(new URL("../../"+path,import.meta.url),"utf8");
const escape=js=>js.replace(/<\/script/gi,"<\\/script");

// Self-contained code and index. Images, fonts and source links stay
// relative to the checkout. No browser process remains after creation.
export async function sceneBook(graph,catalog,{fresh=false,primer}={}){
  const destination=new URL("../../.look/math/",import.meta.url);
  await mkdir(destination,{recursive:true});
  const index=catalog??await sceneCatalog(graph,{
    file:new URL("scene-index.json",destination),fresh,
    onBatch:(n,total,reused)=>{
      if(n===total||(n-reused)%120===0)console.log(n+" von "+total+" Werken · "+reused+" unverändert");
    }
  });
  const items=index.items.map(work=>{
    const modules=graph.files[entry(work.id)].imports
      .filter(path=>path.startsWith(folder)&&path.endsWith(".js"))
      .map(path=>path.slice(folder.length));
    return {...work,modules};
  });
  if(primer)items.push(...primer.items);
  const result=await build({entryPoints:["tools/math/scenes.js"],bundle:true,format:"iife",write:false,
    target:"es2022",loader:{".css":"empty"}});
  let html=await read("tools/math/scenes.html");
  for(const name of [commonStyle,"shared/math/stage/detail.css","shared/math/stage/formula-reader.css","tools/math/scenes.css"]){
    const href=name.startsWith("tools/")?"./scenes.css":"../../"+name;
    const css=(await read(name)).replaceAll("url(fonts/","url(../../shared/together/public/fonts/");
    html=html.replace('<link rel="stylesheet" href="'+href+'">',()=>"<style>"+css+"</style>");
  }
  html=html.replace('<script type="module" src="./scenes.js"></script>',()=>[
    '<script type="application/json" id="data">'+JSON.stringify(items).replaceAll("<","\\u003c")+"</script>",
    "<script>"+escape(index.source)+"</script>",
    primer?"<script>"+escape(primer.source)+"</script>":"",
    "<script>"+escape(result.outputFiles[0].text)+"</script>"
  ].join("\n"));
  const file=new URL("scenes.html",destination);
  await writeFile(file,html);
  return {file,items};
}
