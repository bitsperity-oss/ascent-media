import { random } from "../core/numbers.js";
import { takes,sampleRate } from "./takes.js";
import { unpack } from "./sample.js";

// Dry foley, excited surfaces and early reflections. A sound is rendered
// once per material when needed. No oscillator, loop or timer stays alive
// between events. All events are contacts or air, without a musical bed.
// Only a discovery and a verified answer ring. They share the notes of one
// D major chord, so two of them never clash.
const source={};
export const voices=["tap","stone","scatter","paper","line","wing","wind","flow","water","drop",
  "turn","lock","glint","reveal","check","compare","show","close"];

export function soundImage(kind){
  if(!voices.includes(kind))throw RangeError("Unbekanntes Geräusch "+kind);
  const rate=sampleRate;
  let dry=new Float32Array(0);
  function paint(delay,duration,stroke){
    const from=Math.round(delay*rate),length=Math.round(duration*rate);
    if(from+length>dry.length){
      const next=new Float32Array(from+length);
      next.set(dry);dry=next;
    }
    for(let i=0;i<length;i++)dry[from+i]+=stroke(i,i/length,i/rate);
  }
  function take(name,delay,level,speed=1){
    const raw=source[name]??=unpack(takes[name]);
    paint(delay,(raw.length-1)/speed/rate,(i)=>{
      const x=i*speed,j=Math.floor(x);
      return level*(raw[j]+(raw[j+1]-raw[j])*(x-j));
    });
  }
  // An aperiodic impact can excite several modes of a small solid.
  // Mode amplitudes and damping differ with the material.
  function body(delay,hz,level,ring){
    for(const [ratio,amp,decay] of [[1,1,1],[2.43,.44,.61],[3.82,.20,.43],[5.19,.07,.29]]){
      const d=ring*decay;
      paint(delay,d,(i,q,t)=>level*amp*Math.sin(2*Math.PI*hz*ratio*t)*Math.exp(-6.9*q)*Math.min(t/.0014,1));
    }
  }
  // A small bowl. The second, slightly sharp partial makes it shimmer.
  function chime(delay,hz,level,ring){
    for(const [ratio,amp,decay] of [[1,1,1],[1.004,.32,.92],[2,.26,.56],[3.01,.1,.36],[4.17,.04,.2]]){
      const d=ring*decay;
      paint(delay,d,(i,q,t)=>level*amp*Math.sin(2*Math.PI*hz*ratio*t)*Math.exp(-5.4*q)*(1-q)*Math.min(t/.005,1));
    }
  }
  function air(duration,level,edge,drift,attack=.4){
    const rng=random(Math.round(31*edge+193*duration));
    let low=0,high=0,breath=0;
    paint(0,duration,(i,q,t)=>{
      const x=rng()*2-1;
      breath=breath*.9992+x*.0008;
      const cutoff=edge*(1+drift*q)*(1+.12*Math.sin(4.7*t)+2*breath);
      high+=(x-high)*Math.min(.97,cutoff);
      low+=(high-low)*.042;
      const grow=Math.min(1,q/attack,(1-q)/(1-attack));
      return (high-low)*level*grow*grow*(3-2*grow);
    });
  }
  const impact=(delay,hz,level,ring)=>{
    take("click",delay,.57*level,.86+hz/1280);
    body(delay+.012,hz,.25*level,ring);
  };
  if(kind==="tap")impact(0,412,.6,.17);
  if(kind==="stone"){
    take("grit",0,.43,1.08);impact(.023,749,.66,.23);
  }
  if(kind==="scatter"){
    take("grit",0,.6,.78);take("grit",.102,.38,1.13);impact(.233,616,.5,.18);
  }
  if(kind==="paper"){
    air(.41,.24,.41,-.66,.25);take("grit",.023,.11,1.47);
  }
  if(kind==="line")air(.84,.21,.22,1.8,.72);
  if(kind==="wing")air(1.6,.31,.32,-.64,.42);
  if(kind==="wind")air(5.1,.42,.14,.35,.36);
  if(kind==="flow"){
    take("splash",.32,.14,.62);take("splash",1.24,.11,.85);
    take("splash",2.65,.08,.56);air(4.36,.27,.25,.24,.31);
  }
  if(kind==="water"){
    take("drop",0,.37,.71);take("splash",.021,.44);
    take("drop",.202,.09,1.27);
  }
  if(kind==="drop")take("drop",0,.32,1);
  if(kind==="turn"){
    air(.88,.3,.13,.8,.42);impact(.692,284,.25,.22);
  }
  if(kind==="lock")impact(0,249,.95,.25);
  if(kind==="glint"){
    take("click",0,.1,1.05);chime(.006,880,.19,1.7);
  }
  if(kind==="reveal"){
    air(1.9,.26,.14,1.4,.48);take("splash",.589,.12,.87);
    chime(.72,440,.07,1.5);chime(.9,587,.08,1.6);
  }
  if(kind==="check"||kind==="close"){
    // The soft landing and the rising fifth belong to one gesture.
    // The last step of a work opens the same fifth to a full chord.
    impact(0,342,.4,.23);take("drop",.041,.18,1.12);
    chime(.05,587.3,.13,1.1);
    if(kind==="check")chime(.17,880,.16,1.5);
    else {
      chime(.17,740,.12,1.3);chime(.29,880,.14,1.6);chime(.45,1174.7,.15,2.2);
      air(1.9,.14,.16,1.2,.4);
    }
  }
  // A self-assessment or a hint is intentionally quieter and more
  // neutral than confirmation of a verified mathematical answer.
  if(kind==="compare"){air(.28,.18,.44,-.6,.31);impact(.093,442,.33,.2);}
  if(kind==="show"){take("grit",0,.12,.86);air(.4,.18,.39,-.44,.45);}
  const reflect=(early,late)=>{
    const lane=new Float32Array(dry.length+Math.ceil(rate*.1));
    for(const [lag,gain] of [[0,1],[early,.124],[late,.071],[.089,.041]]){
      const offset=Math.round(lag*rate);
      for(let i=0;i<dry.length;i++)lane[i+offset]+=dry[i]*gain;
    }
    return lane;
  };
  return {rate,channels:[reflect(.018,.056),reflect(.026,.044)]};
}
