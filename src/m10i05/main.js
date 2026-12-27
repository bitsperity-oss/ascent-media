import { shortTest } from "../../shared/math/tasks/short-test.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { bee } from "../../shared/math/material/bee.js";
import { verge } from "../../shared/math/scenes/verge.js";
import { causes } from "../../shared/math/view/causal.js";
import { label } from "../../shared/math/view/draw.js";
import { chart } from "../../shared/math/view/chart.js";
import { scatter } from "../../shared/math/view/scatter.js";
import { plane } from "../../shared/math/models/plane.js";

const field=verge();
shortTest({decoration:false,
  lead:"Im Frühjahr sehen wir an sonnigen Tagen mehr Bienen auf einer Wiese. Zugleich zählen wir mehr offene Blüten.",
  steps:[{title:"Mehr Bienen, mehr Blüten",question:"Ist bewiesen, dass zusätzliche Bienen die Zahl offener Blüten erhöhen? Benenne einen möglichen gemeinsamen Einfluss und einen aussagekräftigeren Vergleich.",
    paper:"meadow",alt:"Bienen auf einer Wiese. Nach der Prüfung zeigt ein Pfeildiagramm eine mögliche gemeinsame Ursache.",
    paint({ctx,p,model}){
      if(model.done)causes(ctx,p,["Bienen","offene Blüten"],{common:"Sonnenlicht"});
      else{
        field(ctx);
        for(const [x,y,a] of [[244,118,.2],[342,92,1.3],[445,156,-2.5],[517,84,1.9]])
          bee(ctx,x,y,23,{angle:a,flight:.8});
      }
    },
    fields:[choice("proof","Aussage",{yes:"Ja, wenn der Zusammenhang stark genug ist.",open:"Nein. Die Daten lassen auch andere Wirkungsrichtungen oder gemeinsame Ursachen zu.",never:"Nein. Ein kausaler Einfluss ist damit ausgeschlossen."},"open",{wrong:"Auch mehr Blüten könnten mehr Bienen anlocken. Ein beobachteter Trend legt die Wirkungsrichtung nicht fest."}),
      choice("other","Was könnte beides beeinflussen?",{sun:"Licht und Jahreszeit",order:"Die Reihenfolge der Spalten im Heft",units:"Die Einheit der Zeitachse"},"sun",{wrong:"Gesucht ist ein Einfluss auf Pflanzen und Tiere, unabhängig von der Darstellung."}),
      choice("test","Vergleich",{count:"Nur an sonnigen Tagen weiterzählen und die größte Zahl auswählen.",control:"Bienen gezielt zu vergleichbaren Pflanzen zulassen oder fernhalten. Die Gruppen auslosen und danach die offenen Blüten zählen.",sides:"Am sonnigen Weg Zugang erlauben und am dunklen Hang verhindern."},"control",{wrong:"Trenne den Zugang vom Standort und halte die übrigen Bedingungen vergleichbar."})],
    hint:"Welche Tagesbedingungen verändern gleichzeitig die Aktivität der Tiere und den Zustand der Pflanzen? Was müsste man für die Behauptung wirklich verändern?",
    solution:"Der Befund ist eine Korrelation. Licht oder Jahreszeit können beide Größen verändern. Auch umgekehrt könnten Blüten Bienen anlocken. Ein Versuch müsste den Bienenzugang gezielt und zufällig zuteilen, sonstige Bedingungen angleichen und den zeitlichen Verlauf der Blütenzahl vergleichen."}]},
  {title:"Besucher und Bewässerung",question:"An Tagen mit vielen Parkgästen wird mehr Wasser zum Gießen verbraucht. Im Streudiagramm steht jeder Punkt für einen Tag. Welcher Schluss ist zulässig und welche Zusatzinformation würde helfen?",
    paper:"tide",alt:"Wertepaare aus Gästezahl und Gießwasser in Litern. 20 und 100, 40 und 150, 60 und 130, 80 und 240, 100 und 250.",
    paint({ctx,p,model}){
      if(model.done){
        causes(ctx,p,["Gäste","Gießwasser"],{common:"Wärme"});
        label(ctx,"Eine mögliche Erklärung",380,363,{size:25,color:p.ink});
        return;
      }
      const g=plane([0,120],[0,300],[96,57,598,256]);
      chart(ctx,p,g,{dx:20,dy:50,xTitle:"Gäste",yTitle:"Gießwasser in l"});
      scatter(ctx,p,g,[[20,100],[40,150],[60,130],[80,240],[100,250]]);
    },
    fields:[choice("claim","Befund",{up:"Positiver Trend, die Richtung einer Wirkung bleibt offen.",flat:"Kein Zusammenhang, weil ein Paar aus dem Trend fällt.",effect:"Die Gäste verursachen den zusätzlichen Gießbedarf."},"up",{wrong:"Beurteile die ganze Punktwolke und trenne einen Trend von einer Wirkung."}),
      choice("check","Nächste Prüfung",{sort:"Beide Spalten getrennt sortieren.",litres:"Wasser in m³ statt in Litern darstellen.",heat:"Temperatur und Niederschlag erfassen und ähnliche Wettertage vergleichen."},"heat",{wrong:"Welche fehlenden Bedingungen könnten sowohl die Besucherzahl als auch den Wasserbedarf verändern?"})],
    hint:"Ein warmer, trockener Tag könnte Gäste anziehen und die Pflanzen zugleich mehr Wasser brauchen lassen.",
    solution:"Der Trend ist positiv. Wärme und fehlender Regen sind als gemeinsame Einflüsse denkbar. Tage mit ähnlichem Wetter zu vergleichen hilft bei der Prüfung. Auch dann können weitere Einflüsse offenbleiben."});
