import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { working } from "../../shared/math/scenes/working.js";
import { forestRoute } from "../../shared/math/scenes/forest-route.js";
import { trip } from "../../shared/math/models/trip.js";
import { Fraction as Q } from "../../shared/math/core/numbers.js";
import { linear } from "../../shared/math/core/motion.js";
import { group,label,line,box,dot } from "../../shared/math/view/draw.js";

const route=forestRoute();
const mila=trip([[50,new Q(6,5)]]),tom=trip([[20,new Q(3,2)],[20,0],[20,new Q(3,2)]]);
const cream="#fff1ce",ink="#0c3535";
function race(both){
  return reveal({duration:7.7,requireAnswer:true,
    alt:"Die Strecke vom Hof zum Steg beträgt 60 Meter. "+(both?"Mila und Tom starten gleichzeitig.":"Mila geht in jeder Sekunde 1,2 Meter."),
    explain:both?"Tom hält nach 30 Metern zwanzig Sekunden an. Mila kommt nach fünfzig Sekunden, Tom nach sechzig Sekunden an.":"Mila erreicht den Steg nach fünfzig Sekunden.",
    paint({ctx,m,model}){
      const seconds=model.show?m.range(.21,6.21,linear)*(both?60:50):0;
      const at=s=>route.x(s)*1.8-61;
      group(ctx,{x:-61,y:-88,sx:1.8},()=>route.background(ctx,60));
      box(ctx,24,243,712,140,ink,13);
      box(ctx,616,125,124,80,ink,11);
      label(ctx,Math.floor(seconds)+" s",678,165,{color:cream,size:35});
      for(const [i,person] of (both?[mila,tom]:[mila]).entries()){
        const {place,state}=person.at(seconds);
        const color=i?"#ffcd70":"#89f5de",x=at(place),y=both?160+45*i:183;
        line(ctx,[[at(0),y],[at(60),y]],"#103328bf",10);
        line(ctx,[[at(0),y],[x,y]],color,6);
        dot(ctx,x,y,21,ink,color,3.8);
        label(ctx,i?"T":"M",x,y,{color,size:28,weight:620});
        const Y=both?282+60*i:312;
        label(ctx,i?"Tom":"Mila",118,Y,{color,size:32});
        const status=state==="arrived"?"am Steg nach "+person.time+" s":state==="resting"?
          "Pause bei 30 m":i?"1,5 m/s":"1,2 m/s";
        label(ctx,status,437,Y,{color:cream,size:33,max:408});
      }
    }});
}
const n=(id,title,answer,unit,wrong)=>number(id,title,String(answer),{unit,wrong});
exercise({decoration:false,steps:[
  {title:"Wie lange braucht Mila?",tag:"Weg",
    question:"Vom Hof bis zum Steg sind es 60 m. Mila geht gleichmäßig 1,2 Meter pro Sekunde, kurz 1,2 m/s. Wie weit ist sie nach 15 Sekunden? Wann erreicht sie den Steg?",
    widget:race(false),fields:[n("way","Weg nach 15 Sekunden",18,"m","In jeder Sekunde kommt Mila 1,2 m weiter. Nimm diese Strecke 15-mal."),
      n("arrive","Zeit für den ganzen Weg",mila.time,"s","Wie oft passen 1,2 m in 60 m? Prüfe deinen Wert durch Multiplikation.")],
    hint:"Weg = Tempo mal Zeit. Wenn du den Weg schon kennst, teile ihn durch das Tempo.",
    solution:"In 15 Sekunden schafft Mila 1,2 · 15 = 18 Meter. Für 60 m braucht sie 60 : 1,2 = 50 Sekunden. Zur Probe ergeben 50 s · 1,2 m/s wieder 60 m."},
  {title:"Schneller und doch später?",tag:"Pause",
    question:"Tom startet gleichzeitig mit Mila und geht mit 1,5 m/s. Auf halber Strecke hält er 20 Sekunden für ein Foto an. Mila braucht 50 Sekunden für den Weg. Wer erreicht zuerst den Steg?",
    widget:race(true),fields:[
      n("walk","Toms reine Gehzeit",tom.moving,"s","Teile die gesamten 60 Meter durch sein Gehtempo. Die Fotozeit kommt später dazu."),
      n("whole","Toms Zeit vom Start bis zum Steg",tom.time,"s","Während der Pause sammelt Tom keine Meter. Die Uhr läuft weiter."),
      choice("first","Zuerst am Ziel",{t:"Tom",m:"Mila",tie:"Beide gleichzeitig"},"m",
        {wrong:"Vergleiche Milas 50 Sekunden mit Toms Zeit einschließlich der Pause."})],
    hint:"Tom braucht für jede Hälfte gleich lange. Die Pause gibt es nur einmal.",
    solution:"Tom geht 60 : 1,5 = 40 Sekunden. Mit dem Foto dauert es 60 Sekunden. Mila kommt 10 Sekunden früher an. Der schnellere Start entscheidet das Rennen nicht."},
  {title:"Welches Tempo für die ganze Reise?",tag:"Mittel",
    question:"Tom brauchte für die 60 m genau 60 s, davon waren 20 s Pause. Wie groß war seine Durchschnittsgeschwindigkeit vom Start bis zur Ankunft? Rechne den Wert auch in Kilometer pro Stunde um.",
    widget:reveal({...working([
      ["60 m : 60 s","mit Pause"],
      ["1 m/s","Durchschnitt"],
      ["3 600 m in 1 h","3 600 s"],
      ["3,6 km/h","1 000 m je km"]
    ],{height:396,alt:"60 Meter verteilt auf die gesamten sechzig Sekunden.",
      explain:"Ein Meter je Sekunde ergibt bei gleichem Tempo in 3 600 Sekunden 3 600 Meter, also 3,6 Kilometer."}),requireAnswer:true}),
    fields:[n("speed","Gesamter Durchschnitt",tom.average,"m/s","Die gesamte Zeit gehört in den Nenner. Zähle die zwanzig Sekunden für das Foto mit."),
      n("hour","In Kilometern pro Stunde",tom.kph,"km/h","Eine Stunde hat 3 600 Sekunden. Rechne die zugehörigen Meter in Kilometer um."),
      choice("why","Woher kommt der Umrechnungsfaktor?",{
        div:"Eine Stunde hat 60 Minuten. Deshalb teile ich nur durch 60.",
        mult:"Ich rechne die Strecke auf 3 600 Sekunden hoch und teile die Meterzahl durch 1 000.",
        times:"Für Kilometer muss ich die Zahl der Meter mit 1 000 multiplizieren."},"mult",
        {wrong:"Zeit und Strecke wechseln beide ihre Einheit. Wie viele Sekunden sind eine Stunde, wie viele Meter ein Kilometer?"})],
    hint:"Bei gleichmäßigem Gehen mit 1 m/s würde man in einer Stunde 3 600 m schaffen. Wie viele Kilometer sind das?",
    solution:"Durchschnitt bedeutet gesamter Weg geteilt durch gesamte Zeit. 60 m : 60 s = 1 m/s. Für km/h multiplizierst du die Maßzahl mit 3 600 : 1 000 = 3,6. Die 1,5 m/s beschreiben nur die Zeit, in der Tom wirklich ging."},
  {title:"Ein längerer Rückweg",tag:"Einheiten",
    question:"Mila nimmt einen Umweg. Für 900 m braucht sie insgesamt 12 Minuten. Wie viele Sekunden und welcher Bruchteil einer Stunde sind das? Berechne die Durchschnittsgeschwindigkeit in beiden Einheiten.",
    widget:reveal({...working([
      ["900 m in 12 min","Rückweg"],
      ["12 min = 720 s = 0,2 h","Zeit"],
      ["900 : 720 = 1,25","m/s"],
      ["0,9 : 0,2 = 4,5","km/h"]
    ],{height:397,alt:"Für 900 Meter werden zwölf Minuten gebraucht.",
      explain:"Zwölf Minuten sind ein Fünftel einer Stunde. Fünf Strecken von 900 Metern ergäben 4,5 Kilometer."}),requireAnswer:true}),
    fields:[n("seconds","Zeit in Sekunden",720,"s","Jede Minute hat 60 Sekunden."),
      n("part","Zeit in Stunden","1/5","h","Teile die 12 Minuten durch 60 Minuten je Stunde."),
      n("metres","Durchschnitt in m/s","1,25","m/s","Teile 900 Meter durch die Anzahl der Sekunden."),
      n("km","Durchschnitt in km/h","4,5","km/h","Teile 0,9 km durch die Zeit in Stunden. Mit dem Faktor 3,6 kannst du nachprüfen.")],
    hint:"Wie oft passen zwölf Minuten in eine Stunde? So oft könntest du bei demselben Durchschnittstempo die Strecke zurücklegen.",
    solution:"12 Minuten entsprechen 720 Sekunden oder 1/5 Stunde. 900 m : 720 s = 1,25 m/s. In der fünffachen Zeit ergäben sich 4 500 m, also 4,5 km. Die Probe 1,25 · 3,6 = 4,5 stimmt."}
],ending:"Drei Fragen gehören zusammen. Wie weit? Wie lange? Wie schnell im Durchschnitt? Lege vor dem Teilen fest, welche Zeitspanne und welche Strecke du meinst."});
