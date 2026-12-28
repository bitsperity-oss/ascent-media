import { clamp } from "../../shared/math/core/numbers.js";

const key=s=>s.toLowerCase().replaceAll("ß","ss").replaceAll("−","-").replaceAll("·","*")
  .normalize("NFKD").replace(/\p{M}/gu,"").trim();
export const year=work=>work.topic.startsWith("V")?"V":work.topic.slice(0,-1);
export const phases={start:"Anfang",hilfe:"Hilfe",erfolg:"Gelöst"};
export const swatches={linen:"Leinen",meadow:"Wiese",tide:"Wasser",clay:"Ton",dusk:"Dämmerung",night:"Nacht"};
const time=(t,limit)=>Number.isFinite(t)?clamp(t,0,limit):0;

// Seconds, or a minute and second reading. Combine whole seconds before
// projecting the decimal tail to Number, to preserve exact authored cuts.
export function readStamp(text,limit){
  const m=/^(?:(\d{1,5})\s*:\s*)?(\d{1,8})(?:[,.](\d{1,17}))?\s*s?$/i.exec(text.trim());
  if(!m||m[1]!==undefined&&Number(m[2])>=60)throw SyntaxError("Sekunden wie 8,25 oder eine Zeit wie 1:08,25 eingeben.");
  const whole=Number(m[1]??0)*60+Number(m[2]);
  const t=Number(whole+"."+(m[3]??"0"));
  if(t>limit)throw RangeError("Diese Stelle liegt hinter dem Ende bei "+String(limit).replace(".",",")+" s.");
  return t;
}

// A word from a title can match a word from a single caption. Never
// concatenate unrelated steps and send the reader to a false hit.
export function sceneIndex(items){
  const byId=new Map(items.map(item=>[item.id,item]));
  const first=byId.get("m07f08")??items[0];
  const index=items.map(work=>({
    work,main:key([work.title,work.id,work.topic,work.subject,work.format,work.field.msc,
      ...work.field.path,...work.modules,work.primer?.key,work.primer?.source,
      work.primer?.hint,work.primer?.solution,work.primer?.transfer].join(" ")),
    parts:work.entries.map(e=>key([e.title,e.math,e.alt,e.question,e.tag,swatches[e.paper]].join(" ")))
  }));
  function search({query="",grade="",paper="",kind=""}={}){
    const words=key(query).split(/\s+/).filter(Boolean);
    return index.flatMap(({work,main,parts})=>{
      if(grade&&year(work)!==grade)return [];
      // An explicit topic like 7F must not match the MSC family 97F.
      if(words.some(w=>/^(?:[7-9]|1[0-3])[a-l]$|^v[1-9]$/.test(w)&&w!==key(work.topic)&&w!==key(work.primer?.from??"")))return [];
      if(kind&&!!work.primer!==(kind==="primer"))return [];
      if(kind==="film"&&work.kind!=="film"||kind&&kind!=="film"&&work.kind==="film")return [];
      const need=words.filter(w=>!main.includes(w));
      const entries=work.entries.filter((e,i)=>(!paper||e.paper===paper)&&
        (!kind||kind==="film"||kind==="primer"||kind==="clip"&&e.duration||kind==="still"&&!e.duration)&&
        need.every(w=>parts[i].includes(w)));
      return entries.length?[{work,entries}]:[];
    });
  }
  function select(work,{step,phase,t}={}){
    if(work.kind==="film"){
      const clock=time(t,work.seconds),entry=work.entries.findLast(e=>e.at<=clock);
      return {id:work.id,step:entry.step,t:clock,phase:"start"};
    }
    const e=work.entries.find(a=>a.step===step)??work.entries[0];
    const state=Object.hasOwn(phases,phase)?phase:"start";
    const end=state==="erfolg"||state==="hilfe"&&e.hintOpens?e.duration:0;
    return {id:work.id,step:e.step,t:time(t??end,end),phase:state};
  }
  function load(path){
    const parts=path.split("/");
    const mode=parts.at(-1),explicit=mode==="ruhig"||mode==="bewegt";
    if(explicit)parts.pop();
    const [id,a,b,c]=parts;
    const work=byId.get(id);
    if(!work)return null;
    const state=select(work,work.kind==="film"?{t:Number(a)}:{step:Number(a),phase:b,t:c?Number(c):undefined});
    return explicit?{...state,calm:mode==="ruhig"}:state;
  }
  function address(state){
    const {id,step,t,phase}=state;
    // Rounding up at a cut would restore another frame and explanation.
    const value=t;
    const path=byId.get(id).kind==="film"?[id,value]:[id,step,phase,value];
    if(state.calm!==undefined)path.push(state.calm?"ruhig":"bewegt");
    return path.join("/");
  }
  const parse=hash=>{
    const [current="",pin=""]=hash.replace(/^#/,"").split("~");
    return [load(current)??select(first),load(pin)];
  };
  return {byId,search,select,parse,address};
}
