import { alpineLake } from "../../../shared/math/material/alpine-lake.js";
import { weatherDial,signedGauge } from "../../../shared/math/view/weather-dial.js";
import { lakeStaves } from "../../../shared/math/scenes/lake-staves.js";
import { group,dot,box,line,label,arrow } from "../../../shared/math/view/draw.js";
import { gradient } from "../../../shared/math/view/surface.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { number } from "../../../shared/math/tasks/answer.js";
import { clamp,mix } from "../../../shared/math/core/numbers.js";

const ink="#11363b",ivory="#fff2c9";
export function lake(index){
  if(index===2)return {alt:"Die Wasserlinie schneidet die linke Messlatte bei −2 cm und die rechte bei +2 cm.",
    paint:ctx=>lakeStaves({offset:4})(ctx,-2)};
  if(index===1)return {alt:"Heute minus drei Grad. Seit gestern vier Grad kälter. Auf der Skala ist der heutige Stand markiert.",
    paint(ctx){
      alpineLake()(ctx,0);
      weatherDial(ctx,135,86,{title:"gestern",w:218});
      weatherDial(ctx,380,86,{title:"seit gestern",value:"−4",w:218,accent:true});
      weatherDial(ctx,625,86,{title:"heute",value:"−3",w:218});
      signedGauge(ctx,{min:-6,max:5,point:-3,heading:"Lufttemperatur in °C"});
    }};
  return {alt:"Zwei Wetteranzeigen vor dem Bergsee. Auf beiden steht −3 °C. Links steht „Luft heute“, rechts „seit gestern“.",
    paint(ctx){
      alpineLake()(ctx,0,{shade:.36});
      weatherDial(ctx,210,239,{title:"Luft heute",value:"−3"});
      weatherDial(ctx,547,239,{title:"seit gestern",value:"−3",accent:true});
    }};
}

function cabin(ctx,y){
  const brass=gradient(ctx.createLinearGradient(98,y,255,y),"#a16531","#ffd584","#f5e1ae","#cf9445","#b87530");
  line(ctx,[[175,14],[175,y]],ink,8);
  line(ctx,[[175,14],[175,y]],"#d9ac68",4);
  box(ctx,100,y-21,150,42,brass,5,ink);
  for(const x of [112,189])box(ctx,x,y-15,49,26,"#e8ffff",4,ink);
  line(ctx,[[175,y-18],[175,y+18]],ink,3);
  dot(ctx,175,y,7,ink,ivory,2);
}
export function lift(){
  const y=n=>158-40*n;
  return {goal:"Die Fahrt im Aufzug",
    fields:[
      number("floor","Etage am Ende",-4,{wrong:"Starte mit der Etage unter null. Achte beim zweiten Teil der Fahrt auf die Richtung."}),
      number("distance","Abstand zur Startetage",2,{unit:"Etagen",wrong:v=>String(v)==="-2"?"Das Vorzeichen zeigt, wo das Ziel liegt. Ein Abstand gibt nur an, wie viele Etagen du direkt zurücklegen würdest.":"Verbinde Start und Ziel direkt. Wie viele Schritte liegen dazwischen?"}),
      number("path","Gesamte Fahrt",10,{unit:"Etagen",wrong:"Auch die Etagen, an denen du zweimal vorbeikommst, zählen für beide Fahrten."})
    ],
    sample:"Eine mögliche Fahrt geht fünf Etagen hinauf und sieben hinab. Von −2 kommst du über +3 nach −4. Fünf der sieben Etagen abwärts führen nur zum Start zurück. So bleiben von zwölf gefahrenen Etagen zwei nach unten übrig.",
    transfer:"Erfinde eine andere Fahrt mit demselben Start und Ziel, die insgesamt zwölf Etagen lang ist.",
    picture:unfold({paper:"linen",body:400,develop:5.4,rest:2.2,
      alt:"Ein Aufzug wartet in Etage minus zwei. Dies ist der Start der Fahrt.",
      explain:"Die Kabine fährt von minus zwei über plus zwei bis minus vier. Zwei Pfeile zeigen vier Etagen hinauf und sechs hinab. Der direkte Pfeil führt nur zwei Etagen abwärts.",
      start:"Start in Etage −2",finish:"Weg 10 Etagen   |   Abstand 2",
      draw({ctx,progress:t,p}){
        const up=clamp(t/.31),down=clamp((t-.35)/.42),direct=clamp((t-.81)/.18);
        const here=-2+4*up-6*down;
        box(ctx,80,10,190,381,ink,14);
        for(let i=-5;i<=3;i++){
          const colour=i===-2?p.mark:ink;
          line(ctx,[[83,y(i)],[265,y(i)]],"#a4beb4",1.8);
          label(ctx,String(i).replace("-","−"),41,y(i),{size:32,color:colour});
          line(ctx,[[274,y(i)],[728,y(i)]],"#a79a7f",1.7,i===0?[]:[4,7]);
        }
        const travel=(x,a,b,progress,caption,col)=>{
          if(!progress)return;
          const yy=y(mix(a,b,progress));
          if(Math.abs(y(a)-yy)>2)arrow(ctx,[x,y(a)],[x,yy],col,8,Math.min(17,Math.abs(y(a)-yy)*.4));
          dot(ctx,x,y(a),7,col);
          group(ctx,{opacity:clamp((progress-.74)*4)},()=>{
            const cy=(y(a)+y(b))/2;
            box(ctx,x+9,cy-24,72,48,p.paper,7);
            label(ctx,caption,x+45,cy,{size:35,color:col});
          });
        };
        cabin(ctx,y(here));
        dot(ctx,280,y(-2),8,p.mark,ivory,2);
        travel(310,-2,2,up,"+4",p.other);
        travel(430,2,-4,down,"−6",p.mark);
        travel(614,-2,-4,direct,"2",ink);
        for(const [x,s] of [[392,"Fahrt"],[630,"Abstand"]]){
          box(ctx,x-87,13,174,49,ink,9);
          label(ctx,s,x,37,{color:ivory,size:32});
        }
        if(!t)label(ctx,"Start",351,y(-2)-17,{size:30,color:p.mark});
      }})
  };
}
