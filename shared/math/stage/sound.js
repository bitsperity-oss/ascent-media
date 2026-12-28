import { soundImage } from "../audio/material.js";

// One lazily opened desk per work. Never start or resume audio on load,
// during a draw, or on a simulated answer. Scheduled sources are stopped
// when the transport moves, including those that haven't sounded yet.
export function contacts({enabled=true,create=()=>new AudioContext(),hidden=()=>document.hidden}={}){
  const clips=new Map(),active=new Set();
  let context,bus,blocked=false;
  function enable(){
    if(!enabled||blocked||hidden())return false;
    try{
      if(!context){
        context=create();
        const limit=context.createDynamicsCompressor();
        limit.threshold.value=-10;limit.knee.value=6;limit.ratio.value=8;
        limit.attack.value=.002;limit.release.value=.19;
        bus=context.createGain();bus.gain.value=.66;
        bus.connect(limit).connect(context.destination);
      }
      if(context.state==="suspended")context.resume().catch(()=>{});
      return context.state!=="closed";
    }catch{blocked=true;return false;}
  }
  function clip(name){
    if(clips.has(name))return clips.get(name);
    const {rate,channels}=soundImage(name);
    const buffer=context.createBuffer(2,channels[0].length,rate);
    for(const [i,samples] of channels.entries())buffer.getChannelData(i).set(samples);
    clips.set(name,buffer);
    return buffer;
  }
  function release(item){
    active.delete(item);
    item.source.disconnect();
    item.gain.disconnect();
    item.pan?.disconnect();
  }
  function hush(item){
    active.delete(item);
    const now=context.currentTime;
    item.gain.gain.cancelScheduledValues(now);
    item.gain.gain.setTargetAtTime(0,now,.004);
    item.source.stop(now+.023);
  }
  function stop(layer){
    for(const item of active)if(!layer||layer===item.layer)hush(item);
  }
  function cue(name,{delay=0,level=1,pan=0,to=pan,speed=1,layer="hand"}={}){
    if(!enabled||blocked||!context||hidden()||context.state==="closed")return;
    if(![delay,level,pan,to,speed].every(Number.isFinite)||level<=0||speed<=0)return;
    try{
      const source=context.createBufferSource(),gain=context.createGain();
      const panner=context.createStereoPanner?.();
      source.buffer=clip(name);
      const t=context.currentTime+Math.max(0,delay);
      source.playbackRate.value=Math.max(.4,Math.min(2,speed));
      gain.gain.value=Math.min(1,level);
      source.connect(gain);
      if(panner){
        panner.pan.setValueAtTime(Math.max(-1,Math.min(1,pan)),t);
        if(to!==pan)panner.pan.linearRampToValueAtTime(Math.max(-1,Math.min(1,to)),t+source.buffer.duration/speed);
        gain.connect(panner).connect(bus);
      }else gain.connect(bus);
      if(active.size>=9)hush(active.values().next().value);
      const item={source,gain,pan:panner,layer};
      source.onended=()=>release(item);source.start(t);active.add(item);
    }catch{
      // Sound is optional. Reaching a verdict, pausing and replaying
      // must work even when a browser refuses a new audio graph.
      blocked=true;
    }
  }
  function act(name,settings){
    if(!enable())return;
    stop("answer");
    cue(name,{...settings,layer:"answer"});
  }
  return {
    get enabled(){return enabled;},
    get blocked(){return blocked;},
    get ready(){return Boolean(enabled&&!blocked&&context);},
    toggle(){
      enabled=!enabled;
      if(enabled)enable();
      else stop();
    },
    enable,cue,act,stop,
    tap(weight=1,delay=0,pan=0){cue("tap",{speed:1/weight,delay,pan,level:.67});},
    destroy(){
      stop();clips.clear();
      if(context?.state!=="closed")context?.close().catch(()=>{});
      context=undefined;
    }
  };
}
