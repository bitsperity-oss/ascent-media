import {gestures} from "./gestures.js";
import {narrator} from "./speech.js";

// One stereo recording per work, decoded once and only after a gesture.
// No request leaves the work. The year's extra exercises supply their own
// copy of the same bytes from the shelf.
async function local(decoder){
  const file=await fetch("tal.ogg");
  if(!file.ok)throw Error("Geräusche fehlen.");
  return decoder.decodeAudioData(await file.arrayBuffer());
}
const clamp=v=>Math.max(-1,Math.min(1,v));
export function contacts({enabled=true,create=()=>new AudioContext(),hidden=()=>document.hidden,load=local}={}){
  const active=new Set(),pending=new Set();
  let context,bus,buffer,voice,blocked=false,closed=false;
  let checks=0,taps=0,lastTap=-1,under=false;
  let loading=false,removeWarmup;
  function decode(decoder){
    if(loading)return;
    loading=true;
    Promise.resolve().then(()=>load(decoder)).then(decoded=>{
      if(closed)return;
      buffer=decoded;
      for(const cue of pending)play(cue);
      pending.clear();
    }).catch(()=>{blocked=true;pending.clear();});
  }
  // Start decoding on first contact. The offline decoder has no output,
  // so even the first word or tap needs no silent autoplay workaround.
  function warm(){
    if(!enabled||closed||loading||hidden()||!globalThis.OfflineAudioContext)return;
    try{decode(new OfflineAudioContext(2,1,48000));}catch{}
  }
  function enable(){
    if(!enabled||closed||blocked||hidden())return false;
    try{
      if(!context){
        const desk=context=create();
        const limit=desk.createDynamicsCompressor();
        limit.threshold.value=-9;limit.knee.value=6;limit.ratio.value=8;
        limit.attack.value=.003;limit.release.value=.17;
        bus=desk.createGain();bus.gain.value=under?.47:.9;
        bus.connect(limit).connect(desk.destination);
        decode(desk);
      }
      if(context.state==="suspended")context.resume().catch(()=>{});
      return context.state!=="closed";
    }catch{blocked=true;return false;}
  }
  function duck(on){
    if(under===on)return;
    under=on;
    if(bus&&!closed)bus.gain.setTargetAtTime(on?.47:.9,context.currentTime,on?.04:.17);
  }
  function hush(item){
    active.delete(item);
    const now=context.currentTime;
    item.gain.gain.cancelScheduledValues(now);
    item.gain.gain.setTargetAtTime(0,now,.004);
    item.source.stop(now+.023);
  }
  function stop(layer){
    for(const cue of pending)if(!layer||layer===cue.layer)pending.delete(cue);
    for(const item of active)if(!layer||layer===item.layer)hush(item);
    if(!layer)voice?.pause();
  }
  function play({name,time,level,pan,to,speed,layer}){
    // A verdict waits for the bank unless another answer or step
    // superseded it. Old movement sounds should never play on catch-up.
    if(closed||!enabled||hidden()||(layer!=="answer"&&time<context.currentTime-.35))return;
    try{
      const [offset,length]=gestures[name];
      const at=Math.max(context.currentTime,time);
      const source=context.createBufferSource(),gain=context.createGain();
      const panner=context.createStereoPanner?.();
      source.buffer=buffer;
      source.playbackRate.value=speed;
      gain.gain.value=Math.min(1,level);
      source.connect(gain);
      if(panner){
        panner.pan.setValueAtTime(clamp(pan),at);
        if(to!==pan)panner.pan.linearRampToValueAtTime(clamp(to),at+length/speed);
        gain.connect(panner).connect(bus);
      }else gain.connect(bus);
      if(active.size>=9)hush(active.values().next().value);
      const item={source,gain,layer};
      source.onended=()=>{
        active.delete(item);
        source.disconnect();gain.disconnect();panner?.disconnect();
      };
      source.start(at,offset,length);
      active.add(item);
    }catch{blocked=true;}
  }
  function cue(name,{delay=0,level=1,pan=0,to=pan,speed=1,layer="hand"}={}){
    if(closed||!enabled||blocked||!context||hidden()||context.state==="closed")return;
    if(!Object.hasOwn(gestures,name)||![delay,level,pan,to,speed].every(Number.isFinite)||level<=0||speed<=0)return;
    const time=context.currentTime+Math.max(0,delay);
    if(name==="tap"){
      if(taps++%2)name="tap2";
    }else if(name==="check")name=["check","check2","check3"][checks++%3];
    const event={name,time,level,pan,to,layer,speed:Math.max(.45,Math.min(2,speed))};
    if(buffer)play(event);
    else if(pending.size<16)pending.add(event);
  }
  function act(name,settings){
    voice?.leaveQuestion();
    if(!enable())return;
    // Keep a quick drag tactile without producing a continuous rattle.
    if(name==="tap"){
      if(context.currentTime-lastTap<.056)return;
      lastTap=context.currentTime;
    }
    stop("answer");
    cue(name,{...settings,layer:"answer"});
  }
  return {
    get enabled(){return enabled;},
    get blocked(){return blocked;},
    get ready(){return Boolean(enabled&&!closed&&!blocked&&context);},
    toggle(){
      enabled=!enabled;
      if(enabled)enable();
      else stop();
      voice?.update();
    },
    enable,cue,act,stop,
    tap(weight=1,delay=0,pan=0){cue("tap",{speed:1/weight,delay,pan,level:.72});},
    attach(root,ear,film){
      const options={once:true,capture:true,passive:true};
      root.addEventListener("pointerdown",warm,options);
      root.addEventListener("keydown",warm,options);
      removeWarmup=()=>{
        root.removeEventListener("pointerdown",warm,true);
        root.removeEventListener("keydown",warm,true);
      };
      if(!root.dataset.voice)return {follow(){},quote(){}};
      // Visibility suspends playback, never the saved control state.
      voice=narrator({root,ear,film,duck,hidden,on:()=>enabled&&!closed});
      return voice;
    },
    destroy(){
      if(closed)return;
      stop();closed=true;
      removeWarmup?.();voice?.destroy();
      if(context?.state!=="closed")context?.close().catch(()=>{});
      context=bus=buffer=undefined;
    }
  };
}
