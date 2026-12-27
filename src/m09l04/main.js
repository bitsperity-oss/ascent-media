import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { basin } from "../../shared/math/models/basin.js";
import { sectionView,elevation,disc } from "../../shared/math/view/basin.js";
import { group,label,line,box,dot } from "../../shared/math/view/draw.js";
import { notation,frac } from "../../shared/math/view/notation.js";

const cup=basin("cone",6,12),v=elevation(cup);
function meter(ctx,p,text,y){
  box(ctx,440,y-60,242,120,"#775031",18);
  box(ctx,445,y-55,232,110,"#e1ac68",14);
  box(ctx,468,y-47,186,94,"#20392f",12);
  for(const x of [457,666]){
    dot(ctx,x,y,6,"#9f7640","#775031");
    line(ctx,[[x-3,y-3],[x+3,y+3]],"#513b22",2);
  }
  notation(ctx,p,text,561,y,{size:41,width:161,height:85,ink:"#fff09f"});
}
exercise({decoration:false,lead:"Ein Sensor an einer geraden Kegelschale mit der Spitze nach unten misst entweder den Radius der Wasserscheibe, ihre Fläche oder den Inhalt. Er zeigt den Anteil am jeweiligen Wert der vollen Schale.",
 steps:[{tag:"Diagnose",title:"Das Schild ist abgefallen",question:"Das Wasser reicht genau bis zur halben Höhe. Der Sensor zeigt 1/4 an. Welche der drei Größen kann er messen? Begründe, indem du alle drei Anteile einträgst.",
   widget:reveal({paper:"linen",duration:5.8,alt:"Der Wasserspiegel liegt in der Mitte zwischen Spitze und Rand. Auf der Anzeige steht ein Viertel.",
     explain:"Die halbe Höhe halbiert den Radius. Die Fläche schrumpft auf ein Viertel und der Inhalt auf ein Achtel.",
     paint({ctx,p,m,model}){
       const s=sectionView(ctx,p,v,.5,{labels:1,ratio:m.range(0,1.3)});
       meter(ctx,p,frac(1,4),89);
       group(ctx,{opacity:1-m.range(0,1)},()=>{
         line(ctx,[s.right,[383,s.Y],[425,89],[440,89]],p.ink,2.4,[6,5]);
         label(ctx,"Was misst das Gerät?",559,280,{size:29,color:p.ink,face:"Fraunces"});
       });
       for(const [j,text] of ["Radius     1/2","Fläche     1/4","Inhalt     1/8"].entries()){
         group(ctx,{opacity:model.show?m.stagger(j,1.45,1,.97):0},()=>{
           const y=202+j*72,ink=j===1?p.mark:p.ink;
           if(j===0)line(ctx,[[409,y],[466,y]],p.other,4);
           else if(j===1)disc(ctx,p,438,y,28,{ink});
           else group(ctx,{x:438,y:y+27,sx:.18},()=>{
             sectionView(ctx,p,elevation(cup,{x:0,y:0,height:300}),1);
           });
           label(ctx,text,592,y,{color:ink,size:30});
         });
       }
     }}),
   fields:[choice("sensor","Messgröße",{v:"Inhalt",a:"Fläche des waagerechten Querschnitts",r:"Radius"},"a",{wrong:"Ähnliche Dreiecke geben den Radius. Für welche Größe wird der Radius quadriert, ohne ihn noch mit der Höhe zu multiplizieren?"}),
     number("r","Radiusanteil","1/2",{wrong:"Der Radius wächst im selben Verhältnis wie die Höhe."}),
     number("a","Flächenanteil","1/4",{wrong:"Quadriere den Radiusanteil."}),
     number("v","Volumenanteil","1/8",{wrong:"Der Flächenanteil wird im Volumenverhältnis noch mit dem Höhenanteil multipliziert."})],
   hint:"Der Sensor vergleicht immer mit derselben Größe am Rand. Prüfe 1/2, (1/2)² und (1/2)³.",
   solution:"Der Radiusanteil ist 1/2, der Flächenanteil ist (1/2)² = 1/4 und der Inhaltsanteil ist (1/2)³ = 1/8. Nur die Fläche passt zur Anzeige."},
  {tag:"Kontrollmessung",title:"Reicht die volle Schale?",question:"Ein zweiter unbekannter Sensor derselben Bauart zeigt bei voller Schale 1. Welcher Versuch unterscheidet die drei möglichen Messgrößen? Sage die Anzeige eines Flächensensors bei drei Vierteln Höhe voraus.",
   alt:"Eine volle Schale mit dem Anzeigewert eins.",paper:"meadow",
   paint({ctx,p,model}){
     sectionView(ctx,p,v,model.done?.75:1,{ratio:1,labels:1});
     meter(ctx,p,model.done?frac(9,16):1,165);
     label(ctx,model.done?"¾ der Höhe":"volle Höhe",561,278,{color:p.ink,size:31});
   },
   fields:[choice("test","Versuch",{full:"Erneut bis zum Rand füllen. Nur der Radius erreicht 1.",empty:"Ganz leeren. Nur der Inhalt wird null.",between:"Eine Höhe echt zwischen Spitze und Rand einstellen. Dann sind die drei Anteile verschieden."},"between",{wrong:"An der Spitze sind alle drei Anteile null, am Rand sind alle drei eins."}),
     number("reading","Anzeige bei 3/4 Höhe für die Fläche","9/16",{wrong:"Quadriere 3 und 4 getrennt. Der Höhenanteil selbst ist der Radiusanteil."})],
   hint:"Setze nacheinander 0, 1 und 3/4 in x, x² und x³ ein.",
   solution:"Am Rand zeigen alle drei Sensoren 1. Für 0 < x < 1 wird das Ergebnis bei jeder Multiplikation mit x kleiner. Daher unterscheidet jeder Zwischenstand die drei idealen Anzeigen. Bei x = 3/4 zeigt die Fläche 9/16, der Radius 3/4 und der Inhalt 27/64."}]});
