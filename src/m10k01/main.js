import { instrument } from "../../shared/math/stage/instrument.js";
import { channel } from "../../shared/math/scenes/channel.js";
import { drift } from "../../shared/math/models/rates.js";
import { decimal } from "../../shared/math/view/plot.js";
import { clamp } from "../../shared/math/core/numbers.js";

const render=channel();
const speed=(s,v)=>s.set(clamp(v,0,2));
instrument({
  lead:"Im Modell folgt die Feder sofort dem Strom. Ziehe die Marke oben im Wasser. Jede Sekunde kommt unten eine Ortsmarke dazu. Schaffst du eine Spur aus erst engen, dann weiten Abständen?",
  width:760,height:400,step:1,stepName:"1 s weiter",
  initial:()=>drift(),restart:s=>drift({speed:s.rate}),finished:s=>s.end,
  advance:(s,dt)=>s.advance(dt),sampleKey:s=>Math.floor(s.time),
  draw:({ctx,p,model:s})=>render(ctx,p,{time:s.time,place:s.place,marks:s.marks,rate:s.rate,controls:true}),
  commands:[{label:"Langsamer",act:s=>speed(s,s.rate-.25),value:()=>"−0,25 m/s"},
    {label:"Schneller",act:s=>speed(s,s.rate+.25),value:()=>"+0,25 m/s"},
    {label:"Stillwasser",act:s=>speed(s,0),value:()=>"0 m/s"},
    {label:"Schnelle",act:s=>speed(s,2),value:()=>"2 m/s"}],
  touch(s,[x,y],start){
    if(start&&(y>87||x<190||x>550))return false;
    speed(s,Math.round((x-238)/267*8)/4);return true;
  },
  keys(s,key){
    if(key==="Home")speed(s,0);
    else if(key==="End")speed(s,2);
    else if(key==="ArrowLeft"||key==="ArrowRight")speed(s,s.rate+(key==="ArrowRight"?.25:-.25));
    else return false;
    return true;
  },
  describe(s){
    const marks=s.marks.map(([,x])=>decimal(x,2)).join(" · ");
    return (s.end?"Acht Sekunden gemessen. ":"Strom "+decimal(s.rate,2)+" m/s. ")+"Orte ab Sekunde 0 in Metern, auf Hundertstel gerundet · "+marks;
  },
  keyHelp:"Im Bild ändern die Pfeiltasten links und rechts den Strom. Pos1 stoppt ihn, Ende stellt das Maximum ein. Eng beieinanderliegende Marken bekommen kleine Zusatzstriche. Nach acht Sekunden bleibt der Streifen stehen."
});
