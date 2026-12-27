import { exercise } from "../../shared/math/tasks/exercise.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { number } from "../../shared/math/tasks/answer.js";
import { bank } from "../../shared/math/material/bank.js";
import { channel,current } from "../../shared/math/view/current.js";
import { decimal } from "../../shared/math/view/plot.js";
import { box,line,label,dot } from "../../shared/math/view/draw.js";
import { sprout } from "../../shared/math/view/garden.js";

const stream=channel([[286,-120],[312,47],[374,192],[349,344],[522,510]]);
const map=bank(760,400,[stream],{bed:370,seed:8});
const at=n=>60+32*n,format=n=>decimal(n/2)+" cm";
const chart=handles({paper:"meadow",axes:"x",alt:"Plan mit einer Skala von 0 bis 10 cm. Der Startpflock steht bei 1,5 cm.",
  controls:[{key:"a",label:"Punkt A",min:0,max:20,start:1,format},{key:"b",label:"Punkt B",min:0,max:20,start:10,format}],
  describe:({a,b})=>"Punkt A bei "+format(a)+", Punkt B bei "+format(b),
  points:({a,b})=>[{at:[at(a),192],pick:x=>({a:(x-60)/32})},{at:[at(b),192],pick:x=>({b:(x-60)/32})}],
  paint({ctx,p,model}){
    ctx.drawImage(map,0,0,760,400);
    current(ctx,stream,{width:349,t:0});
    for(let i=0;i<16;i++){
      sprout(ctx,79+(i*47)%64,120+(i*19)%173,18+i%4*3,i*16);
      sprout(ctx,564+(i*37)%57,96+(i*61)%179,18+i%4*4,i+2);
    }
    const {a,b}=model.positions,x=at(a),y=at(b),len=Math.abs(x-y);
    box(ctx,19,17,217,59,"#fdf7daef",15);
    label(ctx,"1 : 250",127,47,{face:"Fraunces",size:37});
    box(ctx,464,17,274,59,"#183c33ed",15);
    label(ctx,"AB   "+format(Math.abs(a-b)),601,47,{color:"#fffce6",size:31});
    box(ctx,24,290,712,97,"#fff9de",9,p.ink);
    for(let i=0;i<=20;i++){
      line(ctx,[[at(i),291],[at(i),i%2?307:323]],p.ink,2);
      if(i%2===0)label(ctx,i/2,at(i),344,{size:25});
    }
    label(ctx,"cm",380,372,{size:22,color:p.mark});
    line(ctx,[[at(3),102],[at(3),291]],"#fff7cb",5,[8,6]);
    dot(ctx,at(3),192,27,"#f8da87",p.ink,4);
    box(ctx,at(3)-70,81,140,38,"#fff9de",15);
    label(ctx,"Pflock",at(3),100,{size:25});
    for(let i=0;i<len;i+=16)box(ctx,Math.min(x,y)+i,175,16,34,"#e7b774",2,"#78502a");
    for(const [u,c,k] of [[x,p.mark,"A"],[y,p.other,"B"]]){
      line(ctx,[[u,208],[u,287]],"#fff8dc",6);
      line(ctx,[[u,208],[u,287]],c,3);
      dot(ctx,u,192,22,c,"#fff8dc",4);
      label(ctx,k,u,192,{size:28,color:"#fffbe8",weight:600});
    }
  }});
exercise({decoration:false,lead:"Greife die Pfosten im Plan oder verschiebe sie unten in Schritten von einem halben Zentimeter.",
 steps:[{title:"Ein Steg von 15 Metern",question:"Ein Zentimeter im Plan steht für 250 cm in der Natur. Rechne die 15 m um. Setze A auf den Pflock bei 1,5 cm. Baue den Steg nach rechts bis B. Verwende das gezeichnete Lineal.",
  widget:chart,fields:[
    number("real","Länge in der Natur",1500,{unit:"cm",wrong:"Ein Meter enthält 100 Zentimeter. Der Maßstab kommt erst danach."}),
    number("plan","Länge im Plan",6,{unit:"cm",wrong:"Wie viele Strecken von 250 cm passen in die Länge in der Natur?"})],
  validate:({a=1,b=10},record)=>{
    if(record.last.pending!==-1)return;
    if(a!==3)return "Die Länge allein reicht nicht. A gehört auf den hellen Pflock bei 1,5 cm.";
    if(b<=a)return "Der Steg soll nach rechts führen. B muss rechts von A liegen.";
    if(b!==15)return "Deine Rechnung passt. Auf der Karte ist der Steg "+format(b-a)+" lang. Addiere die berechnete Länge zur Position von A.";
  },hint:"Bleibe für die Rechnung auf beiden Seiten in Zentimetern. B liegt eine ganze Steglänge rechts von 1,5 cm.",
  solution:"15 m = 1 500 cm. Auf der Karte sind das 1 500 cm : 250 = 6 cm. B liegt bei 1,5 cm + 6 cm = 7,5 cm."}],
 ending:"Die Probe geht rückwärts. 6 cm · 250 = 1 500 cm, also genau 15 m."});
