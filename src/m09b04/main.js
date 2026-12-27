import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { illustrated } from "../../shared/math/tasks/illustrated.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { ramp,slopeTriangle } from "../../shared/math/view/trig.js";
import { label,line,box } from "../../shared/math/view/draw.js";
const frame=ramp(74,303,7,5,49);
const alt="Rechtwinkliges Dreieck. Hypotenuse c, Kathete a gegenüber α, Kathete b gegenüber β. Die Winkel α und β sind spitz.";
function draw(top,rows){
  return {alt,paper:top?"tide":"linen",paint({ctx,p}){
    slopeTriangle(ctx,p,frame,{top,base:"b",side:"c",height:"a",size:32,otherAngle:top?"α":"β"});
    for(const [i,t] of rows.entries()){
      const y=194+(i-(rows.length-1)/2)*84;
      if(i+1===rows.length)box(ctx,477,y-34,263,68,p.glow,11);
      label(ctx,t,608,y,{size:31,max:235,face:"Fraunces",color:p.ink});
    }
    line(ctx,[[475,47],[740,47]],p.ink,1.8);
  }};
}
function term(id,label,expected,wrong){
  return expression(id,label,expected,{symbols:["a","b","c"],nonzero:["a","b","c"],wrong});
}
exercise({decoration:false,lead:"Drei positive Seitenlängen a, b und c. Der rechte Winkel liegt gegenüber c. Wie weit kommen wir ganz ohne Messwerte?",
 steps:[
  {...draw(false,["a² + b² = c²","c > 0","÷ c²"]),tag:"Teilen",title:"Pythagoras in einer neuen Einheit",
   question:"Verwende a, b und c. Schreibe sin² α und cos² α als Brüche. Die Hochzahl bedeutet hier das Quadrat des jeweiligen Funktionswerts. Welche Zahl steht nach der Division von c² durch c² rechts?",
   fields:[term("s","(sin α)²","(a/c)^2","Quadriere den ganzen Quotienten aus der Gegenkathete a und der Hypotenuse c."),
    term("c","(cos α)²","b²/c²","Die Kathete b liegt an α an. Quadriere Zähler und Nenner."),
    term("rhs","Rechte Seite nach der Division","1","Jede positive Zahl geteilt durch sich selbst ergibt dieselbe feste Zahl.")],
   hint:"Teile a², b² und c² einzeln durch c². Der Bruch a²/c² ist dasselbe wie (a/c)².",
   solution:"a²/c² + b²/c² = c²/c². Also gilt sin² α + cos² α = 1. Wir dürfen teilen, weil c die Länge einer echten Dreiecksseite ist."},
  {...draw(false,["sin α = a/c","cos α = b/c","sin α / cos α"]),tag:"Quotient",title:"Der gemeinsame Nenner verschwindet",
   question:"Dividiere den Sinus durch den Kosinus. Trage erst den Kehrwert des Kosinus und dann den vereinfachten Quotienten in a und b ein.",
   fields:[term("inv","1 / cos α","c/b","Vertausche Zähler und Nenner des Kosinus."),
    term("tan","sin α / cos α","a/b","Multipliziere a/c mit dem Kehrwert des zweiten Bruchs. Der Faktor c kürzt sich."),
    choice("domain","Warum ist die Division erlaubt?",{unit:"Weil c gleich eins sein muss.",positive:"Weil b und c positiv sind, ist auch b/c positiv.",angle:"Weil der Kosinus nie null werden kann."},"positive",{wrong:"Wir verwenden ein echtes rechtwinkliges Dreieck mit spitzem α. Was folgt daraus für b und c?"})],
   hint:"Die Division durch b/c entspricht der Multiplikation mit c/b, wenn b und c beide von null verschieden sind.",
   solution:"(a/c) / (b/c) = (a/c) · (c/b) = a/b. Die Gegenkathete durch die Ankathete ergibt tan α. Also tan α = sin α / cos α."},
  illustrated(proof({tag:"Beweis",title:"Zwei Namen für denselben Bruch",
    question:"Beweise im selben Dreieck sin(90° − α) = cos α. Verbinde die Winkelsumme und die beiden Seitenverhältnisse.",
    cards:{
      finish:{text:"Somit ist sin(90° − α) = sin β = b/c = cos α.",needs:["beta","sin","cos"]},
      sin:{text:"Gegenüber β liegt b, also sin β = b/c."},
      swap:{text:"Beim Wechsel von α zu β wird die Seite a zur Hypotenuse.",error:"Die Hypotenuse bleibt gegenüber dem rechten Winkel. Nur die beiden Katheten tauschen ihre Rollen."},
      beta:{text:"Daraus folgt β = 90° − α.",needs:["sum"]},
      cos:{text:"Die anliegende Kathete zu α ist b. Also cos α = b/c."},
      sum:{text:"Wegen der Winkelsumme gilt α + β + 90° = 180°."}},
    hint:"Du kannst die beiden Brüche unabhängig voneinander bestimmen. Für die Gleichung der Winkel brauchst du zusätzlich die Winkelsumme.",
    criteria:["Ich leite β = 90° − α aus der Winkelsumme her.","Ich begründe beide Quotienten mit der Lage von b und c.","Ich setze β in die behauptete Gleichung ein."],
    solution:"Aus α + β + 90° = 180° folgt β = 90° − α. Die Seite b liegt β gegenüber und an α an. Für beide Brüche ist c die Hypotenuse. Damit ist sin(90° − α) = sin β = b/c = cos α."}),draw(true,["α + β + 90°","= 180°","sin β = ?"]))],
 ending:"Die drei Aussagen gelten für jedes rechtwinklige Dreieck mit spitzem α. Die erste vergleicht Flächen, die zweite kürzt den Maßstab, die dritte wechselt den Blickwinkel."});
