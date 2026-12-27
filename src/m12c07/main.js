import { shortTest } from "../../shared/math/tasks/short-test.js";
import { choice,term } from "../../shared/math/tasks/answer.js";
import { equation } from "../../shared/math/tasks/equation.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { interpolatePolynomial } from "../../shared/math/models/interpolation.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { slopeLine } from "../../shared/math/view/rates.js";
import { line,dot } from "../../shared/math/view/draw.js";
import { parabola } from "../../shared/math/view/parabola.js";

function reconstruction(left,right,at,explain){
  const grid=plane([-2,4],[-3,6],[91,35,564,315]);
  const points=[left,right].map(([x,y])=>({x,y}));
  const answer=interpolatePolynomial(2,[...points,{x:at[0],y:4,order:1}]);
  return sealed({alt:"Zwei Markierungen im Felsprofil und die Tangente an einer der beiden Stellen.",explain,
    checkLabel:"Kurve prüfen",duration:2.6,paper:"tide",
    paint({ctx,p,m,model}){
      coordinateWindow(ctx,p,grid);
      slopeLine(ctx,p,grid,at,4,{ink:p.other,dash:[8,5]});
      if(model.open){
        const x=at[0],k=m.range(0,2.4);
        parabola(ctx,p,grid,answer.polynomial,{left:x+(grid.x0-x)*k,right:x+(grid.x1-x)*k});
      }
      for(const q of [left,right]){
        line(ctx,[grid.point(q[0],0),grid.point(...q),grid.point(0,q[1])],p.ink+"8a",2,[5,6]);
        dot(ctx,...grid.point(...q),9,p.glow,p.ink,2.5);
      }
    }});
}
const symbols=["a","b","c"];
shortTest({lead:"Von einem Profil sind zwei Punkte und eine Steigung bekannt. Setze f(x) = ax² + bx + c mit a ≠ 0 an. Verwende für die Gleichung a, b, c und für den Funktionsterm x.",
  decoration:false,steps:[{title:"Zwei Punkte gleicher Höhe",question:"Gesucht ist f mit f(0) = 1, f(2) = 1 und f′(2) = 4. Übersetze nur die letzte Angabe in eine Gleichung. Bestimme dann f und begründe, warum die Lösung eindeutig ist.",
    ...reconstruction([0,1],[2,1],[2,1],"Die Parabel hat den Tiefpunkt (1 | −1) und berührt die gegebene Gerade bei (2 | 1)."),
    fields:[equation("row","Gleichung aus f′(2) = 4","4a+b=4",{symbols,
      wrong:"Die 4 beschreibt eine Steigung. Setze 2 in 2ax + b ein. Die Konstante c fällt beim Ableiten weg."}),
      term("result","f(x)","x","2x²-4x+1",{wrong:"Prüfe zuerst f(0). Wegen f(2) = f(0) muss außerdem 4a + 2b verschwinden. Beachte die Steigung bei 2."}),
      choice("rank","Warum eindeutig?",{count:"Drei Angaben reichen immer für drei Unbekannte.",axis:"Zwei gleich hohe Punkte legen schon die ganze Parabel fest.",pivots:"c ist fest. 2a + b = 0 und die Steigungsbedingung liefern beim Subtrahieren einen von null verschiedenen Faktor vor a."},"pivots",
        {wrong:"Mehrere Angaben können voneinander abhängen. Prüfe, welche Unbekannte jede Zeile zusätzlich festlegt."})],
    hint:"Es gilt c = 1 und wegen 4a + 2b + 1 = 1 auch 2a + b = 0. Vergleiche mit der Zeile aus der Steigung.",
    solution:"f′(x) = 2ax + b, also 4a + b = 4. Davon 2a + b = 0 abziehen ergibt 2a = 4. Eindeutig folgen a = 2, b = −4 und c = 1. Für f(x) = 2x² − 4x + 1 sind die beiden Höhen 1 und f′(2) = 8 − 4 = 4."}]},
  {title:"Die Tangente wandert nach links",question:"Diesmal gilt g(x) = ax² + bx + c, g(−1) = 0, g(1) = 4 und g′(−1) = 4. Gib die Gleichung für die Steigung in a, b, c und danach g als Term in x an.",
    ...reconstruction([-1,0],[1,4],[-1,0],"Die nach unten geöffnete Parabel steigt bei (−1 | 0) mit Steigung vier. Bei (1 | 4) sitzt ihr Scheitel."),
    fields:[equation("second","Gleichung aus g′(−1) = 4","-2a+b=4",{symbols,
      wrong:"Der neue Berührpunkt hat die erste Koordinate −1. Verwende sie mit Vorzeichen in der Ableitung."}),
      term("curve","g(x)","x","-x²+2x+3",{wrong:"Subtrahiere die beiden Höhengleichungen voneinander. Du erhältst 2b = 4. Bestimme a mit der Steigung und danach c mit einem Punkt."})],
    hint:"Die Werte bei −1 und 1 unterscheiden sich nur im linearen Term. Ziehe a − b + c = 0 von a + b + c = 4 ab.",
    solution:"2b = 4 ergibt b = 2. Aus −2a + b = 4 folgt a = −1, dann c = 3. Also g(x) = −x² + 2x + 3. Die Werte 0 und 4 stimmen. Mit g′(x) = −2x + 2 ist g′(−1) = 4."});
