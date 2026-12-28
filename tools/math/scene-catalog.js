import { chromium } from "playwright";
import { sceneSource,sceneCandidates } from "./scene-source.js";
import { sceneCache } from "./scene-cache.js";

// Some scenes precompute grain or a wood texture on a canvas. Build
// the catalogue in a browser too, without a network or a live host.
export async function sceneCatalog(graph,{subset,onBatch,file,fresh}={}){
  const works=sceneCandidates(graph).filter(w=>!subset||subset.includes(w.id));
  const source=await sceneSource(works);
  const memory=file&&!subset?await sceneCache(graph,file,{fresh}):null;
  const meta=works.map(work=>memory?.lookup(work));
  const pending=works.flatMap((_,i)=>meta[i]?[]:[i]);
  const reused=works.length-pending.length;
  if(reused)onBatch?.(reused,works.length,reused);
  if(pending.length){
    const browser=await chromium.launch();
    try{
      const page=await browser.newPage({locale:"de"});
      await page.route("**/*",route=>route.abort());
      await page.setContent('<!doctype html><meta charset="utf-8"><main></main>');
      await page.addScriptTag({content:source});
      for(let i=0;i<pending.length;i+=12){
        const batch=pending.slice(i,i+12);
        const data=await page.evaluate(list=>list.map(work=>{
          try{
            const {kind,entries}=globalThis.ascentScenes(work.id,work.seconds);
            return {kind,entries};
          }catch(e){throw Error(work.id+" · "+e.message);}
        }),batch.map(j=>works[j]));
        for(const [k,j] of batch.entries()){
          meta[j]=data[k];
          memory?.save(works[j],meta[j]);
        }
        const done=i+batch.length;
        if(done===pending.length||done%60===0)await memory?.flush();
        onBatch?.(reused+done,works.length,reused);
      }
    }finally{await browser.close();}
  }
  const items=works.flatMap((work,i)=>meta[i].entries.length?[{...work,...meta[i]}]:[]);
  return {items,source};
}
