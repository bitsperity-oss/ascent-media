import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { exponential } from "../../shared/math/models/exp.js";
import { exponentialRate } from "../../shared/math/models/exponential-rate.js";
import { logLake } from "../../shared/math/scenes/log-lake.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { chainView } from "../../shared/math/view/chain.js";
import { chain } from "../../shared/math/models/chain.js";
import { pow } from "../../shared/math/view/notation.js";

const f=exponential(1,Math.E),lake=logLake(f),rate=exponentialRate(Math.E);
const inverse={value:Math.log,slope:rate.inverseSlope,domain:x=>x>0};
exercise({lead:"Betrachte den Weg x → ln x → exp(ln x). Im Spiegelbild haben wir mit Sekanten bereits gezeigt, dass die Umkehrfunktion an jeder positiven Stelle differenzierbar ist.",decoration:false,
  steps:[{tag:"Voraussetzung",title:"Was dürfen wir annehmen?",question:"Für welche Eingaben liefert der ganze Weg wieder die Eingabe? Was würde fehlen, wenn wir nur die Umkehrbeziehung kennten und direkt die Kettenregel anwenden wollten?",
    paper:"night",alt:"Am See spiegeln sich Exponentialkurve und Logarithmus an der Diagonalen.",
    paint({ctx,p}){lake(ctx,p,0,{at:0,axis:0});},
    fields:[choice("where","Definitionsbereich",{all:"Für alle reellen x",pos:"Genau für x > 0",zero:"Für alle x ≠ 0"},"pos",{wrong:"Der erste Schritt ist ein reeller Logarithmus. Welche Werte nimmt die Exponentialfunktion überhaupt an?"}),
      choice("claim","Lücke im Beweis",{outer:"Die äußere Funktion müsste linear sein.",none:"Jede Umkehrung einer differenzierbaren Funktion ist automatisch differenzierbar.",inside:"Die Differenzierbarkeit der inneren Funktion ln muss begründet sein."},"inside",{wrong:"Denke an die Umkehrung von x³ bei null. Die Ableitung der ursprünglichen Funktion kann dort verschwinden."})],
    hint:"exp hat überall eine positive Ableitung. Die Kehrwerte der Sekantensteigungen aus 12A haben deshalb endliche Grenzwerte.",
    solution:"Für x > 0 ist exp(ln x) = x. Um die Kettenregel anwenden zu dürfen, brauchen wir die Differenzierbarkeit beider Funktionen. Für ln ist sie durch den Sekantenbeweis gesichert. Umkehrbarkeit allein reicht nicht aus."},
    proof({tag:"Beweis",title:"Beide Seiten ableiten",question:"Leite die Identität auf ihrem ganzen Definitionsbereich ab. Stelle anschließend die Ableitung von ln allein. Benutze die Karten oder formuliere deinen eigenen Weg.",
      cards:{
        substitute:{text:"Ersetze exp(ln x) durch x. Es bleibt x · (ln x)′ = 1.",needs:["chain"]},
        constant:{text:"Die Ableitung der rechten Seite ist null, weil die Eingabe unverändert zurückkommt.",error:"Die Identität ist keine konstante Funktion. Ihre Steigung ist eins."},
        start:{text:"Für x > 0 gilt exp(ln x) = x. Beide beteiligten Funktionen sind dort beziehungsweise am Zwischenwert differenzierbar."},
        omit:{text:"Leite nur exp ab. Dann folgt exp(ln x) = 1.",error:"Das Argument ln x verändert sich selbst. Sein lokaler Faktor fehlt."},
        last:{text:"Division durch das positive x liefert (ln x)′ = 1/x.",needs:["substitute"]},
        chain:{text:"Mit exp′ = exp liefert die Kettenregel exp(ln x) · (ln x)′ = 1.",needs:["start"]}
      },
      criteria:["Ich habe x > 0 und die Differenzierbarkeit beider Funktionen genannt.","Auf der linken Seite kommt die innere Ableitung vor. Rechts erhalte ich eins.","Ich habe die Umkehrbeziehung eingesetzt und die Division durch x begründet."],
      hint:"Die rechte Seite ist x. Auf der linken Seite wird erst ln x ausgewertet, dann exp.",
      solution:"Sei x > 0. Beide Funktionen sind an den benutzten Stellen differenzierbar. Aus exp(ln x) = x folgt mit der Kettenregel exp(ln x) · (ln x)′ = 1. Der erste Faktor ist x, also gilt wegen x ≠ 0 die Behauptung (ln x)′ = 1/x."}),
    {tag:"Probe",title:"Ein Viertel hinein, ein Viertel heraus",question:"Gib die Ableitung von ln x als Term an. Setze x = 1/4 ein und bestimme beide lokalen Steigungen. Achte darauf, an welcher Stelle die äußere Ableitung steht.",
      widget:reveal({paper:"tide",duration:3,alt:"Der Weg führt von einem Viertel über dessen Logarithmus zurück zum Ausgangswert.",
        explain:"Die lokalen Änderungsfaktoren vier und ein Viertel ergeben das Produkt eins.",
        paint({ctx,p,m,model}){
          chainView(ctx,p,chain([inverse,rate],.25),{names:["x","u","y"],actions:["ln","exp"],factors:["1/x",pow("e","u")],
            rates:i=>model.show?m.range(.1+1.1*i,.8+1.1*i):0,summary:model.show?m.range(2,2.8):0});
        }}),
      fields:[expression("slope","(ln x)′","1/x",{symbols:["x"],nonzero:["x"],wrong:"Welcher Faktor ergibt mit x multipliziert genau eins?"}),
        number("first","Steigung von ln bei 1/4",4,{wrong:"Teile 1 durch 1/4."}),
        number("next","Steigung von exp bei ln(1/4)","1/4",{wrong:"Die äußere Ableitung ist exp am Zwischenwert, also exp(ln(1/4))."})],
      hint:"Die innere Steigung allein darf groß sein. Für den Gesamtweg muss das Produkt der Steigungen eins sein.",
      solution:"Die Ableitung ist 1/x. Bei 1/4 hat ln die Steigung 4. An der Stelle ln(1/4) hat exp die Steigung exp(ln(1/4)) = 1/4. Ihr Produkt ist eins, genau wie die Steigung der Identität."}
  ]});
