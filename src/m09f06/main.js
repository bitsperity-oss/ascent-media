import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number } from "../../shared/math/tasks/answer.js";
import { piTerm } from "../../shared/math/tasks/pi.js";
import { slice } from "../../shared/math/view/sector.js";
import { group,label,line } from "../../shared/math/view/draw.js";
import { notation,frac } from "../../shared/math/view/notation.js";
import { reveal } from "../../shared/math/tasks/reveal.js";

const wide=reveal({paper:"tide",duration:3,alt:"Ein Kreisausschnitt, größer als ein Halbkreis. Sein Bogen misst 5π cm, seine Fläche 10π cm².",
  explain:({done})=>done?"Der Radius misst 4 cm. Der Ausschnitt umfasst fünf Achtel des Kreises.":"Ein Ausschnitt verhält sich wie ein Dreieck: Bogen mal Radius, geteilt durch zwei.",
  paint({ctx,p,m,model}){
    const O=[226,200],r=140,parts=model.done?m.range(.2,2):0;
    slice(ctx,p,O,r,5*Math.PI/4,{ink:p.other,opacity:.25,weight:7});
    for(let i=0;i<8;i++){
      const a=-i*Math.PI/4;
      group(ctx,{opacity:Math.min(1,Math.max(0,parts*8-i))},()=>
        line(ctx,[O,[O[0]+r*Math.cos(a),O[1]+r*Math.sin(a)]],p.ink,2,[6,6]));
    }
    label(ctx,"r",O[0]+76,O[1]+25,{size:30,color:p.ink});
    label(ctx,"Bogen 5π cm",570,96,{size:32,color:p.other});
    label(ctx,"Fläche 10π cm²",570,160,{size:32,color:p.ink});
    if(model.show)notation(ctx,p,model.done?["r","=","4 cm"]:["A","=",frac(["r","·","s"],2)],570,276,{size:42,width:290,ink:p.mark});
  }});
shortTest({decoration:false,lead:"Ein Mittelpunktswinkel von π/3 gehört zu einem Kreis mit Radius 6 cm.",
 steps:[{title:"Zwei Maße eines Sektors",question:"Wie lang ist der äußere Bogen und wie groß die Sektorfläche? Gib auch den Anteil am Kreis an. Verwende exakte Werte mit π oder pi.",
   paper:"clay",alt:"Ein Kreissektor mit dem Winkel π/3 und dem Radius sechs Zentimeter.",
   paint({ctx,p}){
     slice(ctx,p,[230,201],166,Math.PI/3,{start:Math.PI/6,opacity:.31,weight:7});
     notation(ctx,p,frac("π",3),314,201,{size:31});
     label(ctx,"r = 6 cm",563,172,{size:34,color:p.ink});
     label(ctx,"s und A",563,250,{size:33,color:p.mark});
   },
   fields:[number("part","Anteil der Drehung","1/6",{wrong:"Setze den Winkel ins Verhältnis zu 2π."}),
      piTerm("arc","Bogenlänge","2π",{unit:"cm",wrong:"Multipliziere den Radius mit π/3. Die beiden geraden Seiten zählen nicht zum Bogen."}),
      piTerm("area","Flächeninhalt","6π",{unit:"cm²",wrong:"Die ganze Kreisfläche wäre 36π cm². Nimm davon den gesuchten Anteil."})],
   hint:"Welcher Anteil einer vollständigen Umdrehung ist das? Die ganze Drehung misst 2π.",
   solution:"(π/3) : (2π) = 1/6. Ein Sechstel des Umfangs 12π cm ergibt 2π cm. Ein Sechstel der Fläche 36π cm² ergibt 6π cm²."}]},
 {title:"Der Radius fehlt",widget:wide,question:"Ein anderer Sektor hat eine Bogenlänge von 5π cm und eine Fläche von 10π cm². Nutze A = rs/2 und s = rα. Bestimme Radius und Winkel im Bogenmaß. Wie groß ist der Anteil am Vollkreis?",
   fields:[number("radius","Radius",4,{unit:"cm",wrong:"Stelle zuerst A = rs/2 nach r um. Teile die doppelte Fläche durch die Bogenlänge."}),
     piTerm("angle","Winkel im Bogenmaß","5π/4",{unit:"rad",wrong:"Teile s durch r. Der Winkel darf auch größer als π sein."}),
     number("share","Anteil am Kreis","5/8",{wrong:"Vergleiche den Winkel mit 2π oder die Sektorfläche mit der ganzen Kreisfläche."})],
   hint:"r = 2A/s. Dabei kürzt sich π. Für den Winkel α = s/r bleibt das π erhalten.",
   solution:"Der Radius beträgt 2 · 10π/(5π) cm = 4 cm. Das Bogenmaß ist 5π/4, also 5/8 der ganzen Drehung. Gegenprobe mit der Fläche des Kreises ergibt 10π/(16π) = 5/8."});
