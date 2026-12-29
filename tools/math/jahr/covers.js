import {chromium} from "playwright";
import {readFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import {build} from "esbuild";

function save(entries,key,image){
  if(!image.startsWith("data:image/webp;base64,"))throw Error("Vorschau konnte nicht geladen werden · "+key);
  entries.set(key,Buffer.from(image.split(",")[1],"base64"));
}

// Paint the exact overview and recall frames with the classroom fonts
// here, where the builder already has a browser. Never show the answer.
async function stills(page,entries,topics){
  const source=new URL("../lernprobe/shelf.js",import.meta.url);
  const {outputFiles}=await build({entryPoints:[fileURLToPath(source)],bundle:true,format:"iife",
    globalName:"shelf",write:false,target:"es2022"});
  await page.addScriptTag({content:outputFiles[0].text});
  for(const [family,file] of [["Fraunces","fraunces"],["Plex","plex-sans"]]){
    const path=new URL("../../../shared/math/type/"+file+".woff2",import.meta.url);
    const data=(await readFile(path)).toString("base64");
    await page.evaluate(async({data,family})=>{
      const face=new FontFace(family,"url(data:font/woff2;base64,"+data+")",{weight:"300 700"});
      document.fonts.add(await face.load());
    },{data,family});
  }
  for(const {id} of topics.filter(t=>t.year))for(const cards of [false,true]){
    const small=await page.evaluate(({id,cards})=>{
      const {node,draw}=globalThis.shelf.thumbnail({id},cards);
      draw();
      const canvas=document.createElement("canvas");
      canvas.width=cards?512:448;
      canvas.height=Math.round(node.height/node.width*canvas.width);
      const ctx=canvas.getContext("2d");
      ctx.imageSmoothingQuality="high";
      ctx.drawImage(node,0,0,canvas.width,canvas.height);
      return canvas.toDataURL("image/webp",cards ? .75 : .66);
    },{id,cards});
    save(entries,(cards?"card/":"topic/")+id,small);
  }
}

// A cover is shown in three places, but only stored once. The existing
// screenshots stay in works/ at full resolution for the Ascent catalogue.
export async function covers(entries){
  const browser=await chromium.launch();
  try{
    const page=await browser.newPage({offline:true});
    const {topics}=JSON.parse(entries.get("course"));
    for(const {id} of topics.flatMap(t=>t.works)){
      const path=new URL("../../../works/"+id+"/preview.jpg",import.meta.url);
      const data=(await readFile(path)).toString("base64");
      const small=await page.evaluate(async jpeg=>{
        const image=new Image();
        image.src="data:image/jpeg;base64,"+jpeg;
        await image.decode();
        const canvas=document.createElement("canvas");
        canvas.width=288;canvas.height=180;
        const ctx=canvas.getContext("2d");
        ctx.imageSmoothingQuality="high";
        ctx.drawImage(image,0,0,canvas.width,canvas.height);
        return canvas.toDataURL("image/webp",.66);
      },data);
      save(entries,"cover/"+id,small);
    }
    await stills(page,entries,topics);
  }finally{await browser.close();}
}
