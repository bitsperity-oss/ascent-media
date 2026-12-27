import { shortTest } from "../../shared/math/tasks/short-test.js";
import { choice,term } from "../../shared/math/tasks/answer.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { plane } from "../../shared/math/models/plane.js";
import { quadratic } from "../../shared/math/models/quadratic.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { testLine } from "../../shared/math/view/test-line.js";
import { label,line } from "../../shared/math/view/draw.js";

const g=plane([-4,4],[-1,8],[66,51,604,298]),f=quadratic(1,0,0);
shortTest({lead:"Zwei verschiedene Eingaben mit derselben Ausgabe genügen, um einen eindeutigen Rückweg zu widerlegen. Trenne mehrere Zahlen im Feld durch ein Semikolon.",
 decoration:false,steps:[{
  title:"Eine Ausgabe mit zwei Wegen zurück",question:"Ziehe für f(x) = x² die Waagerechte auf y = 4. Welche x gehören zu dieser Höhe? Was bedeutet das für die Umkehrfunktion?",
  widget:pointer({key:"height",min:-1,max:8,start:1,vertical:true,paper:"tide",
    label:"Testhöhe",describe:n=>"Waagerechte bei y = "+n,pick:(x,y)=>g.model(x,y)[1],
    alt:"Die nach oben offene Normalparabel mit Scheitel im Ursprung.",
    paint({ctx,p,model}){
      coordinateWindow(ctx,p,g,{size:21});
      parabola(ctx,p,g,f);
      testLine(ctx,p,g,model.pos,f.intersections(model.pos));
      label(ctx,"↕",734,g.y(model.pos),{size:35,color:p.other});
    }}),
  fields:[
    solutionSet("x","Alle x mit f(x) = 4",[-2,2],{domain:"R",wrong:"Eine Waagerechte trifft die Parabel an dieser Höhe zweimal. Prüfe auch das negative Gegenstück."}),
    choice("back","Welche Aussage stimmt?",{
      both:"±√y ist auf y ≥ 0 eine einzige Umkehrfunktion von f auf ℝ.",
      half:"Auf ℝ ist der Rückweg mehrdeutig. Für x ≥ 0 kehrt √y die Funktion um.",
      other:"Auf x ≤ 0 kehrt √y die Funktion um."
    },"half",{wrong:"Eine Funktion muss jedem erlaubten Wert genau ein Ergebnis zuordnen. Das Wurzelzeichen liefert die nichtnegative Lösung."})],
  validate:({height},r)=>{if(r.last.pending===-1&&height!==4)return "Deine Antworten stimmen. Zeige das Punktepaar noch mit der Waagerechten bei 4."},
  hint:"Ein Rückweg von 4 müsste gleichzeitig zu −2 und zu 2 führen. Welche Hälfte behält nur die nichtnegative Eingabe?",
  solution:"Die Gerade trifft (−2 | 4) und (2 | 4). Daher hat f auf ℝ keine eindeutige Umkehrfunktion. Beschränkt man f auf x ≥ 0, bleibt bei jeder Höhe y ≥ 0 genau x = √y übrig."
 }]},{
  title:"Zwei Wege auf dem Zahlenstrahl",question:"g(x) = |x − 1| misst den Abstand zur Eins. Welche Eingaben liefern drei? Trenne sie durch ein Semikolon. Wir lassen jetzt nur x ≤ 1 zu. Gib für jede Entfernung y ≥ 0 die zugehörige Position x als Term in y an.",
  paper:"linen",alt:"Graph der Betragsfunktion mit Spitze bei (1 | 0). Die Bedingung für den Rückweg ist x höchstens eins.",
  paint({ctx,p,model}){
    const h=plane([-4,6],[-1,5],[63,53,608,293]);
    coordinateWindow(ctx,p,h,{size:23});
    line(ctx,[h.point(-4,5),h.point(1,0),h.point(6,5)],p.mark,4.6);
    if(model.done){
      testLine(ctx,p,h,3,[-2,4]);
      line(ctx,[h.point(-4,5),h.point(1,0)],p.other,6);
    }
  },
  fields:[solutionSet("all","Alle x mit g(x) = 3 vor der Einschränkung",[-2,4],{domain:"R",wrong:"Gehe von eins drei Einheiten nach links und drei nach rechts."}),
    term("rule","Auf der linken Hälfte gilt x =","y","1-y",{wrong:"Ziehe die Entfernung von der Startposition eins ab. Teste mit y = 3."})],
  hint:"Links von eins ist x − 1 höchstens null. Deshalb ist |x − 1| dort gleich 1 − x.",
  solution:"Beide Positionen −2 und 4 haben Entfernung drei von eins. Auf x ≤ 1 gilt y = 1 − x. Die Umkehrfunktion liefert x = 1 − y und damit genau den linken Treffer −2 bei y = 3."});
