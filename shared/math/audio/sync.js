// Times are in seconds of the film, pan belongs to the canvas. A seek
// is a discontinuity even when it travels LESS than the lookahead.
// Never play the events skipped by a scrub, a bookmark or a late frame.
export function soundtrack(sound,events){
  let index=0,previous=-1,rate=1,live=false;
  function reset(){
    if(live)sound.stop("film");
    live=false;
  }
  function update(t,running,speed=1){
    if(!running||!sound.ready){reset();return;}
    if(!live||t<previous||speed!==rate||t-previous>.45*speed){
      reset();
      index=events.findIndex(([when])=>when>=t-1e-6);
      if(index<0)index=events.length;
      live=true;
    }
    previous=t;rate=speed;
    // The longer sixth-grade bank decodes during the first frames.
    // Schedule its opening from the play gesture, even on a slow paint.
    while(index<events.length&&events[index][0]<=t+(import.meta.six?.46:.18)*rate){
      const [when,kind,pan=0,to=pan,level=.8,pitch=1]=events[index++];
      const lag=(when-t)/rate;
      if(lag<-.055)continue;
      sound.cue(kind,{delay:Math.max(0,lag),pan,to,level,speed:pitch,layer:"film"});
    }
  }
  return {reset,update};
}
