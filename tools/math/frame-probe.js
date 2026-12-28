// Development-only browser sampler. Use the same frozen scene as
// the reader. Nothing here is loaded by the lesson or sent to its host.
import { installInk } from "./ink.js";
import { inkHints } from "./film-probe.js";
import { paintShot } from "../../shared/math/view/picture.js";
import { frameGrid,changeRuns } from "./frame-grid.js";

function difference(a,b){
  if(a.length!==b.length)throw Error("Bildgröße im Schnitt gewechselt");
  let n=0;
  for(let i=0;i<a.length;i++)if(a[i]!==b[i])n++;
  return n;
}
function reports(work,options){
  const {rate,calm,from,to}=options;
  if(work.kind==="film")return frameGrid(work.seconds,work.entries.map(e=>e.at),{rate,from,to})
    .map(({index,values})=>({step:index+1,values,phase:"start"}));
  const result=[];
  for(const entry of work.entries){
    const {step,duration,hintOpens}=entry;
    for(const phase of ["start","hilfe","erfolg"]){
      const unlocked=phase==="erfolg"||phase==="hilfe"&&hintOpens;
      const values=!unlocked||!duration?[0]:calm?[duration]:frameGrid(duration,[0],{rate})[0].values;
      result.push({step,values,phase});
    }
  }
  return result;
}

export function inspectFrames(work,options){
  const {calm}=options,{id,seconds,primer}=work;
  const source=primer?globalThis.ascentPrimer(id):globalThis.ascentScenes(id,seconds);
  const canvas=document.createElement("canvas");
  const ctx=canvas.getContext("2d",{willReadFrequently:true});
  const read=installInk({drawing:canvas});
  const result={id,rate:options.rate,calm,frames:0,labels:0,returns:0,changes:0,runs:0,hints:0,failures:0,cuts:[]};
  const pixels=()=>new Uint32Array(ctx.getImageData(0,0,canvas.width,canvas.height).data.buffer);
  try{
    for(const cut of reports(work,options)){
      const {step,phase,values}=cut;
      const record={step,phase,first:values[0],last:values.at(-1),count:values.length,
        changes:0,hints:[],failures:[],runs:[]};
      const deltas=[];
      let previous,first;
      function paint(t){
        const {shot,entry}=source.view({step,t,phase,calm});
        if(entry.step!==step)throw Error("Falscher Schnitt "+entry.step);
        const w=shot.width??760,h=shot.height??400;
        if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
        ctx.clearRect(0,0,w,h);
        paintShot(ctx,shot,w,h);
        if(!ctx.getTransform().isIdentity||ctx.globalAlpha!==1)throw Error("Zeichenzustand nach dem Bild verändert");
      }
      function fail(t,error){
        record.failures.push({t,message:error.message});
        canvas.width=0;
        previous=null;
      }
      for(const [j,t] of values.entries()){
        result.frames++;
        try{
          paint(t);
          const {overlaps,clips,bugs,labels}=inkHints({...read.sample(canvas),t,ratio:1});
          result.labels+=labels;
          if(overlaps.length||clips.length||bugs.length)record.hints.push({t,overlaps,clips,bugs});
          if(!j||calm){
            const next=pixels();
            if(!j)first=next;
            if(calm&&j){
              const d=previous?difference(previous,next):0;
              deltas.push(d);
              if(d)record.changes++;
            }
            previous=next;
          }
        }catch(error){
          fail(t,error);
          if(calm&&j)deltas.push(0);
        }
      }
      if(first&&values.length>1){
        try{
          paint(values[0]);
          const diff=difference(first,pixels());
          if(diff)throw Error(diff+" Bildpunkte weichen nach dem Zurückspringen ab");
          result.returns++;
        }catch(error){fail(values[0],error);}
      }
      if(calm)record.runs=changeRuns(values,deltas);
      result.changes+=record.changes;
      result.hints+=record.hints.length;
      result.runs+=record.runs.length;
      result.failures+=record.failures.length;
      result.cuts.push(record);
    }
    return result;
  }finally{read.close();canvas.width=0;}
}
