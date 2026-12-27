import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { productOf } from "../../shared/math/core/product.js";
import { baseline,walk } from "../../shared/math/view/walk.js";
import { line,label,box,group,dot } from "../../shared/math/view/draw.js";
import { landscape } from "../../shared/math/material/valley.js";
import { gradient } from "../../shared/math/view/surface.js";
import { reveal } from "../../shared/math/tasks/reveal.js";

const hill=landscape(),face={face:"Fraunces",size:36};
function mist(ctx,p,m){
  hill(ctx,760,165,"lake");
  box(ctx,0,85,760,99,gradient(ctx.createLinearGradient(0,85,0,184),p.paper+"00",p.paper));
  group(ctx,{opacity:.43*(1-m.range(0,1.3))},()=>box(ctx,0,0,760,170,p.paper));
}
const compare=reveal({paper:"tide",
  alt:"Eine Skala von minus eins links bis null rechts mit fünfzehn gleich langen Abschnitten.",
  explain:"Minus zwei Drittel liegt bei minus zehn Fünfzehnteln. Minus null Komma sechs bei minus neun Fünfzehnteln, einen Schritt weiter rechts.",
  paint({ctx,p,m,model}){
    mist(ctx,p,m);
    const u=i=>690-42*i;
    line(ctx,[[60,242],[690,242]],p.ink,3);
    for(let i=0;i<=15;i++)line(ctx,[[u(i),229],[u(i),255]],p.ink,2);
    label(ctx,"−1",60,289,{...face,color:p.ink});
    label(ctx,"0",690,289,{...face,color:p.ink});
    if(!model.show)label(ctx,"−0,6     ?     −2/3",380,178,{...face,color:p.ink});
    for(const [j,a] of [10,9].entries()){
      const y=j?314:169,c=j?p.mark:p.other;
      group(ctx,{opacity:m.stagger(j,.65,.36,.78)},()=>{
        line(ctx,[[u(a),242],[u(a),y]],c,3);
        dot(ctx,u(a),242,9,c);
        if(!j)box(ctx,u(a)-79,112,158,53,p.paper,17);
        label(ctx,j?"−9/15":"−10/15",u(a),j?350:139,{...face,color:c});
      });
    }
  }});
const reverse=reveal({paper:"meadow",alt:"Beginne auf der Zahlengeraden bei minus zwei. Subtrahiere die Änderung minus fünf.",
  explain:"Ein Pfeil um fünf nach links wird umgedreht und zeigt von minus zwei bis plus drei.",
  paint({ctx,p,m,model}){
    const at=baseline(ctx,p,{from:-7,to:4,y:221});
    dot(ctx,at(-2),221,10,p.mark);
    label(ctx,"−2 − (−5)",380,48,{...face,color:p.ink});
    walk(ctx,p,at,{a:-2,b:-7,lane:137,y:221,text:"−5",color:p.other});
    if(model.show)walk(ctx,p,at,{a:-2,b:3,lane:305,y:221,progress:m.range(.45,2.1)});
  }});
function signs(division){
  const first=division?"6 ÷ (−4)":"(−3) · (−0,5)";
  return reveal({paper:division?"night":"linen",alt:"Aufgabe "+first,
    explain:division?"Das Produkt aus der gesuchten Zahl und minus vier muss positiv sechs ergeben.":"Halbiere zunächst drei. Das Produkt zweier negativer Faktoren ist positiv.",
    paint({ctx,p,m,model}){
      label(ctx,first,380,86,{...face,size:49,color:p.ink});
      line(ctx,[[145,154],[615,154]],p.grid,2);
      label(ctx,division?"Welche Zahl mal −4 ergibt 6?":"Ein halbes Dreierstück",380,222,{...face,size:33,color:p.ink});
      group(ctx,{opacity:m.range(.2,1.3)},()=>{
        label(ctx,division?(model.done?"−1,5":"?")+" · (−4) = 6":"3 · ½ = 1,5",380,313,{...face,size:41,color:p.mark});
      });
    }});
}
exercise({decoration:false,lead:"Rechne erst im Heft. Entscheide vor jeder Rechnung, welches Vorzeichen du erwartest.",
 steps:[{tag:"Ordnen",title:"Dicht beieinander",question:"Vergleiche −0,6 und −2/3. Finde die kleinere Zahl und begründe mit der Lage auf der Achse.",
   widget:compare,fields:[
    choice("small","Welche ist kleiner?",{a:"−0,6",b:"−2/3",c:"Beide sind gleich."},"b",{wrong:"Bei negativen Zahlen liegt die Zahl mit dem größeren Abstand zur Null weiter links."}),
    number("steps","Abstand der beiden Zahlen in Fünfzehnteln",1,{unit:"× 1/15",wrong:"Schreibe −0,6 als −3/5. Erweitere dann beide Zahlen auf den Nenner 15."})],
   hint:"Ordne −10/15 und −9/15. Rechts werden die Zahlen größer.",
   solution:"−2/3 = −10/15 < −9/15 = −0,6. Der Abstand beträgt ein Fünfzehntel."},
  {tag:"Abziehen",title:"Ein Pfeil zurück",question:"Beginne bei −2. Die Änderung −5 soll rückgängig gemacht werden. Berechne −2 − (−5).",
    widget:reverse,fields:[number("difference","Ziel",3,{wrong:"Zum Abziehen kehrst du die Richtung des Pfeils um. Gehe von −2 aus fünf Schritte nach rechts."})],
    hint:"Ersetze das Subtrahieren durch das Addieren der Gegenzahl.",
    solution:"−2 − (−5) = −2 + 5 = 3. Die Probe 3 + (−5) = −2 führt zum Start zurück."},
  {tag:"Produkt",title:"Zwei negative Faktoren",question:"Berechne (−3) · (−0,5). Warum muss das Ergebnis auf der positiven Seite liegen?",
    widget:signs(false),fields:[
      number("p","Produkt","3/2",{wrong:"Bestimme zuerst den Betrag. Ein halbes Dreierstück ist 1,5 groß."}),
      choice("why","Was begründet das Vorzeichen?",{sum:"Zwei negative Summanden ergeben eine positive Summe.",dist:"Das Produkt muss (−3) · 0,5 zu null ergänzen."},"dist",{wrong:"Betrachte (−3) · (0,5 + (−0,5)). Was folgt beim Verteilen?"})],
    hint:"Die Produkte mit 0,5 und mit −0,5 müssen Gegenzahlen sein.",
    solution:"(−3) · 0,5 = −1,5. Beide Produkte addiert ergeben null, also ist (−3) · (−0,5) = +1,5."},
  {tag:"Quotient",title:"Die Probe entscheidet",question:"Teile 6 durch −4. Multipliziere deinen Quotienten zur Probe mit dem Divisor.",
    widget:signs(true),fields:[
      number("q","Quotient","-3/2",{wrong:"Welches Vorzeichen braucht der zweite Faktor neben −4, damit das Produkt 6 ist?"}),
      number("p","Gegenrechnung als Produkt",6,{check:s=>productOf(s,"-3/2",-4)||"Schreibe deinen Quotienten und den Divisor als Faktoren mit einem Malpunkt oder *. Setze negative Zahlen in Klammern."})],
    hint:"6 ÷ 4 = 1,5. Nimm das Vorzeichen, das die Probe mit −4 erfüllt.",
    solution:"6 ÷ (−4) = −1,5. Die Gegenrechnung (−1,5) · (−4) = 6 bestätigt Betrag und Vorzeichen."}],
 ending:"Das erste Minus in −2 − (−5) gehört zur Zahl. Das mittlere bezeichnet die Rechenart. Das dritte gehört zur abgezogenen Zahl."});
