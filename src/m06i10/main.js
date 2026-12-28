import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number } from "../../shared/math/tasks/answer.js";
import { piTerm } from "../../shared/math/tasks/pi.js";
import { writtenDecimal } from "../../shared/math/tasks/written-decimal.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { gardenPlans } from "../../shared/math/scenes/garden-plans.js";

const {round,bed}=gardenPlans(882);
function fence(a,d,side){
  const b=bed(a,d,side),piece=b.radius+"π";
  const length=b.perimeter.toFixed(2).replace(".",",");
  const caption="Rechteck von "+a+" m Länge und "+d+" m Breite. An der "+(b.left?"linken":"rechten")+" kurzen Seite sitzt außen ein Halbkreis. Der Durchmesser ist gestrichelt.";
  const after="Der Außenrand enthält drei gerade Stücke von zusammen "+b.straight+" m und den Bogen mit "+piece+" m. Zusammen sind das etwa "+length+" m.";
  const sketch=round(b,"walk",caption,after,{requireAnswer:true,
    start:"Wie lang ist der gesamte äußere Rand?",finish:b.straight+" m + "+piece+" m ≈ "+length+" m"});
  return {widget:reveal(sketch),fields:[
    number("straight","Gerade Stücke zusammen",b.straight,{unit:"m",
      wrong:v=>Number(v)===2*(a+d)?"Eine der vier Rechteckseiten trennt die beiden Teile des Beets. Zählt sie zum Zaun?":"Folge mit dem Finger nur den geraden Seiten des äußeren Randes."}),
    piTerm("arc","Bogenlänge mit π oder pi",piece,{unit:"m",
      wrong:"Der Bogen ist ein halber Kreisumfang. Benutze den Durchmesser für den vollen Umfang und halbiere."}),
    writtenDecimal("all","Ganzer Zaun in Metern",length,{unit:"m",places:2,
      wrong:"Addiere das gerade Stück und den Bogen. Verwende genügend Stellen für π und runde erst am Ende auf Hundertstel."})
  ]};
}
shortTest({decoration:false,steps:[
  {title:"Das runde Ende rechts",
    question:"Ein 5 m langes und 4 m breites Rechteck endet rechts in einem angesetzten Halbkreis. Wie lang ist der äußere Rand? Nutze π oder 3,14159 für die Rechnung. Runde die Gesamtlänge auf Zentimeter.",
    ...fence(5,4,"right"),
    hint:"Fahre außen entlang. Wo verläuft der Durchmesser? Wie viel von einem vollen Kreis brauchst du?",
    solution:"Oben, links und unten liegen 5 m + 4 m + 5 m = 14 m. Rechts folgt der halbe Umfang mit 4π m : 2 = 2π m. Der Rand misst 14 m + 2π m, rund 20,28 m. Wenn du zentimetergenau bestellst, reichen 20,28 m knapp nicht. Schon ohne Verschnitt brauchst du 20,29 m."}
]},{
  title:"Die Rundung wechselt die Seite",
  question:"Am 7 m langen und 6 m breiten Rechteck sitzt der Halbkreis links. Berechne die Zaunlänge. Gib den Bogen genau mit π an. Runde den ganzen Rand mit π oder 3,14159 auf Zentimeter.",
  ...fence(7,6,"left"),
  hint:"Ein Halbkreis ersetzt eine der kurzen Seiten. Miss den geraden und den gebogenen Teil getrennt.",
  solution:"Die geraden Seiten messen 7 m + 6 m + 7 m = 20 m. Der Radius beträgt 3 m, der Bogen misst 3π m. Insgesamt sind es rund 29,42 m. Auf volle Zentimeter aufgerundet bräuchtest du ohne Verschnitt 29,43 m."
});
