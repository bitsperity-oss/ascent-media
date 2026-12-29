import {gestures} from "./gestures.js";

const clamp=v=>Math.max(-1,Math.min(1,v));

// Each link in the Ogg chain is a complete Opus file. decodeAudioData
// consumes its input, so pass it only a copy of the requested link. Share
// the in-flight promise for a chord or several fingers on the same piece.
export function recordings(open){
  let bytes;
  const clips=new Map();
  function prepare(){
    return bytes??=Promise.resolve().then(open).catch(error=>{bytes=undefined;throw error;});
  }
  function clip(decoder,name){
    if(!clips.has(name)){
      const [start,end]=gestures[name];
      const task=prepare().then(data=>decoder.decodeAudioData(data.slice(start,end)));
      clips.set(name,task);
      task.catch(()=>clips.delete(name));
    }
    return clips.get(name);
  }
  return {prepare,clip};
}

// Separate strikes of the same object. Only unpitched movements get
// small timing variations within the sample. Never vary a measurement,
// an authored rate, a reward, or the instant of contact with the picture.
const touches=[1,1.036,.949,1.016,.972,1.063,.988];
const loose=new Set(["line","paper","turn","wing","scatter","snip","crust"]);
export function variations(){
  const counts=new Map();
  return ({name,time,level,pan,to,layer,speed})=>{
    const i=counts.get(name)??0;
    counts.set(name,i+1);
    if(name==="check")name=["check","check2","check3"][i%3];
    else{
      if(speed===1&&loose.has(name))speed=touches[i%touches.length];
      if(i%2&&Object.hasOwn(gestures,name+"2"))name+="2";
    }
    return {name,time,level,pan,to,layer,speed:Math.max(.45,Math.min(2,speed))};
  };
}

// The same Web Audio graph for a live lesson and a listening print.
// Only the foley travels across the screen. Speech stays in the centre.
export function mixer(context,under=false){
  const limit=context.createDynamicsCompressor();
  limit.threshold.value=-9;limit.knee.value=6;limit.ratio.value=8;
  limit.attack.value=.003;limit.release.value=.17;
  const bus=context.createGain();
  const levelFor=on=>on?.47:.9;
  bus.gain.value=levelFor(under);
  bus.connect(limit).connect(context.destination);
  function duck(on,when){
    bus.gain.setTargetAtTime(levelFor(on),when,on?.04:.17);
  }
  function play(buffer,{name,time,level,pan,to,speed,layer,skip=0},ended){
    const length=gestures[name][2];
    const at=Math.max(context.currentTime,time);
    const source=context.createBufferSource(),gain=context.createGain();
    const panner=context.createStereoPanner?.();
    source.buffer=buffer;
    source.playbackRate.value=speed;
    gain.gain.value=skip?0:Math.min(1,level);
    if(skip)gain.gain.setTargetAtTime(Math.min(1,level),at,.035);
    source.connect(gain);
    if(panner){
      panner.pan.setValueAtTime(clamp(pan+(to-pan)*skip/length),at);
      if(to!==pan)panner.pan.linearRampToValueAtTime(clamp(to),at+(length-skip)/speed);
      gain.connect(panner).connect(bus);
    }else gain.connect(bus);
    const item={source,gain,layer};
    source.onended=()=>{
      ended?.(item);
      source.disconnect();gain.disconnect();panner?.disconnect();
    };
    source.start(at,skip,length-skip);
    return item;
  }
  return {duck,play};
}
