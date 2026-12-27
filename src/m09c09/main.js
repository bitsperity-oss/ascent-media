import { exercise } from "../../shared/math/tasks/exercise.js";
import { number } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { cubeScale } from "../../shared/math/view/cube-scale.js";
import { notation,pow,frac,parens,sub } from "../../shared/math/view/notation.js";
import { label } from "../../shared/math/view/draw.js";

function cubes(highlight){
  const area=highlight==="face";
  return reveal({paper:area?"tide":"linen",duration:4,
    alt:"Zwei Würfel mit demselben Zeichenmaßstab. Das Volumen des Modells rechts ist 1/125 des Originals.",
    explain:area?"Die markierte Deckfläche besteht aus fünf mal fünf Quadraten.":"Der große Würfel zerfällt in fünf Schichten zu je fünf mal fünf Modellwürfeln.",
    paint({ctx,p,m,model}){
      const gap=.145*(m.range(1,2.4)-m.range(2.5,4));
      cubeScale(ctx,p,{highlight,subdivision:m.range(0,1),gap,model:[582,112],unit:36});
      const result=area?"A":"s",fraction=area?frac(2,3):frac(1,3);
      notation(ctx,p,[frac(sub(result,"M"),sub(result,"O")),"=",pow(parens(frac(1,125)),model.done?fraction:"?")],581,271,{size:47,width:290,height:143});
    }});
}
exercise({decoration:false,lead:"Ein würfelförmiges Modell M hat genau 1/125 des Volumens des Originals O. Alle Verhältnisse sind Modell geteilt durch Original.",
 steps:[
 {tag:"Kante",title:"Vom Raum zur Strecke",question:"Die Kantenlängen heißen s. Mit welchem Exponenten r wird aus dem Volumenverhältnis das Kantenverhältnis? Gib auch den Wert dieses Verhältnisses an.",
  widget:cubes("edge"),
  fields:[number("r","Exponent r in (1/125)ʳ","1/3",{wrong:"Das Volumen ist die dritte Potenz der Kantenlänge. Welche Potenz macht das rückgängig?"}),
    number("s","Kantenverhältnis sᴍ / sᴏ","1/5",{wrong:"Multipliziere deinen Faktor dreimal mit sich selbst. Er soll 1/125 ergeben."})],
  hint:"Ist k der Kantenfaktor, dann gilt k³ = 1/125. Welche ganze Zahl ergibt in der dritten Potenz 125?",
  solution:"Die positive dritte Wurzel ergibt k = (1/125)^(1/3) = 1/5. Fünf Modellkanten füllen eine Originalkante."},
 {tag:"Fläche",title:"Wie viel Farbe braucht das Modell?",question:"Beide geschlossenen Würfel werden gleich dick angestrichen. Wir nehmen einen festen Farbverbrauch pro Quadratmeter an. Welcher Exponent führt vom Volumenverhältnis zum Verhältnis der Oberflächen A?",
  widget:cubes("face"),
  fields:[number("r","Exponent r in (1/125)ʳ","2/3",{wrong:"Aus dem Volumen gewinnst du mit der dritten Wurzel die Länge. Für eine Fläche quadrierst du anschließend."}),
    number("a","Oberflächenverhältnis und Farbanteil","1/25",{wrong:"Eine Seitenfläche ist das Quadrat der Kantenlänge. Die Anzahl der Seitenflächen bleibt sechs."})],
  hint:"A = 6s². Im Verhältnis der Oberflächen fällt die Sechs weg.",
  solution:"Der Exponent ist (1/3) · 2 = 2/3. Das Verhältnis ist (1/5)² = 1/25. Das Modell braucht unter dieser Annahme vier Prozent der Farbe."},
 {tag:"Probe",title:"Eine Kante von anderthalb Metern",question:"Die Originalkante ist 1,5 m lang. Berechne die Modellkante in Zentimetern, die gesamte Modelloberfläche in Quadratmetern und das Modellvolumen in Litern.",
  paper:"meadow",alt:"Großer und kleiner Würfel. Eine Kante des großen Würfels ist 1,5 Meter lang. Das Kantenverhältnis ist eins zu fünf.",
  paint({ctx,p}){
    cubeScale(ctx,p,{unit:36,highlight:"unit",model:[588,113]});
    for(const [i,s] of ["1,5 m : 5","A = 6s²","V = s³"].entries())label(ctx,s,589,199+68*i,{size:34,color:p.ink,face:"Fraunces"});
  },
  fields:[number("cm","Kantenlänge",30,{unit:"cm",wrong:"Wandle 1,5 m in 150 cm um und teile durch fünf."}),
    number("m","Oberfläche","0.54",{unit:"m²",wrong:"Berechne die Fläche einer Seite mit der Kantenlänge in Metern. Zähle alle sechs Seiten."}),
    number("l","Volumen",27,{unit:"l",wrong:"Ein Liter ist ein Kubikdezimeter. Verwende die Kante in Dezimetern."})],
  hint:"1 m = 10 dm = 100 cm. 1 dm³ entspricht einem Liter.",
  solution:"Die Modellkante ist 30 cm = 0,3 m = 3 dm lang. Die Oberfläche ist 6 · 0,3² m² = 0,54 m². Das Volumen ist 3³ dm³ = 27 l."}],
 ending:"Die Probe am Original ergibt 1,5³ m³ = 3 375 l und 3 375 : 125 = 27. Die drei Exponenten 1/3, 2/3 und 1 gehören zu Länge, Fläche und Volumen."});
