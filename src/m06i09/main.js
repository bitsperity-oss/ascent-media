import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { piTerm } from "../../shared/math/tasks/pi.js";
import { writtenDecimal } from "../../shared/math/tasks/written-decimal.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { gardenPlans } from "../../shared/math/scenes/garden-plans.js";
import { box,line,group,trace } from "../../shared/math/view/draw.js";

const {open,round,bed}=gardenPlans();
const one=bed(6,4),both=bed(5,6,"both");
const border=[[0,0],[3,0],[3,2],[5,2],[5,0],[8,0],[8,5],[0,5],[0,0]];
function gap(g){
  g.beginPath();
  for(const p of border)g.lineTo(...p);
  g.closePath();
}
function niche(walk){
  return reveal({duration:5,
    alt:"Rechteck 8 m breit und 5 m hoch. Oben bleibt in der Mitte eine 2 m tiefe, rechteckige Nische frei. Links und rechts davon liegen je 3 m Beetkante.",
    explain:walk?"Der Rand hat oben zwei Stücke zu 3 m, an der Nische drei Stücke zu 2 m, außen 5 m, 8 m und 5 m. Zusammen 30 m.":
      "Die rechteckige Nische ist 2 m breit und tief. Von 40 m² ziehen wir 4 m² ab.",
    paint({ctx,m,model}){
      const {at,word,note,s}=open(ctx,8,5,gap);
      const t=model.show?m.range(.35,4):0;
      line(ctx,[[3,0],[5,0]].map(at),"#aaf3e4",3,[7,7]);
      if(walk)line(ctx,trace(border.map(at),t),"#ffcb64",7);
      else group(ctx,{opacity:t},()=>box(ctx,...at([3,0]),2*s,2*s,"#ffcf8370"));
      word("3 m",1.5,-.69);word("3 m",6.5,-.69);
      line(ctx,[[2.6,0],[2.6,2]].map(at),"#aaf3e4",4);
      for(const y of [0,2])line(ctx,[[2.43,y],[2.77,y]].map(at),"#aaf3e4",4);
      word("2 m",1.56,1);word(walk||t===1?"2 m":"?",4,1);
      word("5 m",-1.27,2.5);
      word("8 m",4,4.27);
      note(t===1?(walk?"26 m + 2 m + 2 m = 30 m":"40 m² − 4 m² = 36 m²"):
        walk?"Einmal um das ganze Beet":"Nur die Blumen zählen");
    }});
}
const alt="Beet auf einem Raster aus Quadratmetern. Rechteck 6 m mal 4 m. Rechts angesetzt ein Halbkreis mit Durchmesser 4 m.";
exercise({decoration:false,steps:[
  {title:"Platz für die Bank",tag:"Nische",
    question:"Oben bleibt eine rechteckige Nische für eine Bank frei. Sie ragt 2 m tief ins Beet. Wie breit ist die Nische? Wie viele Quadratmeter bleiben für die Blumen?",
    widget:niche(false),fields:[
      number("gap","Breite der Nische",2,{unit:"m",wrong:"Oben müssen die zwei Stücke und die Lücke zusammen so lang sein wie der untere Rand."}),
      number("area","Pflanzfläche",36,{unit:"m²",wrong:v=>v==="40"?"Die Bank braucht ihren eigenen Platz. Welche Fläche fehlt im Rechteck?":"Ziehe die ganze Nische ab. Breite mal Tiefe ergibt ihre Fläche."})],
    hint:"Das vollständige Rechteck hätte 8 m mal 5 m. In die Nische kommen keine Blumen.",
    solution:"Oben fehlen 8 m − 3 m − 3 m = 2 m. Die Nische benötigt 2 m · 2 m = 4 m². Von 40 m² bleiben 36 m² übrig."},
  {title:"Weniger Fläche, mehr Zaun?",tag:"Rand",
    question:"Vor dem Aussparen brauchten wir 26 m Zaun für das Rechteck. Was passiert jetzt? Der Zaun soll der Beetkante überall folgen, auch an der Bank.",
    widget:niche(true),fields:[
      choice("move","Was ändert sich?",{a:"Es fallen 2 m weg.",b:"Die Länge bleibt gleich.",c:"Zwei senkrechte Strecken kommen hinzu."},"c",
        {wrong:"Folge der Kante nach unten, quer und wieder hinauf. Welche Strecke ersetzt das frühere waagerechte Stück?"}),
      number("length","Neue Zaunlänge",30,{unit:"m",wrong:v=>v==="32"?"Der alte Rand lief gerade über die Öffnung. Dieses Stück fällt weg.":"Die Nische ersetzt 2 m Weg durch drei Seiten von je 2 m."})],
    hint:"Ein 2 m langes Stück verschiebt sich nach innen. Hinzu kommen Hinweg und Rückweg an den Seiten der Nische.",
    solution:"Das waagerechte Stück wird durch ein gleich langes ersetzt. Die beiden Tiefen kommen hinzu. 26 m + 2 m + 2 m = 30 m. Trotz weniger Blumenfläche brauchen wir mehr Zaun."},
  {title:"Eine Rundung im Raster",tag:"Schätzen",
    question:"Ein neues Beet besteht aus einem Rechteck und einem Halbkreis. Jedes Kästchen steht für 1 m². Zähle erst nur die ganz bedeckten Kästchen, dann alle mit einem Stück Beet darin. Beziehe das Rechteck mit ein.",
    widget:reveal(round(one,"grid",alt,"24 Kästchen im Rechteck. Rechts zwei volle markierte Kästchen und sechs weitere mit einem Teil der Rundung.",{
      start:"1 Kästchen entspricht 1 m²",finish:"26 ganze und 6 angeschnittene Kästchen"})),
    fields:[number("min","Ganz bedeckt",one.min,{wrong:"Im Rechteck liegen 24 volle Kästchen. In der Rundung müssen für ein volles Kästchen alle vier Ecken im Beet liegen."}),
      number("max","Ganz oder teilweise bedeckt",one.max,{wrong:"Auch ein kleines Stück zählt beim zweiten Mal als ein ganzes Kästchen."})],
    hint:"Prüfe in der Rundung jede der vier Reihen für sich. In welchen Reihen findest du ein ganzes Kästchen?",
    solution:"24 volle Kästchen im Rechteck und zwei weitere rechts ergeben 26. Dazu kommen sechs angeschnittene. Die wirkliche Fläche ist also größer als 26 m² und kleiner als 32 m²."},
  {title:"Die Probe mit π",tag:"Fläche",
    question:"Berechne die Fläche desselben Beets genau. Schreibe π oder pi und nutze zum Runden die π-Taste oder 3,14159. Gib danach die Fläche auf zwei Nachkommastellen an.",
    widget:reveal(round(one,"area",alt.replace(" auf einem Raster aus Quadratmetern",""),"Ein halber Kreis von 2 m Radius kommt zu 24 m². Er bedeckt 2π Quadratmeter.",{
      start:"Rechteck und halber Kreis",finish:"26 m² < 24 m² + 2π m² < 32 m²"})),
    fields:[piTerm("exact","Genau mit π","24+2π",{unit:"m²",wrong:"Zum Rechteck kommt die halbe Kreisfläche. Quadriere den Radius, bevor du mit π multiplizierst und halbierst."}),
      writtenDecimal("area","Gerundet","30,28",{places:2,unit:"m²",wrong:"Liegt dein Wert zwischen 26 und 32? Runde erst die Summe auf Hundertstel."})],
    hint:"Der Durchmesser ist 4 m. Wie groß ist der Radius? Wie viel von einem ganzen Kreis kommt dazu?",
    solution:"Der Radius beträgt 2 m. Zum Rechteck mit 24 m² kommt die Hälfte von 4π m². Das macht 24 m² + 2π m², also rund 30,28 m². Der Wert passt zu den Kästchen."},
  {title:"Ein Zentimeter Unterschied",tag:"Runden",
    question:"Links und rechts am Rechteck sitzt jetzt je ein Halbkreis. Die geraden Abschnitte messen jeweils 5 m, der Durchmesser beträgt 6 m. Wie lang ist der gesamte Außenrand? Nutze π oder 3,14159 und runde einmal auf Zentimeter.",
    widget:reveal(round(both,"walk","Zwei gerade Ränder von je 5 m. Links und rechts je ein Halbkreis mit Durchmesser 6 m. Die Durchmesser sind gestrichelt.",
      "Die Spur folgt beiden geraden Seiten und beiden Halbkreisbögen. Kein Durchmesser liegt am Außenrand.",{
        start:"Welche Linien erreicht der Zaun?",finish:"10 m + 6π m ≈ 28,85 m"})),
    fields:[number("straight","Gerade Zaunstücke zusammen",both.straight,{unit:"m",wrong:"Die gestrichelten Durchmesser liegen mitten im Beet. Dort brauchst du keinen Zaun."}),
      writtenDecimal("all","Ganzer Rand in Metern","28,85",{places:2,unit:"m",wrong:v=>Number(v.replace(",","."))===28.84?
        "Zwei gerundete Bögen von je 9,42 m verlieren zusammen fast einen Zentimeter. Nimm die ungerundete Summe oder mehr Stellen für π.":"Zwei Halbkreisbögen bilden einen Kreis. Addiere dessen Umfang zu den beiden geraden Seiten."})],
    hint:"Fasse erst die beiden Bögen zu einer Kreislinie zusammen. Der Umfang dieses Kreises beträgt 6π m.",
    solution:"Oben und unten zusammen sind es 10 m. Dazu kommen 6π m, also zusammen etwa 28,84956 m. Gerundet sind das 28,85 m. Wer beide Bögen einzeln auf 9,42 m rundet, erhält nur 28,84 m."}
],ending:"Fahre für den Umfang außen herum. Lege für die Fläche innen aus. Dasselbe Bild kann Messlinien zeigen, die zu keinem Zentimeter Zaun gehören."});
