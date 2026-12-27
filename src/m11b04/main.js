import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { polynomial } from "../../shared/math/core/expression.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { seamGraph } from "../../shared/math/view/seam.js";
import { seam } from "../../shared/math/models/seam.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { label,line } from "../../shared/math/view/draw.js";
import { notation,frac } from "../../shared/math/view/notation.js";

const g=plane([-3,3],[-2.5,2.5],[71,43,614,255]);
function candidate(v){
  try{
    const c=polynomial(v.c??"")[0];
    return c.n>=-2n*c.d&&c.n<=2n*c.d?c:null;
  }catch{return null;}
}
function distance(id,name,y){
  return number(id,name,null,{check(text,v){
    const c=candidate(v);
    if(!c)return "Lege zuerst deinen Testwert fest.";
    const d=c.sub(y);
    return polynomial(text)[0].equals(d.n<0n?d.mul(-1):d)||"Berechne den Betrag von c − ("+y+"). Eine Entfernung hat kein Minuszeichen.";
  }});
}
exercise({decoration:false,
  lead:"Links von null hat f konstant den Wert −1. Rechts von null hat f konstant den Wert 1. Für null ist noch kein Wert festgelegt. Eine Schülerin schlägt vor, die Lücke mit einem einzigen Punkt zu schließen.",
  steps:[{tag:"Eigener Versuch",title:"Ein Punkt zwischen zwei Höhen",question:"Wähle für den Versuch f(0) = c zwischen −2 und 2 einschließlich. Welche beiden Abstände hat dein Punkt zu den Grenzhöhen? Ist damit Stetigkeit erreicht?",
    widget:reveal({paper:"tide",duration:3.6,alt:"Zwei waagerechte Äste bei −1 und 1, beide bei x = 0 offen.",
      explain:"Die Äste nähern sich verschiedenen Höhen. Mindestens eine Grenzhöhe ist vom gewählten Punkt mindestens eine Einheit entfernt.",
      paint({ctx,p,m,model}){
        const c=model.show?candidate(model.values)?.number():undefined;
        const f=seam(0,{left:()=>-1,right:()=>1,at:c});
        coordinateWindow(ctx,p,g);
        seamGraph(ctx,p,g,f,{distance:model.show?2.45-2.27*m.range(0,3.3):null});
        if(c!==undefined)for(const y of [-1,1]){
          const x=g.x(0)+26*y,a=g.y(c),b=g.y(y);
          line(ctx,[[x-7,a],[x,a],[x,b],[x-7,b]],p.ink,2.5);
        }
        label(ctx,c===undefined?"f(0) = ?":"Beide Abstände gleichzeitig null?",380,364,{size:31,color:p.ink});
      }}),
    fields:[number("c","Dein Wert c",null,{check:text=>!!candidate({c:text})||"Bleibe für die Zeichnung im Intervall [−2, 2]."}),
      distance("d","Abstand zur linken Höhe",-1),distance("e","Abstand zur rechten Höhe",1),
      choice("trial","Für dein c",{yes:"Stetig, weil eine Höhe an der Stelle vorhanden ist.",no:"Unstetig, weil mindestens eine Seite eine andere Grenzhöhe hat."},"no",{wrong:"Eine Definition schließt die Lücke im Definitionsbereich. Sind auch die benachbarten Höhen passend?"})],
    hint:"Versuche c = 0 oder c = 1. Ein Abstand ist der Betrag der Differenz, also links |c + 1| und rechts |c − 1|.",
    solution:"Für c = 0 wären beide Abstände 1. Bei c = 1 wären sie 2 und 0. Dein Zahlenpaar prüft deine Wahl. Wir brauchen noch einen Grund, der alle reellen c erfasst."},
  {tag:"Alle Werte",title:"Widerlege den Vorschlag für jedes c",question:"Nähere dich mit x = −1/n und x = 1/n der Null. Welche Grenzwerte der Funktionswerte ergeben sich? Begründe, warum auch ein Wert außerhalb des Bildes nichts ändern würde.",
    alt:"Die Eingaben −1/n und 1/n nähern sich der Null von verschiedenen Seiten.",paper:"linen",
    paint({ctx,p}){
      notation(ctx,p,["−",frac(1,"n"),"→ 0 ←",frac(1,"n")],380,140,{size:57});
      notation(ctx,p,["n = 1, 2, 3, …"],380,274,{size:37,ink:p.other});
    },
    fields:[number("minus","Grenzwert von f(−1/n)",-1,{wrong:"Die Eingaben sind stets negativ. Welche Regel gilt dort?"}),
      number("plus","Grenzwert von f(1/n)",1,{wrong:"Die Eingaben nähern sich null, die Funktionswerte bleiben konstant."}),
      choice("why","Allgemeine Begründung",{
        both:"Stetigkeit verlangte c = −1 und zugleich c = 1. Beides kann keine Zahl leisten.",
        zero:"Das Mittel der beiden Grenzwerte ist 0. Darum muss c gleich 0 sein.",
        domain:"Sobald f überall definiert ist, folgt die Stetigkeit automatisch."},"both",{wrong:"Für Stetigkeit müssen beide Annäherungen denselben Funktionswert liefern."})],
    hint:"Kein Glied einer dieser beiden Eingabefolgen trifft die Stelle null. Kann die Wahl von c eine der Folgen von Funktionswerten ändern?",
    solution:"Die Folgen der Funktionswerte sind konstant −1 und 1. Wäre f in null stetig, müssten beide gegen f(0) streben. Das ist unmöglich. Selbst im günstigsten Fall bleibt mindestens ein Abstand ≥ 1, denn die Grenzhöhen sind zwei Einheiten voneinander entfernt."}
  ]
});
