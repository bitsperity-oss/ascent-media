import {number} from "../../../shared/math/tasks/answer.js";
import {group,line,dot,label,box,arrow} from "../../../shared/math/view/draw.js";
import {clamp,mix} from "../../../shared/math/core/numbers.js";
import {unfold} from "../../../shared/math/scenes/unfold.js";

// Each of the 36 pots keeps its place. Only the table boundaries change.
// The 12 pots given away form a separate fourth row in both arrangements.
export function paintBox(n){
  if(n!==9&&n!==6)throw RangeError("Sechs oder neun Tische");
  const each=36/n;
  return Array.from({length:48},(_,id)=>({
    id,x:276+40*(id%12),y:99+68*Math.floor(id/12)+(id>=36?57:0),
    table:id<36?Math.floor(id/each):null
  }));
}
const ink=["#c53f21","#20658c","#c87b18","#376e60","#b85567","#5d5381"];
function pot(ctx,{id,x,y}){
  dot(ctx,x+1,y+3,16,"#61371855");
  dot(ctx,x,y,15,"#fdf1d0","#72412e",1.3);
  dot(ctx,x,y,11,ink[(id+Math.floor(id/12))%ink.length]);
  dot(ctx,x-4,y-4,3,"#fffffac2");
}
function gauge(ctx,p,u){
  const at=t=>198-t*48;
  const start=at(-2),end=at(2.5),level=mix(start,end,u);
  box(ctx,20,20,201,388,"#fbf8eaca",28,p.soft);
  line(ctx,[[42,198],[205,198]],p.other,2,[7,6]);
  box(ctx,57,38,28,338,"#fffdf7",14,p.other);
  box(ctx,62,level,18,376-level,"#be4631",6);
  dot(ctx,71,368,21,"#be4631",p.other,2);
  dot(ctx,66,364,6,"#ffdfae");
  for(let i=-6;i<=6;i++){
    const y=at(i/2);
    line(ctx,[[62,y],[i%2?70:77,y]],"#5b3928",2);
  }
  label(ctx,"0 °C",155,171,{color:p.other,size:31});
  label(ctx,"mittags",151,335,{color:p.ink,size:30});
  label(ctx,"−2 °C",151,267,{color:p.other,size:34});
  line(ctx,[[63,start],[202,start]],p.other,2.4);
  group(ctx,{opacity:clamp(u*4)},()=>{
    arrow(ctx,[95,start],[95,level],p.mark,5,14);
  });
  group(ctx,{opacity:clamp((u-.75)*4)},()=>{
    label(ctx,"morgens",150,50,{color:p.ink,size:29});
    label(ctx,"+2,5 °C",157,110,{color:p.mark,size:32});
    line(ctx,[[63,end],[202,end]],p.mark,2.4);
  });
}
function tables(ctx,p,n,fill){
  const items=paintBox(n),each=36/n;
  for(let t=0;t<n;t++){
    const {x,y}=items[t*each],w=each*40-6;
    if(t>=6){
      box(ctx,x-17,y-29,w,58,"#ffffff5c",10,p.other);
      group(ctx,{opacity:1-fill},()=>label(ctx,"?",x-17+w/2,y,{color:p.other,size:35}));
    }
    group(ctx,{opacity:t>=6?fill:1},()=>{
      box(ctx,x-17,y-26,w,58,"#643d2a44",11);
      box(ctx,x-17,y-29,w,58,n===9?"#bd8958":"#deb37b",11,"#875839");
      line(ctx,[[x-7,y+22],[x-27+w,y+22]],"#855835",1.5);
    });
  }
}
const picture=unfold({
  alt:"Mittags steht das Thermometer auf minus zwei Grad. Sechs Tische stehen im Haus. Ob auch die drei im Hof öffnen, hängt von der Temperatur am Morgen ab.",
  explain:"Vom Mittag geht der Pfeil 4,5 Grad nach oben bis auf plus 2,5 Grad am Morgen. Auf neun Tischen stehen je vier Töpfchen. Die 36 bleiben an Ort und Stelle, auch wenn sechs Gruppen zu je sechs daraus werden. Die zwölf verschenkten Töpfchen bilden eine eigene vierte Reihe.",
  start:"Morgens warm genug für den Hof?",finish:"36 + 12 = 48 Töpfchen",
  body:420,foot:88,size:36,paper:"tide",develop:8.4,rest:2.6,
  draw({ctx,p,progress:q}){
    const u=clamp((q-.06)/.28),fill=clamp((q-.36)/.12);
    const give=clamp((q-.55)/.12),swap=clamp((q-.76)/.13);
    gauge(ctx,p,u);
    const title=(text,v,y=41,color=p.ink)=>group(ctx,{opacity:v},()=>{
      label(ctx,text,496,y,{size:35,color,max:480});
    });
    title("Sechs Tische im Haus",1-clamp(fill*2));
    title("Im Hof ab 0 °C",1-clamp(fill*2),318,p.other);
    title("Um 4,5 Grad gesunken",1-clamp(u*4),375,p.mark);
    title("9 Tische mit je 4",clamp(fill*2-1)*(1-clamp(swap*2)));
    title("9 · 4 = 6 · 6",clamp(2*swap-1));
    group(ctx,{opacity:1-swap},()=>tables(ctx,p,9,fill));
    group(ctx,{opacity:swap},()=>tables(ctx,p,6,1));
    group(ctx,{opacity:give},()=>{
      line(ctx,[[260,274],[732,274]],p.other,2,[6,6]);
      title("Vorher verschenkt",1,308,p.mark);
      box(ctx,257,329,478,58,"#f9d187",12,"#946437");
    });
    for(const item of paintBox(9)){
      const opacity=item.table===null?give:fill;
      group(ctx,{opacity},()=>pot(ctx,item));
    }
  }
});

export const winter={
  name:"Farbe fürs Laternenfest",from:["6F","6G","6D"],field:"ratio",
  invite:"Ein Wetterwechsel entscheidet, wie ihr die Farben verteilt. Wie voll war die Kiste am Anfang?",
  goal:"Wie viele Farbtöpfchen waren in der Kiste?",
  task:"Die Werkstatt hat sechs Tische im Haus. Ab 0 °C am Morgen öffnen drei weitere im Hof. Mittags sind es −2 °C. Seit dem Morgen ist die Temperatur um 4,5 Grad gesunken. Ein Viertel der Farbtöpfchen aus der Kiste ging vor dem Fest an die Schule. Der ganze Rest verteilt sich gleichmäßig auf die geöffneten Tische. Auf jedem stehen vier Töpfchen.",
  fields:[
    number("morning","Temperatur am Morgen","2,5",{unit:"°C",wrong:"Zeichne den Weg vom Morgen zum Mittag als Pfeil nach unten. Du kennst die Pfeilspitze. In welche Richtung musst du von dort zurückgehen?"}),
    number("all","Töpfchen vor dem Verschenken",48,{wrong:raw=>{
      if(raw==="36")return "Auf den Tischen steht nur der Rest. Wie viele von vier gleich großen Teilen sind das?";
      if(raw==="45")return "Das Geschenk war ein Viertel der vollen Kiste. Wie viele solcher Viertel stehen noch auf den Tischen?";
      if(raw==="32")return "Für die Anzahl der Tische gilt der Morgen. Lag die Temperatur da wirklich unter null?";
      return "Entscheide mit der Morgentemperatur, wie viele Tische öffnen. Was bleibt von vier gleichen Teilen nach dem Geschenk?";
    }}),
    number("six","Wenn nur die sechs Tische im Haus öffnen, wie viele Töpfchen vom selben Rest bekommt dann jeder Tisch?",6,{wrong:raw=>raw==="8"?
      "Die Schule behält ihr Geschenk. Welche Menge kannst du wirklich neu verteilen?":"Die Zahl der Töpfchen auf allen Tischen zusammen bleibt gleich. Prüfe deinen Vorschlag durch Multiplikation mit sechs."})
  ],
  hint:"Gehe vom Mittag rückwärts zum Morgen. Finde dann die Zahl der Tische. Zeichne für die volle Kiste vier gleich große Fächer. Wie viele Fächer entsprechen dem Rest?",
  solution:"Morgens waren es −2 °C + 4,5 °C = 2,5 °C. Damit öffnen neun Tische. Auf ihnen stehen 9 · 4 = 36 Töpfchen. Das sind drei Viertel der Kiste. Ein Viertel enthält 36 : 3 = 12 Töpfchen. Also waren es anfangs 48. Verteilst du nur den Rest neu, bekommt jeder der sechs Tische 36 : 6 = 6 Töpfchen.",
  transfer:"Ein Kind sagt, die Schule habe ein Viertel bekommen. Ein anderes sagt, das Geschenk sei ein Drittel so groß wie der Rest. Können beide recht haben? Prüfe es auch mit einer anderen Kistengröße.",
  sample:"Ja. Das Geschenk umfasst einen von vier gleichen Teilen der ganzen Kiste. Der Rest besteht aus drei solchen Teilen. Bei 24 Töpfchen sind sechs ein Viertel von 24 und zugleich ein Drittel der übrigen 18.",
  picture
};
