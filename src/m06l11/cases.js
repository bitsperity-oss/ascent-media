import {stations} from "./readings.js";
import {choice} from "../../shared/math/tasks/answer.js";
import {finalValue} from "../../shared/math/tasks/final-value.js";
import {convert} from "../../shared/math/core/units.js";

const fmt=q=>String(q.number()).replace(".",",");
const l=x=>fmt(x)+" l";
const floor=x=>fmt(x)+" m²";
const mm=x=>fmt(x)+" mm";
const amount=(id,label,answer,wrong,tries=[],unit="l")=>finalValue(id,label,answer,{
  unit,wrong,diagnose:v=>tries.find(([k])=>v.equals(k))?.[1]
});
const stock="Ein Teil war schon vor dem Regen da.";
const absolute="Hier ist ein Anteil gefragt. Auf welche ganze Menge bezieht er sich?";
const complete="Das ist die gesamte Menge auf der Fläche. Was davon ist sicher in der Tonne gelandet?";
const zero="Wenn alles ankommt, fehlt tatsächlich nichts.";
const proof={
  short:"Es fehlt noch Wasser. Die Ursache bleibt offen.",
  exact:"Die Mengen passen jetzt genau zusammen.",
  excess:"So kann es mit diesen Angaben nicht gewesen sein.",
  hole:"Die Rinne muss ein Loch haben."
};

function caseFile({idea,record:r,ml,reference,earlier}){
  const {area,depth,before,after,limit,rise,measured,seen,gross,rest}=r;
  const source=mm(depth)+" Regen auf einer waagerechten Fläche von "+floor(area);
  const known="In der Tonne für "+l(limit)+" waren "+l(before)+". ";

  const storm=source+". "+known;
  const observed="Jetzt ist sie voll. Niemand hat Wasser entnommen. ";
  const balance="Bei einem Millimeter Regen fällt auf jeden Quadratmeter ein Liter. Hier treffen also "+l(gross)+" auf die Fläche.";
  const change=l(after)+" − "+l(before)+" = "+l(rise);
  const also="Ein leerer Eimer fängt den ganzen Überlauf auf und sonst nichts.";
  switch(idea){
    case "sample":{
      const water=convert(ml,"ml","l");
      return {
        question:"In einem leeren, geraden Messkasten mit "+floor(reference)+" waagerechter Öffnung sammeln sich "+fmt(ml)+" ml. Nichts läuft über. Wie hoch ist der Regen in Millimetern? Wie viel trifft bei gleichem Regen eine zweite waagerechte Fläche von "+floor(area)+"?",
        hint:"Wandle zuerst Milliliter in Liter um. Welche Menge wäre bei genau einem Millimeter Regen im Messkasten?",
        solution:fmt(ml)+" ml sind "+l(water)+". Bei 1 mm lägen im Kasten "+l(reference)+". Die gemessene Menge ist "+fmt(depth)+"-mal so groß. Damit sind "+mm(depth)+" gefallen.",
        bridge:"Auf jedem Quadratmeter der zweiten Fläche landen "+l(depth)+". Das ergibt "+fmt(area)+" · "+l(depth)+" = "+l(gross)+".",
        fields:[
          amount("value","Regenhöhe",depth,"Bestimme, wie viel bei einem Millimeter im Kasten wäre.",[
            [water,"Das ist die Literzahl im Kasten. Er ist kleiner als ein Quadratmeter."],[depth.mul(1000),"Prüfe, ob du Liter oder Milliliter eingesetzt hast."]],"mm"),
          amount("extra","Auf der zweiten Fläche",gross,"Die Höhe ist an beiden Orten gleich. Die Mengen hängen von den Flächen ab.",[
            [water,"Diese Menge hat der kleine Kasten gesammelt."],[depth,"Das passt zu genau einem Quadratmeter."]])
        ]};
    }
    case "stock":return {
      question:"Eigene Probe mit einer größeren Tonne. "+storm+"Nach dem Regen sind es "+l(after)+". Es wurde nichts entnommen. Wie viel ist durch die Rinne angekommen? Welcher Bruchteil des Regens auf der Fläche fehlt noch?",
      hint:"Die Tonne hat noch Platz. Ziehe vom Endstand ab, was schon vorher da war. Vergleiche dann die fehlende Menge mit dem ganzen Regen auf der Fläche.",
      solution:balance+" Von den "+l(after)+" in der Tonne sind "+l(rise)+" neu. Es fehlen noch "+l(rest)+".",
      bridge:change+". Der fehlende Anteil ist "+l(rest)+" geteilt durch "+l(gross)+", also "+rest.div(gross)+".",
      fields:[
        amount("value","Neu in der Tonne",rise,"Vergleiche die Stände vor und nach dem Regen.",[[after,stock],[gross,complete],[rest,"Das ist die fehlende Menge. Welche ist angekommen?"]]),
        amount("extra","Fehlender Anteil am Regen",rest.div(gross),"Setze die fehlende Menge ins Verhältnis zum Regen auf der Fläche.",[
          [rest,absolute],[rise.div(gross),"Dieser Anteil ist angekommen. Gesucht ist der Rest bis zum Ganzen."],[rest.div(rise),"Vergleiche mit der ganzen Regenmenge auf der Fläche."]],"")
      ]};
    case "full":return {
      question:storm+observed+"Den Überlauf hat niemand gemessen. Wie viel ist mindestens durch die Rinne geflossen? Wie viel vom Regen könnte unterwegs höchstens fehlen?",
      hint:"Beginne mit dem Fall, dass der letzte Tropfen die Tonne genau füllt. Dann lass in Gedanken noch mehr Wasser durch die Rinne fließen. Was ändert sich am Foto?",
      solution:"Die Tonne hat bis zum Rand noch "+l(rise)+" Platz gehabt. Mindestens so viel kam an. Von "+l(gross)+" Regen können also höchstens "+l(rest)+" fehlen.",
      bridge:"A · "+l(rise)+" kommen an, nichts läuft über. B · Alle "+l(gross)+" kommen an und "+l(rest)+" laufen über. Beide Fotos zeigen "+l(limit)+" in der Tonne.",
      fields:[
        amount("value","Durch die Rinne mindestens",rise,"Wie viel Platz war vor dem Regen noch frei?",[[gross,"Das wäre die größte mögliche Menge. Reicht zum Füllen auch weniger?"],[limit,stock],[rest,"So viel bleibt beim Vergleich mit der Regenmenge offen."]]),
        amount("extra","Vor der Tonne fehlen höchstens",rest,"Ziehe die kleinste sichere Ankunft von der gesamten Regenmenge ab.",[
          [0,zero+" Wäre das die einzige Möglichkeit?"],[gross,complete],[rise,"Dieser Teil ist sicher angekommen. Welcher bleibt offen?"]])
      ]};
    case "pail":return {
      question:storm+observed+also+" Darin sind jetzt "+l(measured)+". Wie viel Wasser hat die Tonne insgesamt erreicht? Wie viel vom Regen ist bis jetzt nicht dort angekommen?",
      hint:"Verfolge das neue Wasser. Was ist in der Tonne geblieben? Was ist noch weiter bis in den Eimer gelangt?",
      solution:change+" sind in der Tonne dazugekommen. "+(measured.n?"Auch die "+l(measured)+" im Eimer kamen durch die Rinne.":"Der gemessene Wert 0 l schließt hier einen Überlauf aus. Das ist mehr Information als ein Foto der vollen Tonne."),
      bridge:l(rise)+" + "+l(measured)+" = "+l(seen)+" Zulauf. Bisher fehlen "+l(gross)+" − "+l(seen)+" = "+l(rest)+".",
      fields:[
        amount("value","Zulauf mit Überlauf",seen,"Zähle alles, was durch die Rinne bis zur Tonne geflossen ist.",[
          [rise,"So viel ist in der Tonne geblieben. Welcher Teil lief noch darüber hinaus?"],[after.add(measured),stock],[gross,complete]]),
        amount("extra","Noch nicht angekommen",rest,"Vergleiche den gesamten Zulauf mit der Menge auf der Fläche.",[
          [gross.sub(rise),"Du hast die Tonne berücksichtigt. Zählt auch das Wasser im Eimer?"],[measured,"Das ist der gemessene Überlauf. Dieser Teil ist über die Rinne angekommen."]])
      ]};
    case "later":{
      const verdict=r.contradiction?"excess":rest.n?"short":"exact";
      const remark={
        exact:"Über die ganze Zeit ist die Rechnung ausgeglichen. Der spätere Zufluss erklärt die erste Lücke. Ob die Rinne bei jedem Regen dicht ist, bleibt offen.",
        short:"Im Vergleich zum Regen fehlt noch Wasser. Ein Loch ist eine Möglichkeit. Es könnte aber auch Wasser auf der Fläche stehen. Prüfe beides vor Ort.",
        excess:"Es ist mehr angekommen, als auf die Fläche fiel. Prüfe die Messungen und ob eine weitere Fläche zur Rinne führt. Ein Loch erklärt den Überschuss nicht."
      }[verdict];
      return {
        question:storm+observed+also+" Erst zeigt er "+l(earlier)+". Nach einer Stunde ohne Regen sind es insgesamt "+l(measured)+". Ziehe vom Regen den bisherigen Zulauf ab. Was folgt daraus?",
        hint:"Der letzte Eimerstand enthält die erste Messung schon. Zähle zum Anstieg in der Tonne nur den letzten Stand dazu. Ein negatives Ergebnis kann ein wichtiger Hinweis sein.",
        solution:"Bis jetzt sind "+l(rise)+" + "+l(measured)+" = "+l(seen)+" zugeflossen. Regen minus Zulauf ergibt "+l(gross)+" − "+l(seen)+" = "+l(rest).replace("-","−")+".",
        bridge:remark,
        fields:[
          amount("value","Regen minus Zulauf",rest,"Halte die Reihenfolge der beiden Mengen fest. Was wäre bei mehr Zulauf als Regen?",[
            [rest.sub(earlier),"Der erste Eimerstand steckt schon in der zweiten Zahl."],[gross.sub(rise).sub(earlier),"So sah es auf dem ersten Foto aus. Lies den letzten Eimerstand ab."],
            [rest.mul(-1),"Der Abstand stimmt. In welcher Reihenfolge ziehst du die Mengen voneinander ab?"],[seen,"Das ist die angekommene Menge. Vergleiche sie mit dem Regen."]]),
          choice("extra","Was kannst du sagen?",proof,verdict,{wrong:verdict==="excess"?"Kann bei nur einer Quelle mehr Wasser ankommen, als dort gefallen ist?":"Ein Rechenergebnis und seine mögliche Ursache sind verschiedene Dinge. Was weißt du mit Sicherheit?"})
        ]};
    }
  }
}

export function evidenceSheets(){
  return stations().map(({steps,...sheet})=>({...sheet,steps:steps.map(s=>({...s,...caseFile(s)}))}));
}
