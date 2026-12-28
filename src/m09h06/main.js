import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { notation,root } from "../../shared/math/view/notation.js";
import { plane } from "../../shared/math/models/plane.js";
import { straight,coordinateWindow } from "../../shared/math/view/system.js";
import { radical } from "../../shared/math/view/radical.js";
import { dot,line } from "../../shared/math/view/draw.js";
import { reveal } from "../../shared/math/tasks/reveal.js";

const wider=reveal({paper:"meadow",duration:3.4,alt:"Quadratwurzel aus x + 12 gleich x.",
  explain:({done})=>done?"Bei −3 liegt die Wurzel über der x-Achse, die Gerade darunter. Nur bei 4 treffen sie sich.":"Die Wurzel verläuft nie unter der x-Achse. Wo kann die Gerade sie treffen?",
  paint({ctx,p,m,model}){
    if(!model.show){notation(ctx,p,[root("x + 12"),"=","x"],380,200,{size:79});return;}
    const g=plane([-14,8],[-4,5],[84,50,590,290]);
    coordinateWindow(ctx,p,g,{dx:2});
    radical(ctx,p,g,-12,{progress:m.range(0,1.8)});
    straight(ctx,g,[1,-1,0],p.mark,{dash:[10,5]});
    if(!model.done)return;
    line(ctx,[g.point(-3,3),g.point(-3,-3)],p.ink,2,[7,6]);
    for(const [x,y] of [[-3,3],[-3,-3],[4,4]])dot(ctx,...g.point(x,y),10*m.range(1.4,2.6),y<0?p.paper:p.glow,p.ink,3);
  }});
shortTest({decoration:false,lead:"Löse √(x + 2) = x über den reellen Zahlen. Gib mehrere Zahlen mit Strichpunkt getrennt an.",
 steps:[{title:"Welche Zahl besteht die Probe?",question:"Gib erst die Lösungen der quadrierten Gleichung an. Berechne beim kleineren Kandidaten die linke Seite der ursprünglichen Gleichung und bestimme deren Lösungsmenge.",
   widget:reveal({paper:"tide",alt:"Quadratwurzel aus x + 2 gleich x.",explain:"Bei −1 ist die Wurzel 1. Die Gerade trifft den oberen Bogen nur in (2 | 2).",
     paint({ctx,p,m,model}){
       if(!model.show){notation(ctx,p,[root("x + 2"),"=","x"],380,200,{size:79});return;}
       const g=plane([-3,4],[-3,3],[86,50,584,295]);
       coordinateWindow(ctx,p,g);
       radical(ctx,p,g,-2);
       straight(ctx,g,[1,-1,0],p.mark,{dash:[10,5]});
       line(ctx,[g.point(-1,1),g.point(-1,-1)],p.ink,2,[7,6]);
       for(const [x,y] of [[-1,1],[-1,-1],[2,2]])dot(ctx,...g.point(x,y),10*m.range(0,2.7),y<0?p.paper:p.glow,p.ink,3);
     }}),
   fields:[solutionSet("all","Kandidaten nach dem Quadrieren",[-1,2],{domain:"R",wrong:"Zerlege x² − x − 2 in zwei Faktoren. Führe erst danach die Probe durch."}),
     number("probe","Linke Seite beim kleineren Kandidaten",1,{wrong:"Rechne erst x + 2 aus. Kann eine Quadratwurzel negativ sein?"}),
     solutionSet("x","Lösungen der Ausgangsgleichung",[2],{domain:"R",wrong:"Der Wert der Wurzel muss auch das richtige Vorzeichen haben."}),
     choice("why","Was scheitert beim kleineren Kandidaten?",{dom:"Die Zahl unter der Wurzel ist negativ.",sign:"Die rechte Seite ist negativ, die Wurzel positiv.",sq:"Die quadrierte Gleichung ist falsch."},"sign",{wrong:"Unterscheide den Wert unter der Wurzel vom Wert auf der rechten Seite."})],
   hint:"Eine reelle Quadratwurzel hat immer einen nichtnegativen Wert. Prüfe bei jedem Kandidaten die ursprüngliche Gleichung.",
   solution:"x² − x − 2 = (x + 1)(x − 2) = 0. Bei −1 steht links √1 = 1 und rechts −1. Bei 2 gilt √4 = 2. Nur 2 löst die Aufgabe."}]},
 {title:"Eine neue Gleichung",widget:wider,question:"Löse √(x + 12) = x. Gib die untere Grenze der Definitionsmenge und den durch Quadrieren hinzugekommenen Wert an. Bestimme dann die Lösung und eine Bedingung, die den Rückweg sichert.",
   fields:[number("bound","Kleinster zulässiger Eingangswert",-12,{wrong:"x + 12 muss mindestens null sein. Eine definierte Wurzel allein garantiert noch keine Lösung."}),
     number("fake","Scheinlösung",-3,{wrong:"Zerlege x² − x − 12 und setze beide Kandidaten in die Ausgangsgleichung ein."}),
     solutionSet("answer","Lösungsmenge",[4],{domain:"R",wrong:"Bei einer Lösung stimmen beide Seiten auch vor dem Quadrieren überein."}),
     choice("safe","Wann ist das Quadrieren hier umkehrbar?",{domain:"Schon für x ≥ −12.",positive:"Für x ≥ 0.",except:"Sobald x ≠ 0."},"positive",{wrong:"Für den Rückweg müssen hier beide Seiten nichtnegativ sein."})],
   hint:"Suche zwei Faktoren mit den konstanten Teilen 3 und −4. Vergleiche √9 und √16 mit den jeweils eingesetzten Werten.",
   solution:"Definiert für x ≥ −12. Aus (x + 3)(x − 4) = 0 folgen −3 und 4. Bei −3 erhält man 3 ≠ −3, bei 4 gilt 4 = 4. Für x ≥ 0 ist Quadrieren hier umkehrbar. L = {4}."});
