import {exercise} from "../../shared/math/tasks/exercise.js";
import {choice,number} from "../../shared/math/tasks/answer.js";
import "../../shared/math/tasks/pins.css";
import {adjust} from "../../shared/math/tasks/adjust.js";
import {workedPicture} from "../../shared/math/tasks/worked-picture.js";
import {measurementRow} from "../../shared/math/tasks/measurement-row.js";
import {withMeasurementChoices} from "../../shared/math/tasks/measurement-choices.js";
import {el} from "../../shared/math/stage/dom.js";
import {illustration} from "../../shared/math/stage/illustration.js";
import {stillDrawing} from "../../shared/math/models/solution-clip.js";
import {read,start,firstStep,allowance,labels,fields,inspect,report} from "./readings.js";
import {depth,plan,spill,uncertain,logs,pair} from "./glass.js";

const ml=(id,title,answer,wrong,unit="ml")=>number(id,title,answer,{unit,keypad:"numeric",wrong});
function instrument(paint,control,title,alt,describe,duration,explain){
  const widget=adjust({paint,controls:[control],alt,describe});
  return workedPicture(context=>{
    context.container.append(el("p",{class:"pin-note"},title));
    return widget(context);
  },{paint,alt,duration,explain});
}
function scene(paint,alt,duration,explain){
  return workedPicture(context=>illustration(stillDrawing({alt,paint}),context),{paint,alt,duration,explain});
}
const cut=instrument(depth,{key:"hoist",label:"Stufe",min:0,max:14,start:0,format:String},
  "Suche die erste Stufe mit Wasser über der Steinspitze.",
  "Ein Stein sinkt Stufe für Stufe in 180 ml Wasser.",({hoist})=>{
    const v=read(hoist);
    return v.covered?"Die Spitze ist unter der Oberfläche. Die Anzeige steht bei 225 ml.":v.displaced?"Der Stein ragt noch heraus.":"Die Oberfläche ist noch unberührt.";
  },5.62,"Bei Stufe 8 ragt die Spitze noch heraus. Ab Stufe 9 bleibt die Anzeige auf 225 ml.");
const fill=instrument(plan,{key:"water",label:"Zu Beginn",min:24,max:60,start:36,format:v=>start(v)+" ml"},
  "Plane die Wassermenge für den Versuch.",
  "Ein Messgefäß fasst bis zum Rand 300 ml. Der Stein hat 45 cm³.",({water})=>"Gewählt sind "+start(water)+" ml.",
  4.93,"Von 235 ml steigt die Anzeige auf 280 ml. Zum Rand bleiben noch 20 ml frei.");
const logAlt=({values})=>"Die drei Ablesungen in Millilitern. "+inspect(values.sheet).data.map(n=>Number.isFinite(n)?n:n===null?"fehlt":"offen").join(", ")+".";
const draft=withMeasurementChoices(measurementRow({title:"Drei Ablesungen in ml",labels,unit:"Millilitern",
  help:"Fülle den Becher nur zum Teil. Lies vor dem Eintauchen, mit dem Stein und nach dem Herausheben ab. Nutze ganze Milliliter von 1 bis 9999. Die Kontrollmessung am Ende darf fehlen.",
  inspect,alt:logAlt,paint:logs}));
let current;
function sheet(ctx){current=ctx.record;return draft(ctx);}

exercise({decoration:false,steps:[
  {title:"Wann zählt der ganze Stein?",tag:"Eintauchen",
    question:"Beginne mit 180 ml. Lass den Kiesel am Faden Stufe für Stufe sinken. Etwas Wasser soll über dem höchsten Punkt stehen. Halte an der ersten passenden Stufe an. Ein kleiner Teilstrich bedeutet 5 ml.",
    widget:cut,validate:firstStep,
    fields:[ml("level","Neue Anzeige",225,"Zähle die kleinen Abschnitte ab 200 ml."),
      choice("next","Was passiert eine Stufe tiefer?",{down:"Das Wasser sinkt wieder.",steady:"Der Stand bleibt gleich.",more:"Das Wasser steigt weiter."},"steady",
        {wrong:"Wie viel zusätzlicher Stein kommt noch unter die Oberfläche?"})],
    hint:"Sieh auf den obersten Punkt des Steins. Der Wasserspiegel darf ihn nicht mehr schneiden. Prüfe auch die Stufe davor.",
    solution:"Auf Stufe 8 ragt die Spitze noch heraus, auf Stufe 9 ist sie zum ersten Mal bedeckt. Die Anzeige steigt von 180 auf 225 ml. Der ganze Stein verdrängt also 45 ml. Noch tiefer kommt kein weiteres Stück Stein dazu."},
  {title:"Platz bis zum Rand",tag:"Planen",
    question:"Der Kiesel nimmt 45 cm³ ein. Nach dem Eintauchen sollen genau 20 ml bis zum Rand des 300-ml-Gefäßes frei bleiben. Stelle die passende Wassermenge für den Anfang ein.",
    widget:fill,validate:allowance,
    fields:[ml("limit","Wie viel Wasser passt anfangs höchstens hinein, wenn es mit dem Stein gerade bis zum Rand reichen darf?",255,"Bei dieser zweiten Frage darfst du auch den freien Platz von 20 ml nutzen.")],
    hint:"Denke rückwärts. Welche Anzeige brauchst du mit dem Stein? Ziehe davon den Platz des Steins ab.",
    solution:"300 ml − 20 ml sind 280 ml für Wasser und Stein zusammen. Ohne Stein sind es 280 ml − 45 ml = 235 ml. Füllst du anfangs 300 ml − 45 ml = 255 ml Wasser ein, reicht es mit dem Stein genau bis zum Rand."},
  {title:"Ein zweiter Stein und ein voller Becher",tag:"Überlauf",
    question:"Beim nächsten Fund ist das Volumen unbekannt. Wir beginnen bei 280 ml. Der zweite Stein liegt ganz unter Wasser. Die Anzeige steht am Rand bei 300 ml. Die gesamten übergelaufenen 15 ml haben wir aufgefangen.",
    widget:scene(spill,"Vorher 280 ml, nun bis zum Rand 300 ml. Im Auffangbecher sind 15 ml.",4.79,
      "Die Anzeige steigt um 20 ml. Mit dem Überlauf von 15 ml sind 35 ml verdrängt."),
    fields:[ml("remains","Wie viel Wasser ist noch im großen Becher?",265,"Am Anfang hattest du 280 ml Wasser. Davon sind 15 ml im kleinen Becher gelandet."),
      ml("small","Volumen des zweiten Steins",35,"Bis zur 300 gehören Wasser und Stein zusammen. Ziehe nur das übrige Wasser ab.","cm³")],
    hint:"Der übergelaufene Teil fehlt beim Ablesen am großen Gefäß. Stelle dir vor, du könntest dessen Wände nach oben verlängern.",
    solution:"280 ml − 15 ml = 265 ml Wasser sind übrig. Für den Stein bleiben 300 ml − 265 ml = 35 ml, also 35 cm³. Anders gerechnet ergibt sich aus dem Anstieg von 20 ml und dem Überlauf von 15 ml dieselbe Summe."},
  {title:"Wann sind die Tropfen verschwunden?",tag:"Forschen",
    question:"Ein fremdes Protokoll zeigt 180 ml am Anfang, 215 ml mit einem ganz eingetauchten Stein und danach nur 170 ml. Genau 10 ml gingen verloren. Der Zeitpunkt fehlt im Protokoll. Prüfe zwei mögliche Abläufe.",
    widget:scene(uncertain,"Drei Ablesungen. Vorher 180, mit Stein 215, danach 170 Milliliter.",5.71,
      "215 ml können aus 180 und 35 ml oder aus 170 und 45 ml bestehen. Beide Abläufe passen."),
    fields:[ml("later","Steinvolumen, wenn 10 ml erst beim Herausheben mitgehen",35,"Während der zweiten Ablesung war noch das ganze Wasser im Becher.","cm³"),
      ml("earlier","Steinvolumen, wenn 10 ml schon vor der zweiten Ablesung herausspritzen",45,"Bei 215 ml ist in diesem Fall bereits weniger Wasser im Becher.","cm³"),
      choice("proof","Was belegen die drei Ablesungen?",{first:"Nur der erste Ablauf passt.",last:"Nur der zweite Ablauf passt.",both:"Beide Abläufe passen. Die Angabe zum Zeitpunkt fehlt."},"both",
        {wrong:"Vergleiche, was bei beiden Abläufen während der mittleren Ablesung im Gefäß war."})],
    hint:"Rechne einmal mit 180 ml Wasser bei der zweiten Ablesung und einmal mit 170 ml Wasser.",
    solution:"Beim Herausheben könnten 10 ml am Stein hängen geblieben sein. Dann hatte der Stein 215 − 180 = 35 cm³. Ging das Wasser schon beim Einsetzen verloren, passen 215 − 170 = 45 cm³. Die drei Ablesungen allein entscheiden das nicht."},
  {title:"Dein Messprotokoll",tag:"Messen",
    question:"Prüfe das Beispiel oder miss selbst mit einem glatten, nicht saugenden Stein im durchsichtigen Kunststoffbecher. Tauche ihn vollständig ein. Achte auf Luftblasen und Wasserverlust. Lies erst ab, wenn das Wasser ruhig steht.",
    widget:workedPicture(sheet,{alt:logAlt,paint:logs,duration:4.22,explain:({values})=>report(values.sheet)}),
    fields,validate:({sheet})=>inspect(sheet).error,
    hint:"Für den Anstieg zählt der Wechsel von der ersten zur zweiten Ablesung. Beim Herausheben sollte der Stand ungefähr zum ersten zurückkehren.",
    get solution(){return report(current?.values.sheet);}},
  {title:"Wie misst man einen Korken?",tag:"Transfer",
    question:"Ein Korken schwimmt. Wir halten ihn mit einem schweren Stein ganz unter Wasser. Bei gleicher Wassermenge lesen wir mit dem Stein allein 250 ml und mit beiden zusammen 274 ml ab. Der Faden ist sehr dünn. Nichts läuft über.",
    widget:scene(pair,"Stein allein unter Wasser bei 250 ml. Stein und Korken ganz unter Wasser bei 274 ml.",4.35,
      "Der Platz von Wasser und Stein bleibt derselbe. Der Korken beansprucht zusätzlich 24 ml."),
    fields:[ml("cork","Volumen des Korkens",24,"Welche Teile sind bei beiden Messungen gleich? Ziehe ihre gemeinsame Anzeige ab.","cm³"),
      choice("reason","Warum reicht es nicht, ihn schwimmen zu lassen?",{dry:"Dann ragt ein Teil heraus.",light:"Wasser hat immer dasselbe Volumen wie Kork.",unseen:"Man müsste zuerst das Gewicht des Steins kennen."},"dry",
        {wrong:"Welcher Teil des schwimmenden Korkens verdrängt Wasser?"})],
    hint:"Streiche gedanklich aus beiden Messungen heraus, was gleich ist.",
    solution:"In der ersten Anzeige stecken Wasser und Stein. In der zweiten kommt der ganze Korken dazu. 274 ml − 250 ml = 24 ml. Sein Volumen ist 24 cm³. Beim Schwimmen würdest du nur den Platz des untergetauchten Teils erfassen."}
],ending:"Bevor du eine Differenz deutest, benenne, was sich zwischen den Messungen verändert hat."});
