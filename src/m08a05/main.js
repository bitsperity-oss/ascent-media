import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { sheet } from "../../shared/math/tasks/sheet.js";
import { book } from "../../shared/math/view/book.js";
import { label } from "../../shared/math/view/draw.js";
import { ledger,euros } from "../../shared/math/models/balance.js";
import { decimal } from "../../shared/math/view/plot.js";
const entries=ledger({initial:200,rate:3,deposit:10,periods:5});
exercise({decoration:false,lead:"200 € liegen auf dem Konto. Jedes Jahr kommen erst 3 % Zins und danach 10 € Einzahlung dazu. Finde den ersten Stand über 250 €. Nur die Anzeige rundet auf Cent.",
 steps:[
  {tag:"Tabellenblatt",title:"Zum ersten Mal über 250 €",
    question:"B2 enthält das Startguthaben. Schreibe in B3 eine Formel mit B2, etwa mit * für mal. Kopiere sie nach unten. Tippe auf den ersten Betrag über 250 €. Prüfe, welche Regel du gerade verwendet hast.",
    ...sheet({initial:200,n:5,display:euros,quantity:"Guthaben",mark:"Ersten Betrag über 250 € markieren",
      expected:"1,03x+10",marked:(i,rows)=>i===rows.findIndex(r=>r.value.sub(250).n>0n),
      wrong:({rule,rows})=>rule.matches("(x+10)*1,03")?
        "Die zehn Euro erscheinen erst nach der Gutschrift. In deiner Formel erhalten sie schon vorher Zins.":
        rows[1].value.equals(216)?"Das erste Jahr passt. Prüfe, ob sich die Zinsen im zweiten Jahr auf 216 € beziehen.":
        "Der alte Stand bleibt erhalten. Dazu kommen drei Hundertstel des alten Stands und anschließend 10 €.",
      wrongRow:i=>i<=3?"Lies den Betrag einschließlich der Cent. Ist er wirklich größer als 250 €?":"Prüfe, ob schon ein früherer Wert die Grenze überschritten hat."}),
    fields:[choice("origin","Ab wann sammeln die ersten 10 € Zinsen?",{
      first:"Schon im ersten Jahr.",second:"Erstmals im zweiten Jahr.",never:"Die Einzahlungen bleiben immer unverzinst."},"second",
      {wrong:"Vergleiche den Zeitpunkt der ersten Einzahlung mit dem Zeitpunkt der ersten Zinsgutschrift."})],
    hint:"Das neue Guthaben ist das alte mal 1,03 plus die Einzahlung. Beim Kopieren wird aus B2 erst B3, dann B4 und so weiter.",
    solution:"=B2*1,03+10 liefert 216 €, 232,48 €, rund 249,45 € und rund 266,94 €. Der erste Betrag über 250 € steht in B6, am Ende des vierten Jahres. Die zehn Euro vom ersten Jahresende sind Teil der 216 € für das zweite Jahr."},
  {tag:"Genauer Blick",title:"Was steckt hinter der Anzeige?",
    question:"Rechne für das dritte Jahr ohne Zwischenrundung. Der Stand davor war genau 232,48 €. Gib alle Stellen an. Du kannst einen Rechenausdruck eingeben.",
    paper:"linen",alt:"Im zweiten Jahr endet die Tabelle mit 232,48 Euro. Im dritten Jahr stehen zuerst der Zinsfaktor und dann die Einzahlung.",
    paint({ctx,p,model}){
      const solved=model.done||model.assisted;
      const row=entries[2];
      book(ctx,p,[["Jahr","Anfang","Zins","Einzahlung"],[3,euros(row.start),solved?decimal(row.interest.number())+" €":null,"10,00 €"]],
        {weights:[.6,1.3,1.25,1.25],y:61,h:83,active:(i,j)=>i===1&&j===2});
      label(ctx,solved?"249,4544 €   ≈   249,45 €":"Anzeige   249,45 €",380,311,{size:41,color:p.mark,face:"Fraunces"});
    },
    fields:[number("interest","Zinsen des dritten Jahres","6,9744",{unit:"€",wrong:"Berechne 232,48 · 3/100 und behalte auch die Bruchteile eines Cents."}),
      number("third","Stand am dritten Jahresende","249,4544",{unit:"€",wrong:"Addiere 232,48 €, den genauen Zinsbetrag und die Einzahlung."})],
    hint:"Die Rundung auf Cent gehört hier zur Anzeige. Intern wird erst mit 232,48 · 1,03 gerechnet.",
    solution:"Der Zins beträgt 6,9744 €. Der Stand ist 232,48 € + 6,9744 € + 10 € = 249,4544 €. Die Anzeige rundet auf 249,45 €. Für die nächste Rechnung stehen alle Stellen zur Verfügung."}],
 ending:"Die Zeilennummer ist nicht das Jahr. Die erste Datenzeile enthält den Bestand vor der ersten Gutschrift."});
