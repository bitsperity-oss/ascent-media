import {page,lead,fig,aside,question,lines,answer,table} from "./layout.js";
import {clay,glow,group,ink,leaf,mark,many,mist,path,rect,seg,svg} from "./art.js";

export const lights=["Boot","Ufer","Schilf","Mond","Stein"];
export function faces(k){
  const value=2**k;
  return Array.from({length:31},(_,i)=>i+1).filter(n=>Math.floor(n/value)%2===1);
}
function lamp(on){
  return path("M-2 -5V-6Q0 -10 2 -6V-5M-4 -5H4M-4 5H4",ink,.5)+
    path("M-3.5 -4Q-6 0 -3.5 4H3.5Q6 0 3.5 -4Z",leaf,.45,on?glow:"none")+
    (on?path("M0 2.6Q-3 2 0 -2.6Q3 2 0 2.6",clay,.38,clay):"");
}
export function glowCards(){
  const titles=[...lights,"Meine Karte"];
  const list=titles.map((word,i)=>word+(i<5?" mit "+faces(i).join(", "):" ohne Zahlen")).join(". ");
  const card=i=>{
    const numbers=i<5?faces(i):[];
    return rect(0,0,81,58,leaf,.35,"none",1.3)+
      group(10,9,lamp(i<5),"scale(.79)")+
      mark(20,10.5,titles[i],clay,5.2,"start")+seg(6,15,75,15,mist,.3)+
      many(16,j=>{
        const u=14+j%4*17.6,v=24+9.5*Math.floor(j/4);
        return i<5?mark(u,v,numbers[j],ink,5.5):seg(u-4.5,v,u+4.5,v,mist,.28);
      });
  };
  return svg(172,182,list,many(6,i=>group(2+87*(i%2),1+61*Math.floor(i/2),card(i))));
}
function rope(n=0){
  return svg(172,34,"Von links nach rechts fünf Laternen mit den Werten 16, 8, 4, 2 und 1. "+
    (n?"Die Laternen mit den Werten 8, 4 und 1 leuchten.":"Zeichne die Flammen ein."),
    seg(3,3,169,3,leaf,.4)+many(5,j=>{
      const k=4-j,x=20+33*j;
      const on=faces(k).includes(n);
      return seg(x,3,x,7,ink,.38)+group(x,14,lamp(on),"scale(1.21)")+
        mark(x,26,2**k,ink,4.6)+mark(x,32,lights[k],leaf,3.8);
    }));
}
export const lanterns={
  works:["m06a16"],label:"Fünf Laternenkarten",edition:"Laternen",
  first:page("lichter","6A16 · Ein Rätsel zu zweit","Ich kenne deine Zahl",
    lead("Denk dir eine ganze Zahl von 0 bis 31. Verrate mir nur, auf welchen der fünf Karten sie steht.")+
    question(1,"Trennt die Karten vom zweiten Blatt. Eine Person erhält alle Karten mit der gewählten Zahl. Wie findet sie die Zahl heraus?",lines(1))+
    table("Notiert zuerst die Karten und euren Tipp. Dann die gewählte Zahl aufdecken.",["Runde","Karten","Tipp","Gewählt"],[["1","","",""],["2","","",""],["3","","",""]],true)+
    question(2,"Betrachte die kleinste Zahl jeder Karte. Welche Karten bekommst du bei 13? Zeichne die Flammen ein. Prüfe den Trick mit 0 und 31.")+
    fig(rope())+
    question(3,"Die Karte Mond ist verloren. Du bekommst nur Boot und Schilf. Finde zwei Zahlen, die infrage kommen. Kann es noch eine dritte geben?",lines(2))+
    question(4,"Vergleiche die 8 allein mit 4, 2 und 1 zusammen. Können zwei verschiedene Muster dieselbe Zahl ergeben?",lines(2))),
  second:page("lichtkarten","6A16 · Karten zum Trennen","Die Laternen am See",
    lead("Für eine eigene Runde mit Zahlen von 0 bis 15 braucht ihr nur die ersten vier Karten.")+
    question(1,"Die leere Karte ist eine Reserve. Dreht die Karte Mond um. Baut sie neu, ohne nachzusehen. Wie hilft euch die Reihenfolge der Zahlen?")+
    fig(glowCards())),
  title:"Warum der Trick immer klappt",
  key:lead("Zuerst eine Probe ganz ohne Hinweis. Dann die kleinsten Zahlen umkreisen lassen und die Karten vom größten bis zum kleinsten Wert auslegen.")+
    answer(1,"Die kleinste Zahl einer Karte ist der Wert ihrer Laterne. Eine Zahl steht auf genau den Karten, deren Laternen für sie leuchten. Addiert die kleinsten Zahlen aller erhaltenen Karten.","Zahl erraten")+
    fig(rope(13))+
    answer(2,"Bei 13 leuchten Mond, Schilf und Boot. 8 + 4 + 1 = 13. Für die Null bleiben alle Laternen aus. Für 31 braucht man alle fünf, denn 16 + 8 + 4 + 2 + 1 = 31.")+
    answer(3,"Boot und Schilf ergeben 1 + 4 = 5. Mond könnte zusätzlich leuchten. Dann hätte man 13 gewählt. Alle übrigen Laternen sind bekannt. Es gibt genau zwei Möglichkeiten.")+
    answer(4,"Bei der größten unterschiedlichen Stelle hat eines der Muster einen Vorsprung. Beispiel 8. Alle kleineren Laternen zusammen liefern nur 4 + 2 + 1 = 7. Sie können das nicht ausgleichen. Ebenso bei 16 und 15, bei 4 und 3, bei 2 und 1 und bei 1 und 0.")+
    answer(1,"Die Acht ist bei 8 bis 15 eingeschaltet. Mit der Sechzehn dazu leuchtet sie wieder bei 24 bis 31. Die Ersatzkarte muss genau diese beiden Achtergruppen tragen.","Reservekarte")+
    aside("Sind alle Zahlen erreichbar?","Mit der Einerlaterne bekommt man 0 und 1. Die Zweierlaterne liefert zu diesen Möglichkeiten noch 2 und 3. Die Vier ergänzt alle Werte von 4 bis 7. Bei jeder weiteren Laterne verdoppelt sich die Zahl der Möglichkeiten.")
};
