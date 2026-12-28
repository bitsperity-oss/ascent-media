import { sequence } from "../../shared/math/stage/sequence.js";
import { equalSharing } from "../../shared/math/models/equal-sharing.js";
import { loaf,breadBoard } from "../../shared/math/material/loaf.js";
import { fractionMark } from "../../shared/math/view/marks.js";
import { label,box,line,group } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";

const table=breadBoard();
const loaves=[loaf(),loaf({rye:true}),loaf({seed:77})];
const sharing=equalSharing(3,4),w=128;
function share({ctx,p,m}){
  table(ctx);
  const cut=m.range(18.8,20.2),apart=m.range(26.8,30.5)-m.range(82.4,88.3);
  const selected=m.range(35.8,37.7)-m.range(70.7,73);
  const x=i=>380+(i-1.5)*(w+36*apart);
  const y=k=>170+83*(k-1);
  for(const [j,portion] of sharing.byOwner.entries()){
    const cx=x(j);
    const color=j?p.ink:p.mark;
    group(ctx,{opacity:apart},()=>{
      box(ctx,cx-75,34,150,277,j===0?"#fae2a8":"#fbf2da",22,color);
      label(ctx,"Kind "+(j+1),cx,335,{size:31,color,weight:570});
    });
    for(const s of portion){
      const k=s.loaf;
      const up=j===0&&m.t>=44&&m.t<=51?m.stagger(k,1.3,44.9,.45):0;
      const opacity=1-(j?.72:0)*selected;
      loaves[k](ctx,cx-w/2,y(k)-29,4*w,58,{from:s.from,to:s.to,opacity,edge:apart===1});
      if(up)group(ctx,{opacity:up},()=>{
        box(ctx,cx-27,y(k)-21,54,46,"#fff4d8",9);
        label(ctx,k+1,cx,y(k)+2,{size:36,color:p.ink});
      });
    }
  }
  if(m.t<26)group(ctx,{opacity:cut},()=>{
    for(let i=1;i<=3;i++)line(ctx,[[124+w*i,47],[124+w*i,292]],"#fff2d6",4.4,[7,6]);
  });
  if(m.t<26||m.t>=89){
    const text=m.t<17?"3 gleich große Brote":m.t<26?"4 gleiche Teile pro Brot":"wieder 3 ganze Brote";
    label(ctx,text,380,337,{size:35,color:p.ink,weight:570});
  }
  if(m.t>52&&m.t<70){
    group(ctx,{opacity:m.range(52,53)-m.range(68.7,70)},()=>{
      box(ctx,263,60,424,227,"#fffae9",16,p.ink);
      label(ctx,"Anteil von Kind 1",475,103,{size:34,color:p.ink});
      label(ctx,"3 : 4 =",411,205,{size:51,face:"Fraunces",color:p.ink});
      fractionMark(ctx,p,sharing.share.count,sharing.share.parts,566,205,{size:48,color:p.mark});
    });
  }
}
sequence([{paint:share,paper:"linen",lines:[
  [0,"Drei Brote liegen auf dem Tisch. Vier Kinder haben Hunger. Für jedes Kind ein ganzes Brot? Dafür fehlt einer der Laibe."],
  [8,"Wir wollen jedem Kind gleich viel von jeder Sorte geben. Fang mit dem oberen Brot an. In wie viele Stücke würdest du es teilen?"],
  [17,"Wir schneiden jedes Brot in vier gleich große Teile. Ein Stück aus der obersten Reihe ist jetzt ein Viertel eines Brotes.","1/4"],
  [26,"Wir schieben die Spalten auseinander. In jeder Spalte steht von oben nach unten ein Stück von jedem Brot."],
  [35,"Verfolge die Spalte ganz links. Das erste Kind bekommt oben ein Viertel und in den beiden anderen Reihen genauso viel."],
  [44,"Ein Viertel, zwei Viertel, drei Viertel. So viel wie drei Stücke desselben Brotes.","1/4 + 1/4 + 1/4 = 3/4"],
  [52,"Die drei Brote teilen wir durch vier. Der Bruchstrich ist eine andere Schreibweise für das Teilen.","3 : 4 = 3/4"],
  [61,"Oben steht, wie viele Brote verteilt werden. Unten steht, wie viele Kinder sich die Brote teilen."],
  [70,"Alle vier Kinder bekommen gleich große Anteile. Gibt es einen Weg zu prüfen, ob wirklich alles verteilt wurde?"],
  [79,"Schiebe die vier Anteile wieder zusammen. Jedes Stück findet seine Nachbarn aus demselben Brot."],
  [88,"Oben liegen vier Viertel. In der Mitte und unten auch. Das ergibt wieder genau drei ganze Brote.","4 · 3/4 = 3"],
  [97,"Vier gleich große Anteile ergeben den ganzen Vorrat. Der Anteil eines Kindes ist drei Viertel eines Brotes."]
]}],{cover:42});
