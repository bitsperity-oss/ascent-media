import { timeline } from "../core/time.js";

// The renderer, reading window and author's preview all sample the same
// state. Only the player owns elapsed time, progression and bookmarks.
export function filmClip({cues,paint,paper="linen"},duration){
  const at=timeline(cues,duration);
  for(const [i,c] of cues.entries()){
    if(!c.say?.trim()||typeof (c.paint??paint)!=="function")throw Error("Unvollständige Einstellung "+i);
  }
  function frame(time,reduced=false,playing=false){
    const model=at(time,reduced),{cue}=model;
    return {t:model.t,model,paint:cue.paint??paint,paper:cue.paper??paper,
      playing,reduced,width:cue.width,height:cue.height};
  }
  return {cues,duration,frame};
}
