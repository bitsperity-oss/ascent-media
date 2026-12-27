// Short-lived visual memory for open experiments. It cannot change a model
// or a score. A rewind clears the buffer, as does reduced-motion mode.
export function trail(seconds=1.6,limit=25){
  const frames=[];
  return ({time,points,reduced=false,paint})=>{
    if(reduced||time<(frames.at(-1)?.time??0))frames.length=0;
    if(reduced)return;
    while(frames.length&&time-frames[0].time>seconds)frames.shift();
    const previous=frames.at(-1);
    if(!previous||time-previous.time>=seconds/limit){
      frames.push({time,points});
      if(frames.length>limit)frames.shift();
    }
    for(const entry of frames)paint(entry.points,Math.max(0,1-(time-entry.time)/seconds));
  };
}
