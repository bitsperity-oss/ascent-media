import { rainCups } from "../../../shared/math/scenes/rain-cups.js";
import { fieldBook } from "../../../shared/math/material/field-book.js";
import { statistics } from "../../../shared/math/models/chance.js";
import { box,line,label,group } from "../../../shared/math/view/draw.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { number,choice } from "../../../shared/math/tasks/answer.js";
import { clamp,mix } from "../../../shared/math/core/numbers.js";

const days=["Mo","Di","Mi","Do","Fr"];
const ink="#133c35",red="#8a341a";
export function rain(index){
  if(!index)return {alt:"Von Montag bis Freitag stehen 2, 0, 4, 2 und 17 mm Regen in den Gläsern. Dienstag wurde gemessen.",
    paint(ctx){
      const cups=rainCups();
      cups.row(ctx,[2,0,4,2,17],days);cups.note(ctx,"Jedes Glas steht für einen Tag");
    }};
  return {alt:"Schulweg in Minuten. Woche eins 12, 11, 14 und 11. Woche zwei 16, 11, 13 und 16.",
    paint(ctx){
      fieldBook({seed:687})(ctx);
      label(ctx,"Schulweg in Minuten",411,70,{size:35,color:ink});
      for(let i=0;i<4;i++)label(ctx,days[i],309+106*i,132,{size:31,color:ink});
      for(const [j,week] of [[12,11,14,11],[16,11,13,16]].entries()){
        const y=202+j*82;
        label(ctx,"Woche "+(j+1),194,y,{size:28,color:ink,max:115});
        for(const [i,n] of week.entries()){
          const x=309+i*106;
          box(ctx,x-45,y-34,90,68,j?"#f7ddb7":"#daebd3",8,ink);
          label(ctx,n+"",x,y,{size:39,color:ink});
        }
      }
    }};
}

export function running(){
  const data=[8,8,10,30],corrected=[8,8,10,14];
  const before=statistics(data),after=statistics(corrected);
  let page;
  return {goal:"Die korrigierte Laufzeit",
    fields:[
      number("first","Mittelwert vor der Korrektur",before.mean,{unit:"min",wrong:"Addiere alle vier Laufzeiten, auch wenn zwei gleich sind. Verteile diese Summe auf vier Läufe."}),
      number("last","Mittelwert nach der Korrektur",after.mean,{unit:"min",wrong:"Um wie viele Minuten wurde die Summe kleiner? Teile diese Änderung auf alle vier Läufe auf."}),
      choice("middle","Was geschieht mit dem Median?",{
        follow:"Er sinkt wie der Mittelwert um vier Minuten.",same:"Er bleibt bei neun Minuten.",one:"Er bleibt bei zehn Minuten."
      },"same",{wrong:"Nimm in der sortierten Reihe nur den zweiten und den dritten Platz. Welchen Wert haben sie im Mittel?"})
    ],
    sample:"Ordne die Zeiten neu. In der Reihe 6, 8, 8, 10 stehen jetzt zwei Achten in der Mitte. Der Median fällt von neun auf acht Minuten. Vorher wechselte nur die größte Zahl ihren Wert. Jetzt ist aus der größten Zahl die kleinste geworden.",
    transfer:"Ändere die letzte Zeit noch einmal, diesmal auf sechs Minuten. Bleiben die beiden mittleren Plätze immer noch gleich besetzt?",
    picture:unfold({paper:"linen",body:400,develop:4.7,rest:2.4,
      alt:"Vier Balken reichen von null bis 8, 8, 10 und 30 Minuten. Die letzte Zeit wird überprüft.",
      explain:"Nur der längste Balken wird kürzer. Der Mittelwert wandert von 14 zu 10. Die beiden mittleren Balken bleiben bei 8 und 10 Minuten. Ihr Mittel ist 9.",
      start:"Korrektur von 30 auf 14 min",finish:"Median (8 + 10) : 2 = 9 min",
      draw({ctx,progress:t}){
        page??=fieldBook({seed:725});
        page(ctx);
        const u=clamp((t-.18)/.5),emphasis=clamp((t-.69)*6);
        const x=v=>162+14.3*v;
        label(ctx,"Laufzeit in Minuten",413,54,{size:34,color:ink});
        group(ctx,{opacity:emphasis},()=>box(ctx,148,128,520,99,"#d1e6bd",8,ink));
        for(const v of [0,10,20,30]){
          line(ctx,[[x(v),82],[x(v),282]],v?"#133c3582":ink,v?2:3);
          label(ctx,v+"",x(v),304,{size:26,color:ink});
        }
        for(const [i,n] of data.entries()){
          const y=102+50*i,v=mix(n,corrected[i],u);
          box(ctx,x(0),y-16,x(v)-x(0),32,i===3?red:"#1f6855",3,ink);
          if(i===3&&u>0)line(ctx,[[x(v),y],[x(n),y]],red,4,[6,6]);
          label(ctx,v===Math.round(v)?String(v):"…",638,y,{size:33,color:i===3?red:ink});
        }
        group(ctx,{opacity:clamp(t*9)},()=>{
          const mean=x(mix(before.mean,after.mean,u));
          line(ctx,[[mean,78],[mean,279]],"#ffefa7",8);
          line(ctx,[[mean,78],[mean,279]],ink,3,[4,6]);
          const text=u===0?"14 min":u===1?"14 → 10 min":"…";
          label(ctx,"Mittelwert   "+text,411,348,{size:31,color:ink});
        });
      }})
  };
}
