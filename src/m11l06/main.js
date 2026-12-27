import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number,term } from "../../shared/math/tasks/answer.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { quadraticStock } from "../../shared/math/models/quadratic-stock.js";
import { stock } from "../../shared/math/models/stock.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { dot,line,label,box } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { pondBench,pierGauge } from "../../shared/math/scenes/pond-bench.js";

const glass=pondBench(),early=quadraticStock([6,4,-1],0,3);
const g=plane([0,9],[0,12],[74,50,612,244]);
function draw(ctx,p,g,end,upto=9){
  chart(ctx,p,g,{dx:1,dy:3,yTitle:"Bestand in l",xTitle:"Zeit in min",size:21});
  parabola(ctx,p,g,early.stock,{right:Math.min(upto,3),ink:p.other});
  if(upto<3)return;
  const join=g.point(3,9);
  if(end){
    const t=Math.min(upto,end),v=9-9*(t-3)/(end-3);
    line(ctx,[join,g.point(t,v)],p.mark,5);
    if(upto>=end){
      line(ctx,[g.point(end,0),g.point(upto,0)],p.other,6);
      dot(ctx,...g.point(end,0),9,p.glow,p.ink,3);
    }
  }
  dot(ctx,...join,7,p.glow,p.ink,2.4);
}
const kind={smooth:"Stetig und differenzierbar",kink:"Stetig mit einem Knick",jump:"Sprung im Bestand"};
const screen=plane([0,9],[0,12],[306,74,398,220]);
function pond(rate){
  const water=stock(9,[[6,-rate]]);
  return ({ctx,p,m,model})=>{
    const t=3+6*m.range(0,5),v=water.at(t-3).value;
    glass(ctx,p,model.open&&!m.reduced?m.t:0);
    pierGauge(ctx,107,v);
    box(ctx,241,16,505,368,"#102d2ff3",22,"#d4ad6f");
    draw(ctx,p,screen,model.open?3+9/rate:null,t);
    dot(ctx,...screen.point(t,v),9,p.mark,p.paper,2.2);
    label(ctx,"t = "+decimal(t,2)+" min",381,347,{color:p.mark,size:24});
  };
}
exercise({decoration:false,
  lead:"Im Modell V(t) = 6 + 4t − t² gilt t ∈ [0, 3] in Minuten, V in Litern. Ab Minute 3 fließen konstant 2 l/min ab, bis das Becken leer ist. Es kommt kein Wasser nach.",
  steps:[
    {tag:"Anschluss",title:"Der letzte Punkt der Parabel",question:"Ein Techniker setzt für die neue Phase 9 − 2t an. Prüfe den Übergang. Wie groß sind Bestand und linksseitige Rate bei Minute 3? Wieso passt sein Ansatz nicht?",
      paper:"tide",alt:"Eine Parabel reicht von Minute null mit sechs Litern bis zur dritten Minute. Die Zeitachse läuft weiter bis neun.",
      paint({ctx,p}){draw(ctx,p,g,null,3);},
      fields:[number("v","V(3)",9,{unit:"l",wrong:"Berechne 6 + 4·3 − 3²."}),
        number("d","Linke Rate", -2,{unit:"l/min",wrong:"Leite die erste Regel nach t ab und werte den Term bei t = 3 aus."}),
        choice("mix","Prüfung",{yes:"Seine Gerade enthält die richtige Rate. Damit passt auch die Höhe.",clock:"Seine Gerade setzt 9 l bei t = 0 an. Bei t = 3 bleiben nur 3 l.",positive:"Seine Rate braucht ein Pluszeichen."},"clock",{wrong:"Setze dieselbe Uhrzeit in die alte und in die vorgeschlagene Regel ein."})],
      hint:"Die zweite Phase beginnt am Punkt (3 | V(3)). Die gesamte Uhr läuft weiter.",
      solution:"Die Parabel endet bei V(3) = 9 mit V′₋(3) = 4 − 6 = −2. Die vorgeschlagene Gerade hätte dort nur 9 − 2·3 = 3 l. Für die verstrichene Zeit seit dem Wechsel brauchen wir t − 3."},
    {tag:"Konstruieren",title:"Die richtige Leerzeit",question:"Gib die Gerade der Entleerung als Term in t an. Wie lange dauert sie? Ziehe ihren Endpunkt auf die passende Uhrzeit. Der Abschnitt danach bleibt bei null.",
      widget:pointer({key:"end",label:"Leerzeit",min:35,max:90,start:60,left:g.x(3.5),right:g.x(9),paper:"meadow",
        describe:n=>"Leer bei "+decimal(n/10)+" min · Dauer "+decimal(n/10-3)+" min",
        alt:"Eine Gerade verbindet den Bestand neun zur Minute drei mit dem verschiebbaren Endpunkt auf der Zeitachse.",
        paint({ctx,p,model}){
          draw(ctx,p,g,model.pos/10);
          const x=g.x(model.pos/10);
          dot(ctx,x,g.y(0),16,null,p.mark,3);
          label(ctx,"t = "+decimal(model.pos/10)+" min",213,359,{size:25,color:p.mark});
        }}),
      validate:v=>v.end===75?null:"Der Zeiger zeigt die Zeit seit Beginn der gesamten Messung. Addiere zur Entleerungsdauer die ersten drei Minuten.",
      fields:[term("part","Term bis zur Leerung","t","9-2(t-3)",{wrong:"Der Term soll bei t = 3 genau 9 ergeben und je Minute um 2 sinken."}),
        number("duration","Dauer der Entleerung",4.5,{unit:"min",wrong:"Wie viele Minuten lang lassen sich aus neun Litern jeweils zwei Liter entnehmen?"})],
      hint:"Teile das Volumen durch die Abflussrate als positiven Betrag. Die Uhr zeigt beim Wechsel bereits drei Minuten.",
      solution:"9 − 2(t − 3) = 15 − 2t. Bis zur Leerung vergehen 9/2 = 4,5 min. Auf der Uhr ist das t = 3 + 4,5 = 7,5 min. Der Term gilt genau auf [3, 7,5]."},
    {tag:"Grenzen",title:"Zwei Nähte im Modell",question:"Nach der Leerung bleibt das Becken leer. Untersuche t = 3 und t = 7,5. Welche einseitigen Raten treffen bei der Leerung aufeinander? Wie viel Wasser bleibt nach neun Minuten?",
      ...sealed({paper:"night",duration:5,paint:pond(2),checkLabel:"Verlauf prüfen",
        alt:"Das Becken hält beim Wechsel neun Liter. Prüfe die beiden Nähte vor dem Ablauf.",
        explain:"Die Parabel geht ohne Knick in die Gerade über. Der Pegel fällt bis Minute 7,5 auf null. Danach verläuft der Graph waagerecht."}),
      fields:[choice("join","Bei Minute 3",kind,"smooth",{wrong:"Beide Regeln haben denselben Wert und dieselbe Steigung."}),
        number("left","Linke Rate bei 7,5",-2,{unit:"l/min",wrong:"Von links gilt noch die Gerade."}),
        number("right","Rechte Rate bei 7,5",0,{unit:"l/min",wrong:"Rechts bleibt der Bestand konstant."}),
        choice("empty","Bei Minute 7,5",kind,"kink",{wrong:"Prüfe erst den gemeinsamen Wert, dann die beiden einseitigen Raten."}),
        number("later","Bestand nach 9 min",0,{unit:"l",wrong:"Die Entleerungsregel endet mit dem letzten Tropfen."})],
      hint:"Für Stetigkeit müssen beide Seiten zum gemeinsamen Wert führen. Für eine Ableitung müssen auch die beiden einseitigen Steigungen übereinstimmen.",
      solution:"Bei 3 passen die Werte 9 und die Steigungen −2 zusammen. Bei 7,5 passen die Werte 0 zusammen, die Steigungen −2 und 0 unterscheiden sich. Hier gibt es keine zweiseitige Ableitung. Bei 9 bleibt der Bestand 0 l. Ein rechnerischer Bestand von −3 l würde die Gerade über ihr Ende hinaus verwenden."},
    {tag:"Übertragen",title:"Eine stärkere Pumpe",question:"Jetzt zieht die Pumpe ab Minute 3 stattdessen 3 l/min ab. Bis Minute 3 gilt derselbe Bestand wie zuvor. Gib den neuen Term bis zur Leerung und die Uhrzeit der Leerung an. Was ändert sich am ersten Übergang?",
      ...sealed({paper:"night",duration:5,paint:pond(3),checkLabel:"Pumpe einschalten",
        alt:"Noch neun Liter im Becken. Die linke Kurve bleibt erhalten.",
        explain:"Die neue Gerade führt von (3 | 9) nach (6 | 0). Schon bei Minute drei ändert sich die Steigung sprunghaft."}),
      fields:[term("f","Neuer Term","t","9-3(t-3)",{wrong:"Behalte den Anfangspunkt (3 | 9) und ändere die Steigung."}),
        number("endT","Leerzeit",6,{unit:"min",wrong:"Zur Dauer 9/3 kommen die ersten drei Minuten hinzu."}),
        choice("change","Bei Minute 3",kind,"kink",{wrong:"Der Wasserstand kann sich beim Umschalten stetig fortsetzen, auch wenn die Pumpe schneller arbeitet."})],
      hint:"Vergleiche bei Minute drei die alte Steigung von links mit der neuen von rechts.",
      solution:"9 − 3(t − 3) = 18 − 3t bis t = 6. An der ersten Naht bleiben beide Werte bei 9 l, aber jetzt treffen −2 und −3 l/min aufeinander. Damit bekommt der stetige Graph dort einen Knick."}
  ],ending:"Ein Anschluss kann den Bestand erhalten und die Rate ändern. Beides lässt sich am selben Zeitpunkt getrennt prüfen."});
