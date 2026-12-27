import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { piTerm } from "../../shared/math/tasks/pi.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { hornStage } from "../../shared/math/scenes/horn.js";
import { integralLine,integral } from "../../shared/math/view/integral.js";
import { notation,pow,frac,parens } from "../../shared/math/view/notation.js";
import { label,box,group } from "../../shared/math/view/draw.js";

const horn=hornStage();
shortTest({lead:"Die Fläche zwischen dem Profil r(x) = 1/x und der x-Achse ab x = 1 rotiert um die x-Achse. Alle Angaben gelten in einem einheitlichen Längenmaß.",
  decoration:false,steps:[{title:"Welche Größe wächst über alle Grenzen?",
    question:"Berechne die Querschnittsfläche bei x = 3. Schreibe für R ≥ 1 das Volumen bis R in der Form V(R) = π · Z(R)/R. Gib den Zähler und den Grenzwert des Volumens an. Unterscheide davon die ebene Fläche.",
    widget:reveal({alt:"Ein Trichter mit dem Profil 1/x ab x = 1. Markiert ist der Schnitt bei x = 3.",duration:2.9,paper:"night",
      explain:"Die Kreisfläche beim Schnitt ist π mal das Quadrat des Radius. Rechts vom Schnitt setzt sich der Körper fort.",
      paint({ctx,p,m,model}){
        horn(ctx,p,0,{x:3,open:!model.show,cut:model.show,pitch:-.42});
        box(ctx,334,272,383,95,"#061927db",19);
        if(model.show)group(ctx,{opacity:m.range(0,1.3)},()=>notation(ctx,p,["A(x) = π",pow(parens(frac(1,"x")),2)],526,318,{size:35,height:76}));
        else label(ctx,"x = 3   ·   A(3) = ?",526,318,{size:31,color:p.ink});
      }}),
    fields:[piTerm("a","A(3)","π/9",{wrong:"Welcher Radius gehört zur dritten Stelle? Wo geht er in der Kreisformel ein?"}),
      term("z","Z(R)","R","R-1",{wrong:"Integriere A(x)/π. Setze beide Grenzen ein und bringe die Differenz auf den Nenner R."}),
      piTerm("v","Gesamtvolumen","π",{wrong:"Betrachte den Grenzwert des gesamten Bruchs. Der Faktor π bleibt erhalten."}),
      choice("test","Vergleich mit der ebenen Fläche",{same:"Beide Gesamtwerte sind endlich, denn der Radius geht gegen null.",
        flat:"Die ebene Fläche wächst wie ln R ohne Schranke. Das Volumen hat wegen des quadrierten Radius einen endlichen Grenzwert.",
        infinite:"Der unendliche Weg macht beide Gesamtwerte unendlich."},"flat",
        {wrong:"Vergleiche die Stammfunktionen von 1/x und von 1/x². Wie ändert der Faktor π das Grenzverhalten?"})],
    hint:"Der Abstand zur Achse ist der Radius. Für das Volumen summierst du Kreisflächen mal Dicke. Was ist eine Stammfunktion von x hoch minus zwei?",
    solution:"A(x) = π/x², also A(3) = π/9. Aus der Stammfunktion −π/x folgt V(R) = π(1 − 1/R) = π(R − 1)/R. Der Grenzwert ist π. Die ebene Fläche hingegen ist ln R und wächst unbegrenzt."}]},
  {title:"Andere Öffnung, neuer Start",
    question:"Ein zweiter Körper entsteht durch Rotation des Bereichs von der x-Achse bis r(x) = 2/x, diesmal erst ab x = 2. Bestimme das Gesamtvolumen und den Rest hinter x = 8. Bei welcher kleinsten ganzen Grenze R sind mehr als 95 % des Volumens erreicht?",
    paper:"meadow",alt:"Das Profil ist 2/x, der erste Querschnitt liegt bei 2. Das Restvolumen ab R soll weniger als fünf Prozent des Gesamtvolumens ausmachen.",
    paint({ctx,p}){
      notation(ctx,p,["r(x) =",frac(2,"x"),"    x ≥ 2"],380,79,{size:43,ink:p.mark});
      integralLine(ctx,p,["V(R) =",integral(2,"R","A(x)")],380,217,{size:43});
      label(ctx,"V(R) > 0,95 · Gesamtvolumen",380,350,{color:p.other,size:30});
    },
    fields:[piTerm("limit","Gesamtvolumen","2π",{wrong:"Quadriere auch den Faktor zwei. An der unteren Grenze ist x gleich zwei."}),
      piTerm("tail","Rest ab x = 8","π/2",{wrong:"Integriere den Querschnitt erst ab acht und lass die obere Grenze wachsen."}),
      number("n","Kleinste ganze Grenze R",41,{wrong:"Bei exakt 95 % ist die Forderung noch nicht erfüllt. Vergleiche das Restvolumen mit 5 % des ganzen Körpers."})],
    hint:"Die Stammfunktion ist −4π/x. Der Rest ab R ist also 4π/R. Teile ihn durch das Volumen ab der neuen Startstelle.",
    solution:"Ab x = 2 ist das Volumen 4π/2 = 2π. Ab 8 bleiben 4π/8 = π/2. Der relative Rest ist 2/R. Aus 2/R < 0,05 folgt R > 40. Die erste ganze Grenze ist 41."});
