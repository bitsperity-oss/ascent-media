import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { numeral } from "../../shared/math/tasks/numeral.js";
import { writtenDecimal } from "../../shared/math/tasks/written-decimal.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { receiptBook } from "../../shared/math/scenes/receipt-book.js";

const book=receiptBook();
const slip=(title,lines,footer,alt,explain)=>reveal(book({title,lines,footer,alt,explain}));
const euros=(id,label,answer,wrong)=>writtenDecimal(id,label,answer,{places:2,unit:"€",wrong});

exercise({decoration:false,steps:[
  {title:"Kirschen auf der Waage",tag:"Mal",
    question:"0,75 kg Kirschen kosten 3,6 € je Kilogramm. Schreibe 75 · 36 untereinander auf. Ergänze beide Teilprodukte und rechne zum Preis in Euro zurück. Geldbeträge auf dem Bon brauchen zwei Nachkommastellen.",
    widget:slip("Kirschen",[
      ["0,75 kg mal 3,6 €/kg","Preis"],
      ["75 · 6","450","six"],["75 · 30","2250","thirty"],["Zu zahlen","2,70 €","price","€"]
    ],"2700 Tausendstel Euro","Zwei Teilprodukte für 75 mal 36 und der Endpreis fehlen.",
      "450 und 2250 ergeben 2700. Drei Stellen zurück ergeben 2,700 Euro, auf dem Bon 2,70 Euro."),
    fields:[numeral("six","Teilprodukt mit 6",450,{wrong:"Sechsmal fünf sind dreißig. Übertrage drei Zehner."}),
      numeral("thirty","Teilprodukt mit 30",2250,{wrong:"Die 3 in 36 steht für drei Zehner. Das zweite Teilprodukt braucht eine Null am Ende."}),
      euros("price","Preis der Kirschen","2,70","Die Faktoren haben zusammen drei Nachkommastellen. 0,75 kg kosten weniger als ein ganzes Kilogramm.")],
    hint:"Aus 75 · 36 werden zwei Zeilen. Addiere sie und teile dann durch 100 · 10. Das Komma kommt vor die letzten drei Stellen.",
    solution:"75 · 6 = 450. Dann 75 · 30 = 2250. Zusammen 2700. Die Dezimalrechnung ergibt 0,75 · 3,6 = 2,700. Auf dem Bon stehen 2,70 €. Probe im Kopf mit drei Vierteln von 3,60 €."},
  {title:"Birnen in gleich schweren Tüten",tag:"Geteilt",
    question:"1,2 kg Birnen haben zusammen 4,40 € gekostet. Jede Tüte enthält 150 g. Schreibe die Masse einer Tüte in kg, berechne die Anzahl und teile die Kosten gleichmäßig auf. Geld mit zwei Nachkommastellen.",
    widget:slip("Birnen",[
      ["1,2 kg zusammen","4,40 €"],["150 g in Kilogramm","0,15 kg","mass","kg"],
      ["1,2 kg : 0,15 kg","8","packs"],["Preis je Tüte","0,55 €","piece","€"]
    ],"8 · 0,55 € = 4,40 €","Aus 1,2 Kilogramm entstehen Tüten mit je 150 Gramm.",
      "150 Gramm sind 0,15 Kilogramm. Acht gleich große Portionen zu je 55 Cent ergeben 4,40 Euro."),
    fields:[writtenDecimal("mass","Masse einer Tüte","0,15",{unit:"kg",wrong:"1000 g sind 1 kg. Ist die Tüte schwerer oder leichter als ein Kilogramm?"}),
      numeral("packs","Anzahl der Tüten",8,{wrong:"Verwandle beide Angaben zuerst in Gramm. Wie oft passt 150 in 1200?"}),
      euros("piece","Preis je Tüte","0,55","Teile die gesamten 440 Cent durch die Anzahl der Tüten. Schreibe das Ergebnis in Euro.")],
    hint:"1,20 : 0,15 hat denselben Wert wie 120 : 15. Teile anschließend die 4,40 € durch die Anzahl.",
    solution:"150 g = 0,150 kg. 1,2 : 0,15 = 120 : 15 = 8. Bei 440 : 8 ergibt 44 : 8 zuerst 5 Rest 4. Mit der heruntergeholten Null ergeben 40 : 8 noch einmal 5. Also 55 Cent oder 0,55 € pro Tüte."},
  {title:"Die letzte Zeile fehlt",tag:"Plus",
    question:"Du nimmst alle Kirschen für 2,70 €, alle Birnen für 4,40 € und ein Brot für 1,85 €. Schreibe die Preise untereinander. Wie viel kostet das Obst, wie viel der ganze Einkauf? Gib beide Beträge mit zwei Nachkommastellen an.",
    widget:slip("Der Einkauf",[
      ["Kirschen und Birnen","2,70 + 4,40"],["Obst zusammen","7,10 €","subtotal","€"],
      ["Brot","1,85 €"],["Gesamt","8,95 €","bill","€"]
    ],"895 Cent insgesamt","Zu den beiden Obstpreisen kommt ein Brot für 1,85 Euro.",
      "Das Obst kostet 7,10 Euro, der Einkauf mit Brot 8,95 Euro."),
    fields:[euros("subtotal","Zwischensumme Obst","7,10","Siebzig und vierzig Cent ergeben 110 Cent. Wohin kommt der ganze Euro?"),
      euros("bill","Gesamtsumme","8,95","Ordne Euro und Cent untereinander. Zähle das Brot nur einmal dazu.")],
    hint:"Rechne schriftlich. Bei sieben plus vier Zehnteln wechselt ein ganzer Euro in die nächste Spalte.",
    solution:"2,70 € + 4,40 € = 7,10 €. Mit dem Brot kommen 1,85 € dazu. 10 Cent plus 85 Cent sind 95 Cent, 7 Euro plus 1 Euro sind 8 Euro. Das ergibt 8,95 €."},
  {title:"Zwischen den Nullen",tag:"Minus",
    question:"Du zahlst 8,95 € mit einem Zehneuroschein. Rechne die Differenz in Cent schriftlich aus. Wie viel bekommst du in Euro mit zwei Nachkommastellen zurück?",
    widget:slip("Wechselgeld",[
      ["Gegeben","10,00 €"],["Einkauf","8,95 €"],["1000 ct − 895 ct","105 ct","cent","ct"],
      ["Zurück","1,05 €","back","€"]
    ],"8,95 € + 1,05 € = 10,00 €","Von zehn Euro müssen acht Euro und fünfundneunzig Cent abgezogen werden.",
      "Nach dem Wechseln über die Nullen bleiben 105 Cent. Die Zehntelstelle im Ergebnis bleibt null."),
    fields:[numeral("cent","Zurück in Cent",105,{wrong:"Von 895 bis 900 fehlen fünf Cent. Wie viel fehlt dann noch bis 1000?"}),
      euros("back","Zurück in Euro","1,05","Die 5 steht für einzelne Cent. Was kommt an die Zehntelstelle?")],
    hint:"Tausche bei 1000 einen Tausender in zehn Hunderter. Öffne einen dieser Hunderter und dann einen Zehner.",
    solution:"1000 ct = 900 ct + 90 ct + 10 ct. Von 10 gehen 5 ab, von 90 alle 90 und von 900 noch 800. Übrig bleiben 105 Cent = 1,05 €. Zur Probe ergibt 8,95 € + 1,05 € wieder 10,00 €."},
  {title:"Der verdächtige Bon",tag:"Kontrolle",
    question:"Auf einem anderen Bon stehen 16,80 € für 0,35 kg Pflaumen zu 4,80 € je Kilogramm. Welche Schätzung schließt das sofort aus? Berechne den richtigen Betrag mit zwei Nachkommastellen. Wie oft so groß ist der gedruckte Preis?",
    widget:slip("Pflaumen",[
      ["0,35 kg zu je 4,80 €/kg","16,80 € ?"],["35 · 48","1680","subtotal"],
      ["Richtiger Preis","1,68 €","fresh","€"],["Fehlerfaktor","10","ratio"]
    ],"Das Komma steht eine Stelle zu weit rechts.","Ein Preis für weniger als ein halbes Kilogramm soll kontrolliert werden.",
      "Unter einem halben Kilogramm kostet weniger als 2,40 Euro. Richtig sind 1,68 Euro. Der Bon zeigt das Zehnfache."),
    fields:[choice("bound","Welcher Überschlag stimmt?",{
      large:"0,35 kg sind rund 3 kg. Das kostet etwa 15 €.",
      half:"0,35 kg sind weniger als 0,5 kg. Der Preis muss unter 2,40 € liegen.",
      high:"35 ist größer als 4. Der Preis muss über dem Kilopreis liegen."},"half",{wrong:"Prüfe zuerst die Einheit. Wie viel kostet ein halbes Kilogramm?"}),
      euros("fresh","Preis der Pflaumen","1,68","Rechne 35 · 48 mit den Teilprodukten 35 · 8 und 35 · 40. 4,80 kannst du als 4,8 schreiben."),
      numeral("ratio","Gedruckter Preis geteilt durch richtigen Preis",10,{wrong:"Wie viele Stellen liegt das Komma daneben?"})],
    hint:"Ein ganzes Kilogramm kostet 4,80 €. Die Pflaumen wiegen weniger als ein halbes Kilogramm. Berechne 0,35 · 4,8.",
    solution:"0,35 kg liegen unter einem halben Kilogramm, also liegt der Preis unter 2,40 €. 35 · 48 = 280 + 1400 = 1680. In Tausendsteln sind das 1,680 € = 1,68 €. 16,80 € : 1,68 € = 10."}
],ending:"Der Überschlag prüft die Größenordnung. Die Centrechnung und die Umkehrung prüfen die Stellen. Ein Bon kann alle Ziffern richtig zeigen und trotzdem um den Faktor zehn danebenliegen."});
