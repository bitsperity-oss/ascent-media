import { shortTest } from "../../shared/math/tasks/short-test.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { meanStrip } from "../../shared/math/models/primitive.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { meanRectangle } from "../../shared/math/view/accumulation.js";
import { integralLine,integral } from "../../shared/math/view/integral.js";
import { pow } from "../../shared/math/view/notation.js";

const g=plane([0,3],[0,4],[84,44,558,209]),f=schoolPolynomial("(x-1)^2");
shortTest({decoration:false,lead:"Für x ∈ ℝ ist F(x) = ∫₀ˣ t² dt die orientierte Fläche. Zeige direkt mit Streifen, dass F′(x) = x² ist. Nimm das Ergebnis des Hauptsatzes hier noch nicht vorweg.",
  steps:[proof({title:"Beide Richtungen absichern",tag:"Beweis",
    question:"Wähle die passenden Karten und ordne sie oder schreibe selbst. Die Begründung soll auch für ein negatives h und an x = 0 tragen.",
    cards:{
      finish:{text:"Wegen der Stetigkeit von t² streben beide Schranken für h → 0 gegen x². Der eingeschlossene Quotient strebt also gegen x². Das ist F′(x).",needs:["bound"]},
      endpoints:{text:"Die beiden Randhöhen x² und (x + h)² liefern immer die kleinste und die größte Höhe.",error:"Bei x = −1 und h = 2 sind die Randhöhen beide 1. Im Inneren ist die Höhe null. Die Abschätzung braucht alle Werte des Streifens."},
      sum:{text:"Sei h ≠ 0. Die Differenz F(x + h) − F(x) ist das orientierte Integral von t² von x bis x + h."},
      bound:{text:"Die mittlere Höhe liegt zwischen dem kleinsten und dem größten Wert von t² auf dem ganzen abgeschlossenen Streifen.",needs:["mean"]},
      divide:{text:"Setze h gleich null. Da die Fläche verschwindet, ist der Quotient gleich null.",error:"Der Nenner würde ebenfalls null. Für einen Grenzwert betrachten wir von null verschiedene Schritte."},
      mean:{text:"Division durch h ergibt die mittlere Höhe. Bei h < 0 drehen wir die Grenzen um und teilen das umgedrehte Integral durch −h > 0.",needs:["sum"]}
    },
    criteria:["Die Änderung ist ein orientiertes Streifenintegral. Ich teile nur für h ≠ 0.","Ich habe das Vorzeichen bei h < 0 und die Schranken auf dem ganzen Streifen begründet.","Ich leite aus der Stetigkeit den gemeinsamen Grenzwert x² und damit F′(x) ab."],
    hint:"Betrachte einen schmalen Streifen und teile durch seine gerichtete Breite. Beim Schritt nach links wechseln zwei Vorzeichen.",
    solution:"Für h ≠ 0 ist (F(x + h) − F(x))/h die mittlere Höhe von t² zwischen x und x + h. Bei h < 0 wechseln sowohl die Grenzen als auch der Nenner das Vorzeichen. Minimum und Maximum auf diesem Stück schließen den Quotienten ein. Weil t² stetig ist und der ganze Streifen auf x schrumpft, nähern sich beide x². Damit gilt F′(x) = x²."})]},
  {title:"Diesmal wandert die Untergrenze",
    question:"G(x) = ∫ₓ³ (t − 1)² dt. Bestimme auf dem Streifen von 0 bis 2 Minimum und Maximum des Integranden. Was passiert mit dem Streifen, wenn x nach rechts wandert? Gib G′(x) als Term an.",
    widget:reveal({paper:"meadow",duration:3.3,alt:"Der Integrand ist eine Parabel mit Tiefpunkt (1 | 0). Beide betrachteten Randhöhen sind 1.",
      explain:"Die mittlere Höhe eines schmalen Streifens nähert sich der Kurve. Im Integral von x bis 3 wird dieser Beitrag abgezogen.",
      paint({ctx,p,m,model}){
        const h=model.show?Number((2-1.95*m.range(.5,3)).toFixed(3)):2;
        coordinateWindow(ctx,p,g,{xTitle:"t",yTitle:"Höhe"});
        meanRectangle(ctx,p,g,f.value,meanStrip(f,[1],0,h),{bounds:model.show?1:0,average:model.show?1:0});
        integralLine(ctx,p,["G(x) =",integral("x",3,pow("(t − 1)",2),"t")],380,338,{size:31,height:105});
      }}),
    fields:[number("low","Kleinste Höhe",0,{wrong:"Liegt der tiefste Punkt im Inneren des Streifens?"}),
      number("high","Größte Höhe",1,{wrong:"Beide Endpunkte haben Abstand 1 zur Symmetrieachse."}),
      choice("part","Bei wachsendem x zwischen 0 und 2",{plus:"Ein weiterer positiver Streifen kommt hinzu.",zero:"Die Änderung ist überall null, weil die obere Grenze fest ist.",minus:"Der ganz links liegende Teil entfällt."},"minus",
        {wrong:"Vergleiche das Integral von 0 bis 3 mit dem Integral von 2 bis 3."}),
      term("rate","G′(x)","x","-(x-1)^2",{wrong:"Beim Tausch der beiden Grenzen entsteht ein Minuszeichen. Leite erst nach dem Tausch ab."})],
    hint:"Schreibe G(x) als das Negative des Integrals von 3 bis x. Kontrolliere das Vorzeichen bei x = 0.",
    solution:"Die kleinste Höhe ist 0 bei t = 1, die größte 1 an beiden Rändern. Wenn die linke Grenze steigt, entfällt ein Beitrag. G(x) = −∫₃ˣ (t − 1)² dt ergibt G′(x) = −(x − 1)². Bei x = 1 ist die Steigung null."});
