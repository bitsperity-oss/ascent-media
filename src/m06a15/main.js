import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,writing } from "../../shared/math/tasks/answer.js";
import { numeral } from "../../shared/math/tasks/numeral.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { letterDesk } from "../../shared/math/material/letter.js";
import { cargoCrossings } from "../../shared/math/models/cargo-crossings.js";
import { cableFerry } from "../../shared/math/scenes/cable-ferry.js";
import { linear } from "../../shared/math/core/motion.js";

const plan=cargoCrossings(21,240,5000,7);
const pond=cableFerry(plan,15*60+15),desk=letterDesk();
const slip=reveal({duration:3.2,requireAnswer:true,
  alt:"Frachtbrief für 21 Pakete zu je 240 Gramm. Grenze 5 Kilogramm.",
  explain:"20 Pakete wiegen 4 800 g, eines 240 g, zusammen 5 040 g. Die Grenze liegt 40 g niedriger.",
  paint({ctx,m}){
    desk(ctx,{title:"Frachtbrief",code:m.t<.8?"bis 5 kg":"bis 5 000 g",angle:0,
      lines:m.t<1.6?["21 Pflanzpakete","je 240 g"]:["20 · 240 g = 4 800 g","1 · 240 g = 240 g"],
      foot:m.t<2.1?"eine Fahrt?":"5 040 g     ·     40 g zu viel"});
  }});
const deck=reveal({duration:3.2,requireAnswer:true,
  alt:"Die Pakete liegen noch auf dem Steg. Eine Fahrt darf höchstens 5 000 g Ladung haben.",
  explain:"20 Pakete passen auf die Fähre. Ein Paket bleibt auf dem Steg.",
  paint({ctx,m,model}){pond(ctx,{t:m.t,elapsed:model.show&&m.t>.4?0:null,title:"Höchstens 5 000 g"});}});
const journey=reveal({duration:11,requireAnswer:true,
  alt:"Start am Steg um 15:15 Uhr. Eine Strecke über den Teich dauert sieben Minuten.",
  explain:"Die erste Ladung kommt um 15:22 Uhr im Garten an. Die Fähre kehrt leer zurück. Das letzte Paket erreicht den Garten um 15:36 Uhr.",
  paint({ctx,m,model}){
    pond(ctx,{t:m.t,elapsed:model.show?plan.duration*m.range(.7,9.7,linear):null,
      title:"Start um 15:15 Uhr",caption:"je Strecke 7 Minuten"});
  }});

exercise({decoration:false,steps:[
  {title:"Reicht ein grober Blick?",tag:"Schätzen",
    question:"Ein Pflanzpaket mit sechs Bohnen, Topf und Erde wiegt 240 g. Die Fähre trägt bis zu 5 kg. Runde für einen Überschlag 21 Pakete auf 20 und 240 g auf 250 g. Was sagt dir das?",
    paint({ctx}){pond(ctx,{title:"Frachtgrenze 5 kg"});},
    alt:"Am linken Steg stehen 21 Pakete zu je 240 g. Die Seilfähre hat eine Frachtgrenze von 5 kg.",
    fields:[numeral("estimate","Überschlag",5000,{unit:"g",wrong:"Viermal 250 g sind 1 000 g. Wie viele Vierergruppen passen in zwanzig?"}),
      choice("decide","Was folgt daraus?",{sure:"Alles passt sicher auf einmal.",twice:"Eine Fahrt reicht sicher nicht.",measure:"Es wird knapp. Ich muss genau rechnen."},"measure",
        {wrong:"Bei der Anzahl hast du abgerundet, bei der Masse aufgerundet. Weißt du schon, welche Änderung mehr ausmacht?"})],
    hint:"20 · 250 g trifft die Grenze genau. Überlege, in welche Richtung du jeweils gerundet hast.",
    solution:"Der Überschlag ergibt 5 000 g. Das ist genau die Grenze von 5 kg. Weil sich beide Angaben geändert haben, brauchen wir die wirkliche Masse."},
  {title:"Die wirkliche Ladung",tag:"Prüfen",
    question:"Auf dem Frachtbrief stehen die genauen Werte. Berechne die Masse aller 21 Pakete. Um wie viele Gramm liegt sie über der Grenze von 5 kg?",
    widget:slip,fields:[numeral("grams","Gesamtmasse",plan.total,{unit:"g",wrong:"20 · 240 g ist erst der Anteil von zwanzig Paketen. Ein Paket fehlt noch."}),
      numeral("excess","Über der Grenze",plan.total-plan.limit,{unit:"g",wrong:"Schreibe die 5 kg in Gramm. Ziehe diese Zahl von der Gesamtmasse in Gramm ab."})],
    hint:"Rechne 21 · 240 als 20 · 240 + 240.",
    solution:"4 800 g + 240 g = 5 040 g. Das sind 40 g zu viel. Auch bei einer kleinen Überschreitung muss etwas am Steg bleiben."},
  {title:"Nur ganze Pakete",tag:"Laden",
    question:"Kein Paket darf geöffnet werden. Wie viele Pakete passen höchstens auf einmal auf die Fähre? Wie viele beladene Fahrten zum Garten sind mindestens nötig?",
    widget:deck,fields:[numeral("aboard","Pakete pro Fahrt, höchstens",plan.capacity,{wrong:"Teste zwei aufeinanderfolgende Paketanzahlen. Eine muss passen, die nächste muss zu schwer sein."}),
      numeral("trips","Beladene Fahrten",plan.trips,{wrong:"Zähle nur die Fahrten mit Paketen. Auch ein einzelnes übriges Paket muss über den Teich."})],
    hint:"Versuche es mit einem Paket weniger als vorher. Bleiben von den 5 000 g mindestens 240 g frei?",
    solution:"20 Pakete brauchen 4 800 g. Die übrigen 200 g reichen für kein weiteres Paket. Eine Fahrt reicht also nicht. Mit 20 und dann einem Paket reichen zwei beladene Fahrten."},
  {title:"Die letzte Ankunft",tag:"Zeitplan",
    question:"Um 15:15 Uhr geht es los. Jede Strecke dauert mit dem Umladen 7 Minuten, auch leer. Es gibt nur eine Fähre. Wie viele Minuten braucht sie mindestens, bis alle Pakete drüben sind? Begründe, ob der Termin um 15:35 Uhr hält.",
    widget:journey,fields:[numeral("minutes","Gesamtdauer",plan.duration,{unit:"min",wrong:v=>v==="14"?"Am Ende der ersten Fahrt ist das Boot im Garten. Wo liegt das letzte Paket?":"Beginne am Steg und zähle jede Überquerung bis zum letzten Paket. Danach muss das Boot nicht mehr zurück."}),
      choice("verdict","Alle bis 15:35 Uhr im Garten?",{early:"Ja, vor dem Termin.",exact:"Genau zum Termin.",late:"Nein, zu spät."},"late",{wrong:"Bis 15:35 Uhr sind es genau zwanzig Minuten. Wie lange dauern alle Strecken?"}),
      writing("why","Meine Nachricht an den Garten")],
    hint:"Schreibe auf, an welchem Ufer die Fähre nach jeder Strecke liegt.",
    solution:"Zwei beladene Fahrten erfordern dazwischen eine leere Rückfahrt. Das sind mindestens drei Strecken. Um 15:22 Uhr sind 20 Pakete da, um 15:29 Uhr ist die Fähre zurück. Das letzte Paket kommt um 15:36 Uhr an. Wir müssten eine Minute früher starten.",
    criteria:["Ich zeige, weshalb eine einzige Ladung unmöglich ist.","Ich berücksichtige die leere Rückfahrt zwischen den beiden Ladungen.","Ich vergleiche die letzte Ankunft mit dem Termin."]}
],ending:"Am Ende entscheiden 40 Gramm über eine zusätzliche Fahrt und eine Minute über den Termin."});
