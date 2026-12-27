import { exercise } from "../../shared/math/tasks/exercise.js";
import { adjust } from "../../shared/math/tasks/adjust.js";
import { number } from "../../shared/math/tasks/answer.js";
import { baseline,walk,signed } from "../../shared/math/view/walk.js";
import { line,box,label,dot } from "../../shared/math/view/draw.js";
import { landscape } from "../../shared/math/material/valley.js";

const winter=landscape();
const control=(key,label)=>({key,label,min:-5,max:5,format:signed});
const route=adjust({controls:[control("a","Pfeil 1"),control("b","Pfeil 2")],
  alt:"Start bei minus drei, Ziel bei minus eins. Der zweite Pfeil beginnt an der Spitze des ersten.",
  describe:({a,b})=>"Zwischenhalt bei "+signed(-3+a)+", Ende bei "+signed(-3+a+b)+".",
  paper:"tide",
  paint({ctx,p,model}){
    const {a,b}=model.positions,x=-3+a,y=x+b;
    const min=Math.min(-6,x-1,y-1),max=Math.max(3,x+1,y+1);
    winter(ctx,760,103,"lake",11);
    box(ctx,0,85,760,8,"#fffeef");
    const at=baseline(ctx,p,{from:min,to:max,y:214,size:max-min>14?18:24,step:max-min>16?2:1});
    box(ctx,172,26,416,46,"#112e2de0",22);
    label(ctx,"Start −3     Ziel −1     Ende "+signed(y),380,49,{size:27,color:"#fffbea"});
    line(ctx,[[at(-1),106],[at(-1),321]],p.ink,1.8,[5,6]);
    dot(ctx,at(-1),214,14,null,p.mark,3);
    walk(ctx,p,at,{a:-3,b:x,y:214,lane:149,color:p.other,progress:1});
    walk(ctx,p,at,{a:x,b:y,y:214,lane:307,color:p.mark,progress:1});
    if(model.done){
      const length=Math.abs(a)+Math.abs(b);
      box(ctx,469,361,257,37,p.ink,18);
      label(ctx,"Weglänge "+length,597,380,{size:25,color:p.paper});
    }
  }});
exercise({decoration:false,lead:"Zwei Pfeile, zwei Richtungen. Der zweite Pfeil beginnt an der Spitze des ersten.",
  steps:[{title:"Rechts oder links zuerst?",question:"Du startest bei −3 und willst zu −1. Stelle zwei verschieden lange Pfeile ein. Jeder muss mindestens einen Schritt lang sein. Gib die gesamte Änderung und den Abstand des Endpunkts zur Null an.",
    widget:route,validate:({a=0,b=0})=>{
      if(!a||!b)return "Ein Pfeil hat Länge null. Bewege beide Regler.";
      if(Math.abs(a)===Math.abs(b))return "Die Pfeile sind gleich lang. Die Richtung ändert ihre Länge nicht.";
      if(-3+a+b!==-1)return "Beim zweiten Pfeil landest du bei "+signed(-3+a+b)+". Die gestrichelte Linie zeigt dein Ziel.";
    },
    fields:[number("change","Gesamte Änderung",2,{wrong:"Rechne Ziel minus Start. Gegenläufige Schritte heben sich auf."}),
      number("distance","Abstand am Ziel zur Null",1,{wrong:"Von −1 bis zur Null ist es genau ein Schritt. Ein Abstand ist nie negativ."})],
    hint:"Gehe zuerst weiter nach rechts, als du musst. Wie viele Schritte führen dann wieder zurück zu −1?",
    solution:"Ein möglicher Weg geht von −3 um +5 bis +2 und dann um −3 bis −1. Die Änderung ist +5 − 3 = +2. Der Abstand am Ziel ist |−1| = 1."}],
  ending:"Die Weglänge zählt alle Schritte beider Pfeile. Die Änderung zählt nur den Unterschied zwischen Ziel und Start."});
