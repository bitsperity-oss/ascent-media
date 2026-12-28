import { sequence } from "../../shared/math/stage/sequence.js";
import { loaf,breadBoard } from "../../shared/math/material/loaf.js";
import { equalParts } from "../../shared/math/models/equal-parts.js";
import { label,box,line,group } from "../../shared/math/view/draw.js";
import { spanMark } from "../../shared/math/view/marks.js";
import { notation,frac,tint } from "../../shared/math/view/notation.js";

const table=breadBoard(),bread=loaf({rye:true,seed:233});
const a=equalParts(3,4),b=a.refine(2);
const start=92,w=576,step=w/b.parts;
function retell({ctx,p,m}){
  table(ctx);
  const {t}=m,raise=m.range(1.7,4.7);
  const join=m.range(74.3,79.6)-m.range(100,101.7);
  const grow=m.range(111.6,116.8);
  const n=b.count-3*(m.range(101.8,103.3)-grow);
  const used=start+step*b.count;
  const cut=i=>m.range(i<3?18+i*1.8:36,i<3?19.1+i*1.8:37.7)*(1-join);
  const plaque=t<16?"3 von 4":t<38?"Gleich große Teile?":t<73?"6 von 8":t<83?"Je zwei zusammen":t<100?"3 von 4":t<103.3?"Nur drei nehmen":t<111?"nur 3 von 8":t<116.8?"Wie viele fehlen?":"wieder 6 von 8";
  if(t<9||t>=17)label(ctx,plaque,380,63,{size:35,color:p.ink,weight:570});
  box(ctx,start-9,97,used-start+16,81,"#bfdbb5",8,"#3b6940");
  if(t>=9&&t<17)group(ctx,{opacity:m.range(9,10)},()=>spanMark(ctx,p,start,start+6*step,92,"für den Ausflug",{above:true,size:28}));
  for(let i=0;i<8;i++){
    const x=start+i*step;
    const picked=Math.min(1,Math.max(0,n-i));
    const top=106+raise*(1-picked)*80;
    bread(ctx,x,top,w,56,{from:i/8,to:(i+1)/8,edge:false});
    if(i>0){
      const strength=i%2?cut((i-1)/2):1;
      group(ctx,{opacity:strength},()=>{
        if(i%2!==0&&strength<1)line(ctx,[[x,top-5],[x,top+62]],"#713719",6);
        line(ctx,[[x,top-5],[x,top+62]],i%2?"#fff1c1":"#fffae7",3.4);
      });
    }
  }
  if(t>=17&&t<44){
    for(let i=0;i<4;i++){
      const labelCount=cut(i)===1?"2":"1";
      label(ctx,labelCount,start+(2*i+1)*step,271,{size:37,color:i===3?p.mark:p.ink});
    }
    label(ctx,t<23?"Ein Schnitt pro Viertel":t<37.7?"Das letzte Stück ist noch doppelt so breit.":"Jetzt sind alle acht gleich breit.",380,334,{size:30,color:p.ink,max:607});
  }else if(t<17){
    notation(ctx,p,frac(a.count,a.parts),380,305,{size:50});
  }else if(t>=44){
    const op=t<73?"·":":",factor=tint([op,2],p.mark);
    const original=frac(a.count,a.parts),fine=frac(b.count,b.parts);
    const middle=q=>frac([q.count,factor],[q.parts,factor]);
    const row=t<53?[original,"=",fine]:
      t<73?[original,"=",middle(a),"=",fine]:
      t<100?[fine,"=",middle(b),"=",original]:
      t<103.3?[fine,"=",original]:t<116.8?[frac(3,8),"<",original]:[fine,"=",original];
    notation(ctx,p,row,380,303,{size:50,width:580});
  }
}
sequence([{paint:retell,paper:"linen",lines:[
  [0,"Drei Viertel eines Brotes sind für den Ausflug. Das übrige Viertel bleibt für morgen. Wir möchten kleinere Stücke mitnehmen."],
  [9,"Merk dir die Länge im grünen Rahmen. Sie zeigt, wie viel Brot für heute eingepackt wird.","3/4"],
  [17,"Wir halbieren jedes der drei Stücke für heute. Dann haben wir sechs für heute und eins für morgen. Sind das sechs Siebtel?"],
  [26,"Schau auf das rechte Ende. Das letzte Stück ist doppelt so breit. Siebtel müssten alle gleich groß sein."],
  [35,"Teile auch das letzte Viertel in zwei Hälften. Jetzt kannst du alle Stücke mit derselben Einheit zählen. Es sind acht."],
  [44,"Sechs der acht Stücke liegen im grünen Rahmen. Seine Länge ist noch genau dieselbe. Drei Viertel sind sechs Achtel.","3/4 = 6/8"],
  [53,"Für jedes ausgewählte Stück zählen jetzt zwei. Deshalb verdoppelt sich der Zähler. Alle vier Stücke wurden geteilt. Auch der Nenner verdoppelt sich."],
  [64,"Das nennt man Erweitern. Multipliziere Zähler und Nenner mit derselben positiven ganzen Zahl. Der Wert des Bruchs bleibt gleich."],
  [73,"Betrachte zwei Nachbarn als eine Portion. Aus sechs kleinen Stücken werden drei Paare. Das ganze Brot besteht aus vier Paaren."],
  [83,"Das ist Kürzen. Teile beide Zahlen durch einen gemeinsamen Teiler, hier die Zwei. Das geht, weil sechs und acht beide gerade sind.","6/8 = 3/4"],
  [93,"Was würde passieren, wenn du beim Erweitern nur den Nenner verdoppelst? Stell dir vor, du nimmst drei der kleinen Stücke."],
  [102,"Drei Achtel füllen nur den halben Rahmen aus. Der einzelne Teil ist nur noch halb so groß wie vorher.","3/8 < 3/4"],
  [111,"Für dieselbe Menge brauchst du doppelt so viele von den halb so großen Stücken. Ein anderer Name für denselben Anteil.","3/4 = 6/8"]
]}],{cover:52});
