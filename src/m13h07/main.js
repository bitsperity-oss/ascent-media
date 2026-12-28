import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { complexPlane } from "../../shared/math/view/complex-plane.js";
import { numberLine } from "../../shared/math/view/plot.js";
import { label,dot,line,group,box } from "../../shared/math/view/draw.js";

function shift({ctx,p,m,model}){
  const k=model.show?m.range(.1,2.4):0;
  const x=numberLine(ctx,-3,3,66,201,626,p,{size:25});
  label(ctx,"Abstand von 0",380,39,{color:p.ink,size:33,face:"Fraunces"});
  for(const [j,color] of [p.mark,p.other].entries()){
    const y=j?295:113,v=x(j-2*k);
    line(ctx,[[v,j?253:201],[v,y]],color,2.1,[6,6]);
    if(j)line(ctx,[[v,201],[v,214]],color,2.1,[6,6]);
    line(ctx,[[x(0),y],[v,y]],color,5);
    dot(ctx,v,201,10,color,p.paper,2.5);
    for(const a of [x(0),v])dot(ctx,a,y,5.6,color);
    label(ctx,j?"B":"A",v,y+(j?32:-32),{color,size:28,weight:600});
  }
}
function dictionary({ctx,p,m,model}){
  const plane=complexPlane({center:[380,233],unit:105,rx:2.55,ry:1.28});
  plane.axes(ctx,p,{numbers:false});
  plane.mark(ctx,p,[0,0],{name:"0",ink:p.ink,offset:[-22,24]});
  plane.mark(ctx,p,[0,1],{name:"i",ink:p.other,offset:[22,-6]});
  plane.mark(ctx,p,[-1,0],{name:"−1",offset:[0,31]});
  label(ctx,"Erst Realteil, dann Imaginärteil",380,43,{size:32,color:p.ink,face:"Fraunces"});
  if(!model.show)return;
  const t=m.range(0,2.6);
  plane.turn(ctx,p,.71,Math.PI/2,Math.PI/2,{t,ink:p.mark});
  const end=[-Math.sin(t*Math.PI/2),Math.cos(t*Math.PI/2)];
  plane.vector(ctx,p,end);
  group(ctx,{opacity:t},()=>plane.mark(ctx,p,end,{ring:true}));
}
function reach({ctx,p,m,model}){
  const t=model.show?m.range(.1,2.6):0,k=model.done?m.range(2.2,3.6):0;
  const at=n=>380+n*66;
  group(ctx,{opacity:k},()=>{
    box(ctx,at(0),226,at(5)-at(0),30,p.other+"26",3);
    label(ctx,"alle Quadrate",at(2.5),318,{size:25,color:p.other,weight:600});
  });
  const x=numberLine(ctx,-5,5,at(-5),241,at(5)-at(-5),p,{size:23});
  label(ctx,"u² = −4",x(-4),150,{size:33,color:p.mark,face:"Fraunces"});
  line(ctx,[[x(-4),173],[x(-4),226]],p.mark,2.1,[6,6]);
  dot(ctx,x(-4),241,10,p.mark,p.paper,2.5);
  for(let i=0;i<4;i++){
    const s=Math.min(1,Math.max(0,t*4-i));
    if(!s)continue;
    const n=Math.ceil(24*s);
    line(ctx,Array.from({length:n+1},(_,j)=>[x(i+s*j/n),241-48*Math.sin(Math.PI*s*j/n)]),p.other,3.2);
    group(ctx,{opacity:s},()=>label(ctx,"+1",x(i+.5),172,{size:23,color:p.other,weight:600}));
  }
  dot(ctx,x(4*t),241,10,p.other,p.paper,2.5);
  label(ctx,"0 < 1",x(2),92,{size:33,color:p.ink,face:"Fraunces"});
}
exercise({decoration:false,lead:"Eine Körperordnung muss verschiedene Zahlen eindeutig vergleichen. Addiert man auf beiden Seiten dasselbe, bleibt < erhalten. Auch das Produkt zweier positiver Zahlen muss positiv sein.",
  steps:[
    {tag:"Abstände",title:"Nach der Länge sortieren",question:"Vergleiche A = 0 und B = 1 nur nach dem Abstand zum Ursprung. Verschiebe beide um −2. Gib die neuen Abstände an und beurteile das Verfahren.",
      widget:reveal({paint:shift,paper:"meadow",alt:"A steht auf 0, B auf 1. Beide werden um dieselbe Zahl verschoben.",
        explain:"Nach der Verschiebung steht A bei −2 und B bei −1. Die Länge der ersten Strecke ist nun größer."}),
      fields:[number("a","Abstand von A nachher",2,{wrong:"Der Ort ist −2. Gesucht ist seine Entfernung von 0."}),
        number("b","Abstand von B nachher",1,{wrong:"Bestimme zuerst 1 − 2. Die Entfernung ist nie negativ."}),
        choice("sort","Reicht das für eine Körperordnung?",{yes:"Ja, alle Beträge sind reelle Zahlen.",reverse:"Nein, die Abstandsreihenfolge kehrt sich bei gleicher Verschiebung um.",same:"Nein, weil sich der Abstand zwischen A und B geändert hat."},"reverse",
          {wrong:"Vergleiche den Abstand jedes Punkts von 0 vorher und nachher. Der Abstand der beiden Punkte untereinander bleibt erhalten."})],
      hint:"Die Reihenfolge vor der Verschiebung ist |A| < |B|. Gilt dieselbe Ungleichung danach?",
      solution:"Zuerst ist 0 < 1. Nach der Verschiebung vergleichen wir 2 und 1. Jetzt liegt A weiter weg. Außerdem könnten wir etwa i und −i nach ihrem Betrag gar nicht unterscheiden."},
    {tag:"Wörterbuch",title:"Gleichstände auflösen",question:"Sortiere wie in einem Wörterbuch. Vergleiche erst die Realteile, bei Gleichstand die Imaginärteile. Größere Koordinaten stehen später. Prüfe, ob das mit der Multiplikation verträglich ist.",
      widget:reveal({paper:"night",paint:dictionary,alt:"−1 liegt links von 0. Die Zahl i liegt darüber.",
        explain:"Die Sortierung setzt i nach 0. Der Faktor i schickt diesen positiven Punkt aber auf −1, links von 0."}),
      fields:[choice("list","Von klein nach groß",{a:"−1, i, 0",b:"−1, 0, i",c:"i, −1, 0"},"b",
        {wrong:"0 und i haben beide Realteil null. Wie unterscheiden sich ihre zweiten Koordinaten?"}),
        number("square","Quadrat von i",-1,{wrong:"Multipliziere (0, 1) mit sich selbst nach der Paarregel."}),
        choice("test","Was ist jetzt bewiesen?",{none:"Keine Sortierung von Punkten ist möglich.",one:"Diese Sortierung verletzt das Produktgesetz. Über andere Sortierungen ist noch nichts bewiesen.",all:"Das Beispiel widerlegt bereits jede denkbare Körperordnung."},"one",
          {wrong:"Bisher hast du die Lage von i durch eine besondere Sortierung festgelegt. Was wäre bei einer anderen Sortierung?"})],
      hint:"Bei dieser Sortierung gilt 0 < i. Welches Vorzeichen müsste dann i · i haben?",
      solution:"−1 < 0 < i. Also müsste i² positiv sein. Das widerspricht i² = −1 < 0. Die Wörterbuchordnung vergleicht zwar jedes Paar eindeutig, aber das Produktgesetz scheitert."},
    proof({tag:"Widerspruch",title:"Alle Möglichkeiten auf einmal",question:"Zeige, dass keine Körperordnung auf ℂ existiert. Benutze keine vorgegebene Reihenfolge auf der reellen Achse. Begründe auch, weshalb 1 positiv sein müsste.",
      cards:{
        negative:{text:"Ist z negativ, folgt durch Addition von −z auf beiden Seiten 0 < −z. Somit ist z² = (−z)² positiv.",needs:["cases"]},
        assume:{text:"Angenommen, es gibt eine totale Ordnung auf ℂ, die mit Addition und Multiplikation verträglich ist."},
        done:{text:"Wegen i ≠ 0 müsste auch i² positiv sein. Aber i² = −1 ist negativ. Der Widerspruch widerlegt die Annahme.",needs:["one"]},
        picture:{text:"Die Ebene hat zwei Richtungen, also kann man die Punkte überhaupt nicht ordnen.",error:"Die Wörterbuchordnung ordnet auch Paare eindeutig. Es geht um die Verträglichkeit mit beiden Rechenarten."},
        positive:{text:"Ist z positiv, ist z² als Produkt positiver Zahlen positiv.",needs:["cases"]},
        one:{text:"Insbesondere ist 1 = 1² > 0. Addiere −1 zu 0 < 1. Es folgt −1 < 0.",needs:["all"]},
        cases:{text:"Für jedes z ≠ 0 gilt dann genau eine der Möglichkeiten z > 0 und z < 0.",needs:["assume"]},
        jump:{text:"Die Zahl i steht immer über 0, also ist sie in jeder Ordnung positiv.",error:"Oben und unten gehören zur Zeichnung. Welchen zweiten Fall musst du für die unbekannte Ordnung zulassen?"},
        all:{text:"Damit ist jedes Quadrat einer von null verschiedenen Zahl positiv. Das Quadrat von 0 ist 0.",needs:["positive","negative"]}
      },hint:"Wenn z < 0 ist, untersuche −z. Wie hängen die beiden Quadrate zusammen?",
      solution:"Angenommen, ℂ wäre ein geordneter Körper. Für jedes z ≠ 0 ist entweder z positiv oder −z positiv. Beide haben dasselbe Quadrat. Das Produktgesetz liefert also z² > 0. Daher 1 = 1² > 0 und nach Addition von −1 folgt −1 < 0. Doch i ≠ 0 erzwingt i² > 0, im Widerspruch zu i² = −1.",
      criteria:["Ich nehme eine beliebige verträgliche Totalordnung an.","Ich begründe den Vorzeichenwechsel durch Addition und behandle beide Fälle für jedes z ≠ 0.","Ich leite 1 > 0 und −1 < 0 her und wende die Quadratregel auch auf i an.","Mein Widerspruch betrifft die Körperordnung. Andere Sortierungen bleiben möglich."]}),
    {tag:"Grenze",title:"Wie weit reicht das Argument?",question:"Ein anderer Körper enthält ein Element u mit u² = −4. Könnte er eine Körperordnung besitzen? Entscheide mithilfe des Beweises.",
      widget:reveal({paper:"meadow",paint:reach,duration:4,alt:"Eine Zahlengerade von −5 bis 5. Die Zahl −4 ist als Quadrat von u markiert. Rechts steht, dass 1 größer als 0 ist.",
        explain:({done})=>done?"Vier Einsen führen von 0 nach rechts zu 4. Alle Quadrate liegen bei 0 oder rechts davon. −4 liegt links.":"Vier Schritte der Länge 1 führen von 0 nach rechts zu 4."}),
      fields:[choice("extra","Schluss",{maybe:"Ja, denn der Beweis benutzte nur die Zahl i.",no:"Nein. Die 1 müsste positiv sein, also auch 4. Dann wäre −4 negativ und zugleich ein Quadrat.",plane:"Nein, weil jeder Körper aus Zahlenpaaren besteht."},"no",
        {wrong:"Welche Teile des Beweises gelten in jedem geordneten Körper? Schreibe 4 als Summe von Einsen."})],
      hint:"In einem geordneten Körper ist 1 positiv. Wiederholte Addition zeigt dasselbe für 4.",
      solution:"In einer Körperordnung wäre 4 = 1 + 1 + 1 + 1 positiv. Das Quadrat von u wäre zugleich nichtnegativ und gleich −4 < 0. Schon das ist unmöglich."}
  ],ending:"Abstände bleiben vergleichbar. Insbesondere ergibt |z| < |w| weiterhin Sinn, weil beide Beträge reell sind."});
