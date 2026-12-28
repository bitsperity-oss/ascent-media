import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import { walks } from "./walks.js";

export function trialIds(keys){
  const found=new Set();
  for(const key of keys.length?keys:["*"]){
    const hits=Object.keys(walks).filter(id=>key==="*"||key===id||key===id.slice(0,-1));
    if(!hits.length)throw Error("Keine Lernprobe für "+key);
    for(const id of hits)found.add("probe-"+id);
  }
  return [...found];
}

// Include the warm-up stills as well as the locked recall drawing.
export async function trialSource(){
  const contents=`
    import { walks } from "./walks.js";
    import { scenes,later } from "./catalogue.js";
    import { primerClip } from "../primer/clip.js";
    import { drawingClip,sampleRecord } from "../drawing-states.js";
    import { paintShot } from "../../../shared/math/view/picture.js";
    globalThis.drawing={paintShot,drawingClip,sampleRecord};
    globalThis.examples=new Map();
    for(const [id,walk] of Object.entries(walks)){
      const steps=walk.steps.map(({name},i)=>{
        const {paint,width,height,alt}=scenes[id](i);
        return {title:name,width,height,alt,paint:({ctx})=>paint(ctx)};
      });
      const {goal,fields,picture}=later[id]();
      steps.push({title:goal,fields,widget:{clip:primerClip(picture)}});
      globalThis.examples.set("probe-"+id,steps);
    }
  `;
  const {outputFiles}=await build({
    stdin:{contents,resolveDir:fileURLToPath(new URL(".",import.meta.url))},
    bundle:true,format:"iife",write:false,target:"es2022"
  });
  return outputFiles[0].text;
}
