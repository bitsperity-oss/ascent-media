import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { zeroWindow } from "../../shared/math/view/zero-window.js";
import { curve } from "../../shared/math/view/plot.js";
import { line,group,dot,label } from "../../shared/math/view/draw.js";
import { haloLabel } from "../../shared/math/view/halo.js";

const g=zeroWindow(x=>1/x,[-1.28,1.28],[-4.55,4.55],{exclude:[0],axes:{dx:.5,dy:2}});
function broken({ctx,p,m,model}){
  g.paint(ctx,p,{draw:false});
  for(const x of [-1,1])g.mark(ctx,p,x,{name:x<0?"A":"B",offset:x<0?[-24,26]:[26,-22]});
  if(!model.show)return;
  const t=m.range(0,2.1);
  line(ctx,[g.g.point(0,-4.55),g.g.point(0,4.55)],p.mark,2.1,[7,6]);
  if(t>0){
    const l=1-.81*t;
    curve(ctx,g.g,g.value,p.other,{start:-1.28,end:-l,width:5});
    curve(ctx,g.g,g.value,p.other,{start:l,end:1.28,width:5});
    for(const x of [-l,l])g.mark(ctx,p,x,{drop:0,r:6});
  }
  group(ctx,{opacity:m.range(1.7,2.9)},()=>haloLabel(ctx,p,"x = 0 fehlt",257,73,{color:p.mark,size:28}));
}
function jump(setZero){
  const g=zeroWindow(x=>x<0?-1:1,[-1.2,1.2],[-1.76,1.76],{axes:{dx:.5,yTitle:setZero?"h(x)":"g(x)"}});
  return ({ctx,p,m,model})=>{
    g.paint(ctx,p,{draw:false});
    for(const s of [-1,1]){
      const a=g.g.point(s,s),b=g.g.point(0,s);
      line(ctx,[a,b],p.other,5);
      dot(ctx,...a,7,p.other,p.paper,2.3);
      dot(ctx,...b,9,s===1&&!setZero?p.other:p.paper,p.other,3.8);
    }
    const o=g.g.point(0,0);
    if(setZero)dot(ctx,...o,7.6,p.mark,p.paper,2.2);
    if(!model.show)return;
    const t=m.range(.1,2.8);
    dot(ctx,...g.g.point(0,setZero?0:1),13+10*t,null,p.mark,3);
    group(ctx,{opacity:t},()=>label(ctx,setZero?"h(0) = 0":"g(0) = 1",380,377,{size:31,color:p.mark}));
  };
}
const zeros=(kind,wrong)=>solutionSet("roots","Nullstellen im Intervall",kind,{domain:"R",placeholder:"Zahl oder leer",wrong});
exercise({decoration:false,lead:"„Der Funktionswert bei −1 ist negativ, bei 1 positiv. Also muss die Funktion dazwischen null werden.“ Wo steckt die Lücke?",
  steps:[
    {tag:"Bruch",title:"Prüfe den Schluss an f(x) = 1/x",question:"Gib beide Randwerte an und löse f(x) = 0 für −1 ≤ x ≤ 1 im Definitionsbereich von f. Schreibe bei fehlenden Lösungen „leer“.",
      widget:reveal({paper:"tide",paint:broken,alt:"Der Graph enthält A bei (−1 | −1) und B bei (1 | 1). Dazwischen ist vorerst nichts eingezeichnet.",
        explain:"Die beiden Äste nähern sich der senkrechten Linie x = 0 von verschiedenen Seiten, ohne die Nulllinie zu treffen."}),
      fields:[number("a","f(−1)",-1,{wrong:"Eins geteilt durch minus eins ist negativ."}),
        number("b","f(1)",1,{wrong:"Teile eins durch eins."}),
        zeros({kind:"empty"},"Für x ≠ 0 darfst du 1/x = 0 mit x multiplizieren. Kann die entstehende Gleichung stimmen?"),
        choice("error","Erster unzulässiger Schluss",{hit:"Ein Wechsel reicht aus. Die Nullstelle ist in der Mitte.",gap:"Bei 0 lässt sich f nicht auswerten. Es fehlt Stetigkeit auf dem ganzen Intervall.",monotone:"Die einzige fehlende Voraussetzung ist strenges Wachstum."},"gap",
          {wrong:"Der Satz verlangt keine Monotonie. Kannst du die Funktion an jeder Stelle zwischen −1 und 1 auswerten?"})],
      hint:"Die Mitte ist x = 0. Unterscheide den Wert der Eingabe vom Wert, den die Funktion dort annehmen müsste.",
      solution:"Die Randwerte −1 und 1 stimmen. Bei x = 0 ist 1/x undefiniert, und für jedes x ≠ 0 führte 1/x = 0 zu 1 = 0. Die getrennten Äste sind auf ihrer jeweiligen Seite stetig. Der Zwischenwertsatz verlangt Stetigkeit auf dem gesamten Intervall."},
    {tag:"Sprung",title:"Genügt ein Wert an jeder Stelle?",question:"Für −1 ≤ x < 0 gilt g(x) = −1, für 0 ≤ x ≤ 1 gilt g(x) = 1. Der volle Punkt zählt, der offene Kreis zeigt einen ausgeschlossenen Rand. Prüfe den Schluss erneut.",
      widget:reveal({paper:"meadow",paint:jump(false),alt:"Zwei waagrechte Stücke. Bei x = 0 endet das untere offen, das obere beginnt mit einem vollen Punkt.",
        explain:"Am Sprung wird der obere Wert 1 angenommen. Der Wert 0 wird nie angenommen."}),
      fields:[number("value","g(0)",1,{wrong:"Welche der beiden Bedingungen schließt die 0 ein?"}),
        zeros({kind:"empty"},"Liste die beiden möglichen Werte auf. Gibt es dazwischen einen dritten?"),
        choice("reason","Welcher Einwand bleibt?",{all:"Keiner, die Funktion ist überall definiert.",jump:"Bei 0 stimmen die einseitigen Grenzwerte nicht überein.",hole:"Zwischen −1 und 1 gibt es undefinierte Eingaben."},"jump",
          {wrong:"Vergleiche die Werte unmittelbar links und rechts von 0."})],
      hint:"Eine senkrechte Verbindung würde einem einzigen x mehrere Werte zuordnen. Sie gehört nicht zum Graphen.",
      solution:"g(0) = 1. Die einzigen Werte sind −1 und 1. Trotz vollständigem Definitionsbereich springt g bei 0. Der linksseitige Grenzwert −1 ist verschieden vom rechtsseitigen Grenzwert 1."},
    {tag:"Reichweite",title:"Ein einziger Punkt wandert",question:"Die neue Funktion h stimmt überall mit g überein, außer bei 0. Dort setzen wir h(0) = 0. Was folgt jetzt?",
      widget:reveal({paper:"linen",paint:jump(true),alt:"Beide Stücke sind bei 0 offen. Ein einzelner voller Punkt liegt im Ursprung.",
        explain:"Der isolierte Funktionswert trifft genau 0. Die einseitigen Grenzwerte bleiben verschieden."}),
      fields:[zeros([0],"Prüfe die neue Festlegung bei x = 0."),
        choice("logic","Begründung",{no:"Ohne Stetigkeit gibt es nie Nullstellen.",yes:"Der Zwischenwertsatz erzwingt nun den Treffer.",direct:"Die Nullstelle folgt direkt aus h(0) = 0. Der Satz ist hier weiterhin nicht anwendbar."},"direct",
          {wrong:"Das Ändern eines einzelnen Funktionswerts ändert keinen der beiden einseitigen Grenzwerte."})],
      hint:"Trenne zwei Fragen. Ist der Satz anwendbar? Ist seine Schlussfolgerung in diesem einzelnen Beispiel wahr?",
      solution:"Die einzige Nullstelle ist 0. Beide Grenzwerte sind unverändert, also ist h dort unstetig. Die Nullstelle kennen wir direkt durch Einsetzen."}
  ],ending:"Fehlt eine Voraussetzung, fällt die Garantie weg. Ob es tatsächlich einen Treffer gibt, erfordert ein eigenes Argument."});
