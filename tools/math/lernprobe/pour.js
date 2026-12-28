import { bench } from "../../../shared/math/material/bench.js";
import { juiceGlass } from "../../../shared/math/material/juice.js";
import { measureCups } from "../../../shared/math/models/cup-measure.js";
import { measuringShelf } from "../../../shared/math/scenes/measuring-shelf.js";
import { box,line,label,dot,group } from "../../../shared/math/view/draw.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { number,choice } from "../../../shared/math/tasks/answer.js";
import { clamp } from "../../../shared/math/core/numbers.js";

export function pour(index){
  if(!index)return {alt:"Ein Literkrug ist zu drei Vierteln gefüllt. Sechs gleich große Gläser warten auf dem Tisch.",
    paint(ctx){
      bench("autumn",145,{foreground:false})(ctx,()=>{
        juiceGlass(ctx,117,322,{w:128,h:235,handle:true,steps:4,amount:.75});
        for(let i=0;i<6;i++)juiceGlass(ctx,265+86*i,322,{w:66,h:128*235/5/66});
        box(ctx,38,18,158,51,"#fff4cd",9,"#193733");
        label(ctx,"1 l",117,44,{size:35,color:"#193733"});
        box(ctx,280,52,396,58,"#193733",9);
        label(ctx,"3/4 l im Krug",478,81,{size:35,color:"#fff1ca"});
      });
    }};
  const rest=index===2;
  return {alt:rest?"Sieben gleich große Schichten Saft sind im Literkrug übrig. Acht Kästchen ergeben einen vollen Becher.":
    "Drei Viertel Liter im Krug und zwei leere Becher, die je 400 ml fassen.",
    paint(ctx){
      const shelf=measuringShelf(measureCups([3,4],[2,5]));
      shelf(ctx,{count:2,fine:rest?1:0,passed:rest?8:0,header:rest?"7/20 l oder 7/8 Becher?":"750 ml im Krug",
        caption:rest?"Beide Schilder für denselben Rest?":"Wie viele werden voll?",
        tags:rest?["voll","leer"]:["400 ml","400 ml"]});
    }};
}

// One division of the shared scale is a ninth of an hour. At constant
// speed the four quarters of the journey each occupy exactly two divisions.
export function journey(){
  return {goal:"Die Zeit bis zum Ziel",
    fields:[
      number("time","Zeit für den ganzen Weg als Bruch","8/9",{unit:"h",placeholder:"… / …",
        wrong:v=>v==="1/2"?"Eine halbe Stunde wäre schon kürzer als die Zeit bis zur Zwischenstation. Welcher Bruchteil des Weges fehlt noch?":"Teile die gemessene Zeit durch die Anzahl der schon geschafften Viertel. Wie viele Viertel brauchst du insgesamt?"}),
      choice("test","Woran erkennst du, dass die Rechnung passt?",{
        left:"Die Gesamtzeit mal 1/4 ergibt die gemessene Zeit.",trip:"Die Gesamtzeit mal 3/4 ergibt die gemessene Zeit.",right:"Die gemessene Zeit mal 3/4 ergibt die Gesamtzeit."
      },"trip",{wrong:"Du kennst die Zeit bis zum dritten von vier gleich langen Abschnitten. Wie kommst du vom ganzen Weg zu diesem Stück?"})
    ],
    transfer:"Die ersten drei Viertel gehst du wie bisher. Das letzte Viertel geht steil bergauf und dauert doppelt so lange wie das erste Viertel. Reicht dann noch eine Stunde?",
    sample:"Die ersten drei Viertel dauern zusammen 2/3 Stunde, also 6/9 Stunde. Für das letzte Viertel brauchst du jetzt 2 · 2/9 = 4/9 Stunde. Zusammen sind das 10/9 Stunden. Du überschreitest die Stunde um 1/9 Stunde. Das sind sechs Minuten und 40 Sekunden.",
    picture:unfold({paper:"linen",body:330,develop:4.6,rest:2.5,
      alt:"Vier gleich lange Wegstücke. Eine Uhr misst bis zur dritten Marke zwei Drittel einer Stunde.",
      explain:"Die ersten drei Wegviertel brauchen zusammen sechs Neuntel einer Stunde. Jedes Wegviertel braucht zwei Neuntel. Für den ganzen Weg sind es acht Neuntel.",
      start:"3/4 des Weges in 2/3 h",finish:"4 · 2/9 h = 8/9 h",
      draw({ctx,p,progress:t}){
        const x=i=>73+68*i,show=clamp(4*t),full=clamp((t-.52)/.38);
        const tag=(s,a,y,col=p.ink)=>label(ctx,s,x(a),y,{size:32,color:col});
        line(ctx,[[x(0),94],[x(8),94]],"#cdb383",30);
        line(ctx,[[x(0),94],[x(6),94]],p.mark,26);
        if(full>0)line(ctx,[[x(6),94],[x(6+2*full),94]],p.other,26);
        tag("Start",0,42);tag("3/4",6,42);tag("Ziel",8,42);
        for(let i=0;i<=8;i+=2)dot(ctx,x(i),94,11,p.paper,p.ink,3.8);
        for(const i of [0,6])line(ctx,[[x(i),114],[x(i),219]],p.ink,3,[4,7]);
        box(ctx,x(0),219,408,46,p.mark,7);
        if(full>0)box(ctx,x(6),219,136*full,46,p.other,5);
        tag(t<.28?"2/3 h":"6/9 h",3,300);
        group(ctx,{opacity:show},()=>{
          for(let i=1;i<=8;i++){
            const main=i%2===0;
            if(main&&i!==6)line(ctx,[[x(i),114],[x(i),217]],p.ink,3,[4,7]);
            if(i<=6+2*full)line(ctx,[[x(i),220],[x(i),264]],p.paper,4);
          }
          for(let i=0;i<4;i++)group(ctx,{opacity:clamp((t-.18-.13*i)*10)},()=>tag("2/9 h",2*i+1,165));
        });
        group(ctx,{opacity:full},()=>tag("2/9 h",7,300));
      }})
  };
}
