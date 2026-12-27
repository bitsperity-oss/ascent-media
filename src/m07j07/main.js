import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,multi,writing } from "../../shared/math/tasks/answer.js";
import { landscape } from "../../shared/math/material/valley.js";
import { catcher } from "../../shared/math/material/rain.js";
import { label,box,line,group,polygon } from "../../shared/math/view/draw.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { random } from "../../shared/math/core/numbers.js";
import { table } from "../../shared/math/view/table.js";

const sky=landscape();
function shelter({ctx,p,m}){
  sky(ctx,760,400,"lake",85);
  box(ctx,0,290,760,110,"#385643");
  box(ctx,37,93,26,217,"#754324",3);
  box(ctx,342,93,26,217,"#754324",3);
  line(ctx,[[49,174],[135,106],[269,106],[354,174]],"#663f28",14);
  polygon(ctx,[[5,108],[198,43],[400,108]],"#71442e");
  line(ctx,[[4,107],[198,40],[400,107]],"#ad5931",17);
  line(ctx,[[13,113],[394,113]],"#e5b472",4);
  catcher(ctx,204,238,0);
  const a=m.range(.1,2.4);
  const rng=random(129);
  group(ctx,{opacity:a},()=>{
    for(let i=0;i<101;i++){
      const x=rng()*760,y=(rng()*310+290*m.t)%310;
      if(x<410&&y>20+Math.abs(x-200)*.33)continue;
      line(ctx,[[x,y],[x,y+15]],"#efffffde",1.9);
    }
    catcher(ctx,573,238,35*a);
  });
  box(ctx,64,331,280,52,p.paper,21);
  label(ctx,"14 Tage · je 0 mm",204,357,{size:27,color:p.ink});
  group(ctx,{opacity:a},()=>{
    box(ctx,424,331,299,52,p.paper,21);
    label(ctx,"mögliches Beispiel",574,357,{color:p.mark,size:26});
  });
}
exercise({decoration:false,lead:"„Vierzehn trockene Tage im ganzen Dorf“, meldet das Gemeindeblatt. Seine Quelle ist eine einzige Schale unter dem Vordach.",
 steps:[{tag:"Behauptung",title:"Wozu reichen die Daten?",widget:reveal({paint:shelter,paper:"linen",
   alt:"Ein einzelnes Messglas unter einem breiten Vordach zeigte an 14 Tagen jeweils 0 mm.",
   explain:"Ein möglicher Gegenfall. Im Freien regnet es, der geschützte Messort bleibt trocken."}),
   question:"Das Gerät funktionierte. Wir kennen keine weiteren Messungen. Welche Aussage kannst du allein aus dem Protokoll begründen?",
   fields:[choice("claim","Das Protokoll trägt diese Aussage",{
     no:"An keinem der vierzehn Tage regnete es irgendwo im Dorf.",
     all:"Das Vordach schützt jeden Platz auf dem ganzen Hof.",
     local:"Im Messgefäß an diesem geschützten Ort wurde in jedem der vierzehn Zeitfenster 0 mm gemessen."},"local",
    {wrong:"Das Dach schirmt die Schale ab. Könnte draußen etwas anderes passiert sein?"})],
   hint:"Welches Gefäß wurde tatsächlich abgelesen? Denke an die Buche.",
   solution:"Belegt ist nur der Messwert an der Schale. Das Vordach kann selbst bei Regen Tropfen abfangen. Vierzehn Wiederholungen am selben Ort beheben die einseitige Auswahl nicht."},
  {tag:"Gegenprobe",title:"Untersuche den Einfluss des Dachs",paint:({ctx,p})=>{
     label(ctx,"Nächste Messreihe",380,48,{color:p.ink,face:"Fraunces",size:35});
     table(ctx,p,[["Tag",1,2,3,"…",14],["Vordach",null,null,null,"…",null],["Freiland",null,null,null,"…",null]],{y:94,h:74,size:30});
     label(ctx,"jeweils in mm",380,357,{color:p.mark,size:26});
   },paper:"tide",alt:"Leeres Protokoll für vierzehn Tagespaare unter dem Dach und im Freien.",
   question:"Für die vergangenen Tage fehlt die Vergleichsmessung. Plane für die nächsten 14 Tage einen Vergleich am selben Hof. Wähle alle sinnvollen Maßnahmen.",
   fields:[multi("plan","So mache ich die Werte vergleichbar",{
    same:"Gleichartige Gefäße, gleiche Öffnung und gleiche Höhe über dem Boden.",
    follow:"Erst unter dem Dach, danach zwei Wochen lang im Freien messen.",
    parallel:"Zeitgleich unter dem Dach und im nahen Freiland, außerhalb der Tropfkante, messen.",
    missing:"Bei einer fehlenden Ablesung vorsichtshalber 0 mm eintragen.",
    log:"Gleiche Ablesezeiten, Tageswerte in mm, Ausfälle und Standorte dokumentieren."},["same","parallel","log"],
     {wrong:"Halte Gefäße und Zeiten gleich. Kann ein ausgefallener Messwert sicher als trocken gelten?"})],
   solution:"Vergleiche gleichartige Gefäße zur gleichen Zeit, außerhalb der Tropfkante unter dem Vordach und auf freier Fläche. Notiere je Tagespaar Standorte und Höhen in mm, markiere Ausfälle. Das beantwortet eine neue Frage für den neuen Zeitraum."},
  {tag:"Eigenes Urteil",title:"Wofür lohnt sich die Schale unter dem Dach?",question:"Formuliere eine Frage, bei der der geschützte Ort genau richtig ist. Begründe die Wahl und nenne eine Grenze deines Versuchs.",
   fields:[writing("use","Meine Frage, mein Grund und eine Grenze")],
   hint:"Überlege, was direkt unter dem Vordach trocken bleiben soll.",
   solution:"Bleibt eine Kiste mit Büchern genau an dieser Stelle auch bei Regen trocken? Die Schale prüft, ob Wasser dort ankommt. Erst gleichzeitige Regenwerte im Freien zeigen, ob das Dach bei Regen geprüft wurde. Die Messung gilt zunächst nur für diese Position und diese Tage.",
   criteria:["Meine Frage bezieht sich ausdrücklich auf den geschützten Ort.","Ich erkläre, was die Schale dort messen kann.","Ich grenze die Aussage räumlich oder zeitlich ein und benenne eine fehlende Information."]}]});
