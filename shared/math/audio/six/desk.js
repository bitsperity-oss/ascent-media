import {gestures} from "./gestures.js";
import {mixer,variations,recordings} from "./mix.js";
import {narrator} from "./speech.js";

// One local Ogg file per work. The year's extra exercises supply the
// same bytes from their shelf. Nothing leaves the frame when a child types.
async function local(){
  const file=await fetch("tal.ogg");
  if(!file.ok)throw Error("Geräusche fehlen.");
  return file.arrayBuffer();
}
export function contacts({enabled=true,create=()=>new AudioContext(),hidden=()=>document.hidden,bank=recordings(local)}={}){
  const active=new Set(),pending=new Set();
  let context,bus,voice,blocked=false,closed=false;
  const eventFor=variations();
  let lastTap=-1,under=false,removeWarmup;
  function warm(){
    if(!enabled||closed||hidden())return;
    bank.prepare().catch(()=>{});
  }
  function enable(){
    if(!enabled||closed||blocked||hidden())return false;
    try{
      if(!context){
        context=create();bus=mixer(context,under);
        warm();
      }
      if(context.state==="suspended")context.resume().catch(()=>{});
      return context.state!=="closed";
    }catch{blocked=true;return false;}
  }
  function duck(on){
    if(under===on)return;
    under=on;
    if(bus&&!closed)bus.duck(on,context.currentTime);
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
  function play(event,buffer){
    if(closed||!enabled||hidden())return;
    const {layer,time,name,speed}=event,late=context.currentTime-time;
    // Feedback belongs to the current answer. A measured attack belongs
    // to the picture. Only long backgrounds can fade into an ongoing scene.
    if(layer==="film"&&(name==="string"||name==="thunder")&&late>.055)return;
    if(layer!=="answer"&&late>.35){
      if(layer!=="film"||!["wind","flow","rain"].includes(name))return;
      if((late+.4)*speed>=gestures[name][2])return;
      event={...event,skip:late*speed};
    }
    try{
      if(active.size>=9)hush(active.values().next().value);
      const item=bus.play(buffer,event,ended=>active.delete(ended));
      active.add(item);
    }catch{blocked=true;}
  }
  function cue(name,{delay=0,level=1,pan=0,to=pan,speed=1,layer="hand"}={}){
    if(closed||!enabled||blocked||!context||hidden()||context.state==="closed")return;
    if(!Object.hasOwn(gestures,name)||![delay,level,pan,to,speed].every(Number.isFinite)||level<=0||speed<=0)return;
    const time=context.currentTime+Math.max(0,delay);
    if(layer==="hand")voice?.leaveQuestion();
    const event=eventFor({name,time,level,pan,to,layer,speed});
    if(pending.size>=16)return;
    pending.add(event);
    bank.clip(context,event.name).then(buffer=>{
      if(pending.delete(event))play(event,buffer);
    },()=>pending.delete(event));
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
      context=bus=bank=undefined;
    }
  };
}
