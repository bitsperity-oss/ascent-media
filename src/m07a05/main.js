import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { primeProduct } from "../../shared/math/tasks/natural.js";
import { factors } from "../../shared/math/models/groups.js";
import { label,line,box,group,dot } from "../../shared/math/view/draw.js";
import { tree } from "../../shared/math/view/tree.js";
import { reveal } from "../../shared/math/tasks/reveal.js";

function pairs({ctx,p,m,model}){
  for(const [j,n] of [12,20].entries()){
    const x=202+j*356;
    const N=(value,u,v,at,parent)=>({text:value,x:x+u,y:v,at,parent,leaf:false});
    const end=model.done;
    tree(ctx,p,m,[N(n,0,66,-2),N(2,-74,178,-2,0),N(n/2,80,178,-2,0),
      N(end?2:"?",21,310,-1,2),N(end?n/4:"?",128,310,-1,2)],{size:35,radius:36});
  }
  line(ctx,[[380,40],[380,360]],p.grid,2);
}
function ledger(mode){
  return reveal({paper:mode==="min"?"linen":"night",
    alt:"12 besteht aus 2, 2 und 3. Die 20 besteht aus 2, 2 und 5.",
    explain:mode==="min"?"Die beiden Zweien sind in beiden Zeilen vertreten. Drei und fünf kommen jeweils nur in einer Zeile vor.":
      "Zwei Zweien, eine Drei und eine Fünf genügen. Beide Zahlen teilen dieses Produkt ohne Rest.",
    paint({ctx,p,m,model}){
      const rows=[12,20];
      const slots=[2,2,3,5],x=i=>240+124*i;
      for(const [j,n] of rows.entries()){
        const parts=factors(n),y=81+j*108;
        label(ctx,n+" =",105,y,{face:"Fraunces",size:43,color:p.ink});
        for(const [i,d] of slots.entries()){
          const yes=parts.includes(d);
          if(yes) parts.splice(parts.indexOf(d),1);
          if(yes) {
            dot(ctx,x(i),y,39,p.soft,p.ink);
            label(ctx,d,x(i),y,{face:"Fraunces",size:40,color:p.ink});
          }else line(ctx,[[x(i)-16,y],[x(i)+16,y]],p.grid,4);
        }
      }
      line(ctx,[[44,260],[706,260]],p.grid,3);
      if(!model.show) {
        label(ctx,mode==="min"?"Was steckt in beiden?":"Was muss alles hinein?",380,326,{face:"Fraunces",size:33,color:p.ink});
        return;
      }
      label(ctx,mode==="min"?"ggT":"kgV",102,324,{color:p.mark,size:34});
      slots.forEach((v,i)=>{
        if(mode==="min"&&i>1)return;
        group(ctx,{opacity:m.stagger(i,.41,.25,.5)},()=>{
          box(ctx,x(i)-46,32,92,205,null,24,p.mark);
          label(ctx,v,x(i),324,{face:"Fraunces",size:43,color:p.mark});
        });
      });
    }});
}
exercise({lead:"Schreibe die Rechnungen ins Heft. Prüfe jede Frage einzeln.",decoration:false,
  steps:[{tag:"Zerlegen",title:"Nur Primzahlen",question:"Gib 12 und 20 als Produkte aus Primzahlen ein. Du kannst einen Malpunkt, * oder eine Potenz wie 3^2 schreiben.",
    paint:pairs,paper:"meadow",alt:"Zwei Bäume beginnen mit 12 = 2 · 6 und 20 = 2 · 10. Die nächsten Faktoren fehlen.",
    fields:[primeProduct("twelve","12 als Primzahlprodukt",12),primeProduct("twenty","20 als Primzahlprodukt",20)],
    hint:"Zerlege die 6 und die 10 noch einmal in jeweils zwei Faktoren größer als eins.",
    solution:"12 = 2² · 3 und 20 = 2² · 5. Die beiden Zweien brauchst du in beiden Zerlegungen."},
    {tag:"Teilen",title:"Gleich große Portionen",question:"12 und 20 Kerne sollen getrennt, aber in gleich große Portionen ohne Rest aufgeteilt werden. Wie viele Kerne passen höchstens in eine Portion?",
      widget:ledger("min"),fields:[
        number("d","Größter gemeinsamer Teiler",4,{wrong:"Eine Portion muss in beide Vorräte passen. Welcher Primfaktor ist auf beiden Seiten zweimal da?"}),
        choice("limit","Welcher Exponent ist für jede Primzahl richtig?",{high:"Der höhere, damit möglichst viel hineinpasst.",low:"Der niedrigere, denn beide Zahlen müssen die Faktoren hergeben."},"low",{wrong:"In der 20 kommt die 3 keinmal vor. Kann eine gemeinsame Portion dann den Faktor 3 enthalten?"})],
      hint:"Die Primzahl 3 hat in der 12 den Exponenten 1 und in der 20 den Exponenten 0. Berücksichtige auch solche Nullen.",
      solution:"Die kleineren Exponenten für 2, 3 und 5 sind 2, 0 und 0. Also ggT = 2² = 4. Das ergibt drei Portionen aus der 12 und fünf aus der 20."},
    {tag:"Treffen",title:"Ein gemeinsamer Schlag",question:"Ein Rad schlägt alle 12 Sekunden an, das andere alle 20. Beide starten bei null. Wann schlagen sie erstmals wieder gleichzeitig an?",
      widget:ledger("max"),fields:[
        number("v","Erste gemeinsame Zeit nach dem Start",60,{unit:"s",wrong:s=>s==="240"?"12 · 20 ist gemeinsam. Die beiden Zweien sind darin jedoch doppelt berücksichtigt.":"Die Zeit muss durch 12 und durch 20 teilbar sein. Probiere 20, 40, 60 und so weiter."}),
        choice("reason","Welche Regel erklärt die kleinste Zeit?",{sum:"Alle Exponenten werden addiert.",max:"Jeweils der größere Exponent genügt, damit beide Zahlen das Ergebnis teilen.",min:"Nur gemeinsame Faktoren zählen."},"max",{wrong:"Die 3 und die 5 müssen beide vorkommen. Braucht man vier Zweien oder reichen zwei?"})],
      hint:"Das gesuchte positive Vielfache muss 2² · 3 und 2² · 5 enthalten. Verwende gemeinsame Faktoren nur so oft wie nötig.",
      solution:"2² · 3 · 5 = 60. Das kleinste gemeinsame Vielfache, kurz kgV, enthält die größeren Exponenten 2, 1 und 1. 60 ÷ 12 = 5 und 60 ÷ 20 = 3."}],
  ending:"Das kgV ist ein gemeinsames Ziel, der ggT eine gemeinsame Maßeinheit."});
