import { bench } from "../../shared/math/stage/bench.js";
import { shadeBed } from "../../shared/math/scenes/shade-bed.js";
import { overlap } from "../../shared/math/models/garden-cells.js";
import { clamp } from "../../shared/math/core/numbers.js";

const {x,y,s,show}=shadeBed();
const view=({wide,deep})=>overlap(4,3,wide,deep);
const portion=(n,d)=>n+"/"+d;
bench({aria:"Reihenfolge beim Auswählen",width:760,height:400,touch:"none",
  parameters:[
    {id:"wide",label:"Zaunbreite",min:1,max:4,value:3,format:n=>portion(n,4)},
    {id:"deep",label:"Schattentiefe",min:1,max:3,value:2,format:n=>portion(n,3)}],
  views:["Zaun zuerst","Schatten zuerst","Beides zählen"],travel:780,
  paint({ctx,p,m,model}){
    const q=view(model);
    show(ctx,p,q,{focus:clamp(m.t),combined:clamp(m.t-1),handles:true,
      numbered:m.t===2?q.both:0});
  },
  select({model,x:u,y:v,set}){
    const a=Math.hypot(u-x-model.wide*s,v-373);
    const b=Math.hypot(u-602,v-y-model.deep*s);
    if(u<145||v<28||u>648)return;
    if(v>341&&a<b||u<568&&v>340)return h=>set("wide",(h-x)/s);
    if(u>568)return (h,k)=>set("deep",(k-y)/s);
    if(a<=b)return h=>set("wide",(h-x)/s);
    return (h,k)=>set("deep",(k-y)/s);
  },
  effect(sound,from,to,seconds){
    sound.cue(to===2?"glint":"wing",{level:.51,pan:from===0?-.47:.42,to:to===0?-.47:.39});
    if(seconds>.34)sound.cue("paper",{level:.48,pan:.15,to:-.2,delay:seconds-.25});
  },
  read(model,mode){
    const q=view(model),short=q.result.ratio.toString();
    const description="Vier Spalten, drei Reihen. Links "+q.wide+" von vier Spalten im Zaun, oben "+q.deep+" von drei Reihen im Schatten. "+
      q.both+" von zwölf Feldern erfüllen beides.";
    const title=mode===0?q.inside+" im Zaun · "+q.both+" davon schattig":mode===1?
      q.shade+" im Schatten · "+q.both+" davon im Zaun":q.both+" von 12 Feldern";
    const text=mode===0?"Gold umrahmt den eingezäunten Teil. Welche Felder liegen auch über der blauen Linie?":
      mode===1?"Beginne bei den schattigen Reihen oben. Zähle davon nur die Felder links vom Zaun.":
      q.both===12?"Alle Felder erfüllen beides. Zusammen bilden sie das ganze Beet.":
      q.both===6?"Die Hälfte des Beets. Findest du mit anderen Einstellungen auch sechs Felder?":
      (short===q.both+"/12"?"Die Ringe zeigen den gemeinsamen Teil.":"Gekürzt sind das "+short+" des Beets.")+" Was bleibt beim Wechsel der Reihenfolge gleich?";
    return {title,text,description};
  }
});
