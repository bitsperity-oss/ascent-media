import { film } from "./film.js";
import { motion } from "../core/motion.js";

// Chapter boundaries are cuts. Each view is a pure function of chapter time,
// caption time and the author's mathematical data. Seeking never replays history.
export function sequence(chapters,{cover,lead}={}){
  const root=document.querySelector("main");
  const duration=Number(root.dataset.seconds);
  if(cover!==undefined)root.dataset.cover=cover;
  const cues=[];
  for(const [chapter,part] of chapters.entries()){
    const {paper,paint,lines,width,height}=part;
    const start=lines[0][0];
    const end=chapters[chapter+1]?.lines[0][0]??duration;
    const render=frame=>{
      const {model,m}=frame;
      paint({...frame,shot:model,m:m.after(start),beat:motion(model.age,m.reduced),
        index:model.cue.local,data:model.cue.data,duration:end-start});
    };
    for(const [local,[at,say,math,data,alt]] of lines.entries()) {
      cues.push({at,say,math,data,alt,local,width,height,paper,paint:render});
    }
  }
  film({cues,lead});
}
