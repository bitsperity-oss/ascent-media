import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,term } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { nursery } from "../../shared/math/material/nursery.js";
import { label,box } from "../../shared/math/view/draw.js";
import { arithmetic } from "../../shared/math/models/progression.js";
const plant=nursery(400);
const seq=arithmetic(2,2);
exercise({decoration:false,lead:"Im zweiten Beet stehen 2, 4 und 6 Pflanzen in den ersten drei Reihen. Die Reihen beginnen bei n = 1. Der Zuwachs bleibt gleich.",
 steps:[{tag:"Zwei Regeln",title:"Plane die vierte Reihe",
  question:"Trage den nächsten Wert ein. Nenne Start und Zuwachs für die rekursive Regel. Gib dann einen Term an, mit dem sich jede Reihe direkt aus ihrer Nummer n berechnen lässt.",
  widget:reveal({paper:"meadow",duration:3.3,alt:"In der ersten Reihe steht ein Paar. In der zweiten sind es zwei Paare, in der dritten drei. Die vierte Reihe ist noch frei.",
    explain:"Jede Reihe n hat n Paare. In der vierten Reihe stehen acht Pflanzen in vier Paaren.",
    paint({ctx,p,m,model}){
      for(let n=1;n<=4;n++){
        const y=55+(n-1)*95;
        label(ctx,"n = "+n,79,y,{color:p.ink,size:28});
        if(n===4&&!model.show){label(ctx,"?",221,y,{color:p.other,size:38});continue;}
        for(let i=0;i<seq.term(n).number()/2;i++){
          const x=221+i*139;
          const a=m.stagger(i,.5,0,.85);
          box(ctx,x-62,y-37,124,74,p.soft,17,a>.7?p.other:null);
          for(const j of [-1,1])plant(ctx,x+j*29,y,n+2*i+j,{size:60,opacity:n===4?a:1});
        }
      }
    }}),
  fields:[number("next","Pflanzen in Reihe 4",8,{wrong:"Vergleiche die Differenzen 4 − 2 und 6 − 4."}),
    number("first","Startwert",2,{prefix:"a₁ =",wrong:"Die erste Reihe hat die Nummer eins. Welcher Wert gehört zu ihr?"}),
    number("jump","Zuwachs je Schritt",2,{prefix:"aₙ₊₁ = aₙ +",wrong:"Ziehe den alten Wert vom neuen ab."}),
    term("rule","Direkte Regel","n","2n",{prefix:"aₙ =",placeholder:"Term mit n",wrong:"Setze zum Prüfen n = 1 und n = 3 ein. Der Term muss 2 und 6 liefern."})],
  hint:"Ein Pflanzenpaar bildet einen Baustein. Wie viele Paare findest du in Reihe n?",
  solution:"Die vierte Reihe braucht 8 Pflanzen. Rekursiv starten wir mit a₁ = 2 und setzen aₙ₊₁ = aₙ + 2. Direkt sind es 2 + 2(n − 1) = 2n. Jede Reihe n besteht aus n Paaren."}],
 ending:"Die drei Zahlen allein lassen viele Fortsetzungen zu. Erst die feste Schrittweite legt fest, was als Nächstes kommt."});
