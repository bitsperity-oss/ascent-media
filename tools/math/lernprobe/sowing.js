import { forestTable } from "../../../shared/math/material/bark.js";
import { bean } from "../../../shared/math/material/bean.js";
import { apple } from "../../../shared/math/material/orchard.js";
import { supplyPipe } from "../../../shared/math/material/oak-tank.js";
import { pumpComparison } from "../../../shared/math/scenes/equal-pumps.js";
import { equalGrids } from "../../../shared/math/models/equal-grids.js";
import { supply } from "../../../shared/math/models/flow.js";
import { box,line,label,dot,group } from "../../../shared/math/view/draw.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { number,choice } from "../../../shared/math/tasks/answer.js";
import { clamp } from "../../../shared/math/core/numbers.js";

const ink="#10382f",cream="#fff0bd";
export function sowing(index){
  if(index===2)return {alt:"Ein leeres Fass mit einer Pumpe und ein gleich großes leeres Fass mit zwei Pumpen. Beide fassen 24 Liter.",
    paint:ctx=>pumpComparison()({}).paint({ctx,model:{show:false}})};
  if(index===1)return {alt:"Drei Kisten. In jeder liegen vier Reihen mit je zwei Äpfeln.",
    paint(ctx){
      forestTable()(ctx);
      for(let i=0;i<3;i++){
        box(ctx,37+233*i,48,220,305,"#693d22",12,cream);
        box(ctx,49+233*i,60,196,281,"#f8db9c",7,"#361c09");
        for(let j=0;j<8;j++)apple(ctx,105+233*i+85*(j%2),102+67*Math.floor(j/2),30,8*i+j+47);
      }
    }};
  return {alt:"Vier waagerechte Reihen mit je sechs Bohnen. Zwei weitere Reihen sind noch leer.",
    paint(ctx){
      forestTable()(ctx);
      for(let i=0;i<6;i++){
        const y=55+58*i;
        box(ctx,125,y-26,510,52,i<4?cream:"#20150859",6,cream);
        for(let j=0;j<6&&i<4;j++)bean(ctx,177+81*j,y,26,{id:6*i+j});
      }
    }};
}

export function faucets(){
  // Each drop represents the volume of a single tap-minute. The same 90
  // identities change places. Only complete arrays are interpreted as time.
  const taps=6,minutes=15,total=taps*minutes,n=10;
  const time=supply(n,1,total).time;
  let field;
  return {goal:"Das volle Becken",
    fields:[
      number("minutes","Zeit mit zehn Hähnen",time,{unit:"min",
        wrong:v=>+v>=minutes?"Bei gleich starken Hähnen fließt mit zehn Hähnen jede Minute mehr Wasser. Wie wirkt sich das auf die Wartezeit aus?":"Wie viele Minuten bräuchte ein einziger Hahn? Verteile dieselbe Arbeit auf zehn."}),
      choice("fixed","Was bleibt bei diesem Vergleich gleich?",{
        speed:"Die Wassermenge aus allen Hähnen pro Minute.",all:"Die Wassermenge bis zur Füllmarke.",each:"Die gesamte Wassermenge, die jeder einzelne Hahn bis zum Schluss liefert."
      },"all",{wrong:"In beiden Fällen fängst du mit einem leeren Becken an und hörst an derselben Marke auf."})
    ],
    sample:"Mit zehn Hähnen füllt sich die erste Hälfte in 4,5 Minuten. Danach fließt pro Minute nur halb so viel Wasser. Für die gleich große zweite Hälfte brauchst du doppelt so lange, also neun Minuten. Insgesamt sind es 13 Minuten und 30 Sekunden.",
    transfer:"Ab der Hälfte der Füllung fallen fünf der zehn Hähne aus. Wie lange brauchst du jetzt insgesamt?",
    picture:unfold({paper:"tide",body:396,develop:4.2,rest:2.4,
      alt:"Jede der sechs Reihen gehört zu einem Hahn. Ein Tropfen steht für die Wassermenge, die ein Hahn in einer Minute liefert.",
      explain:"Die 90 Tropfen bilden jetzt zehn Reihen zu je neun Tropfen. Die Wassermenge für das ganze Becken hat sich nicht geändert.",
      start:"1 Tropfen zeigt 1 Minute an einem Hahn",finish:"6 · 15 = 10 · 9",
      draw({ctx,progress:t}){
        field??=equalGrids(total,[minutes,time],{x:405,y:209,step:29});
        const u=clamp((t-.18)/.69);
        const {points,grid}=field.at(u);
        const amount=grid?1:Math.max(1-10*u,1-10*(1-u),0);
        const arr=grid??field.grids[Math.round(u)];
        const {left,top,rows,cols}=arr;
        const caption=u===0?"6 Hähne · 15 Minuten":u===1?"10 Hähne · 9 Minuten":"Dieselbe Wassermenge";
        label(ctx,caption,380,30,{size:35,color:ink});
        group(ctx,{opacity:amount},()=>{
          for(let i=0;i<rows;i++){
            const y=top+29*(i+.5);
            supplyPipe(ctx,[[left-99,y-4],[left-62,y-4],[left-57,y+2]]);
            box(ctx,left-89,y-14,22,6,"#a74727",3,ink);
            line(ctx,[[left-33,y],[left+29*cols,y]],"#408aac64",2);
          }
        });
        for(const [x,y] of points){
          dot(ctx,x,y,10.8,"#3d9aa2","#13546a",2);
          dot(ctx,x-3,y-3,3.8,"#d1fff5");
        }
      }})
  };
}
