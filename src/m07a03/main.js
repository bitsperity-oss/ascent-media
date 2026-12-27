import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { paving } from "../../shared/math/view/tiling.js";
import { divisor } from "../../shared/math/models/groups.js";
import { box,line,label,group } from "../../shared/math/view/draw.js";

const target=divisor(30,18);
const field=pointer({key:"side",label:"Kantenlänge",min:1,max:18,start:7,paper:"meadow",pick:false,
  describe:n=>"Kante "+n+" · Rest in der Länge "+(30%n)+" · Rest in der Breite "+(18%n),
  alt:"Ein Hof von 30 mal 18 Längeneinheiten wird von links oben beginnend mit quadratischen Platten gefüllt.",
  paint({ctx,p,model}){
    const side=model.pos;
    const {nx,ny}=paving(ctx,p,{cols:30,rows:18,side,x:84,y:55,unit:16});
    box(ctx,607,103,112,112,"#df955c",7,"#824529");
    label(ctx,side,663,157,{color:"#412513",size:49,face:"Fraunces"});
    label(ctx,"Kante",663,252,{color:p.ink,size:28});
    if(model.done) label(ctx,nx+" · "+ny+" = "+nx*ny,324,374,{color:p.mark,size:32});
  }});

const trace=reveal({paper:"linen",alt:"Zwei Streifen sind 30 und 18 Einheiten lang.",
  explain:"Über 18 hinaus bleiben 12. Legst du diese 12 auf die 18, bleiben 6. Jede passende Plattenkante muss auch jeden Rest teilen.",
  paint({ctx,p,m,model}){
    for(const [j,n] of [30,18,12,6].entries()){
      const y=43+j*87, u=j<2?1:m.range((j-2)*1.1,(j-2)*1.1+.8);
      group(ctx,{opacity:u},()=>{
        box(ctx,70,y,n*20,48,j%2?p.soft:p.glow,5,p.ink);
        label(ctx,n,70+10*n,y+24,{size:31,color:p.ink});
        if(j>=2)label(ctx,j===2?"30 − 18":"18 − 12",n*20+174,y+24,{size:31,color:p.mark});
      });
    }
    if(!model.show) return;
    for(const [j,n] of [18,12].entries()){
      group(ctx,{opacity:m.stagger(j,1,0,.4)},()=>{
        line(ctx,[[70+n*20,34+j*87],[70+n*20,177+j*87]],p.mark,3,[4,6]);
        if(j===0)label(ctx,"12",554,131,{color:p.mark,size:31});
      });
    }
  }});
exercise({lead:"Quadrate liegen Kante an Kante. Nichts überlappt, keine Platte wird geschnitten.",decoration:false,
  steps:[{title:"Welche Größe passt?",tag:"Pflastern",question:"Ein Hof ist 30 Einheiten lang und 18 breit. Stelle die größte passende ganze Kantenlänge ein. Wie viele Platten brauchst du?",
    widget:field,validate:({side=7})=>{
      if(30%side||18%side)return "Es bleibt ein Rand. Die Kante muss sowohl 30 als auch 18 ohne Rest teilen.";
      if(side<target)return "Kein Rest, das passt. Findest du noch größere Platten, etwa indem du mehrere zu einem Quadrat zusammenfasst?";
    },
    fields:[number("count","Anzahl der Platten",15,{wrong:"Zähle die Plätze je Reihe und multipliziere mit der Zahl der Reihen. Länge und Stückzahl sind verschiedene Größen."})],
    hint:"Versuche ganze Kantenlängen von 1 bis 18. Suche die größte Länge, bei der beide Reste null sind.",
    solution:"Die Kante 6 passt fünfmal in 30 und dreimal in 18. Also 5 · 3 = 15 Platten. Zur Flächenprobe ergibt 15 · 6² genau 540, wie 30 · 18."},
    {title:"Warum geht es nicht größer?",tag:"Obergrenze",question:"Eine gemeinsame Kantenlänge teilt beide Streifen. Ziehe zuerst den kürzeren vom längeren ab. Ziehe den Rest danach vom kürzeren ab.",
     widget:trace,fields:[number("a","Erster Rest",12,{wrong:"Der erste Abstand liegt zwischen 18 und 30."}),
       number("b","Zweiter Rest",6,{wrong:"Lege den ersten Rest an den Anfang der 18."}),
       choice("why","Was begrenzt die Plattengröße?",{even:"Beide Seiten sind gerade Zahlen.",cut:"Auch die Differenzen müssen aus ganzen Plattenkanten bestehen.",area:"Eine Platte muss kleiner als der Hof sein."},"cut",{wrong:"Nimm gleich viele ganze Kanten von beiden Streifen weg. Was bleibt übrig?"})],
     hint:"Auch 30 − 18 und 18 − (30 − 18) setzen sich aus vollen Kanten zusammen.",
     solution:"30 − 18 = 12 und 18 − 12 = 6. Jede gemeinsame Kante teilt also die 6. Sie kann höchstens 6 lang sein. Die Konstruktion zeigt, dass diese Grenze erreichbar ist."}],
  ending:"Die größte solche Kantenlänge ist der größte gemeinsame Teiler, kurz ggT."});
