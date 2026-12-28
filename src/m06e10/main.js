import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { writtenDecimal } from "../../shared/math/tasks/written-decimal.js";
import { placeText } from "../../shared/math/models/decimal-lens.js";
import { ribbonOrder } from "../../shared/math/scenes/ribbon-order.js";

function order(stock,part,count,loss){
  const q=ribbonOrder(stock,part,count,{loss});
  const fits=q.rest>=0;
  const amount=Math.abs(q.rest);
  const title=q.rest===0?"Die Schnur reicht genau.":fits?amount+" cm bleiben übrig":amount+(amount===1?" cm fehlt":" cm fehlen");
  return {widget:reveal({duration:3.85,requireAnswer:true,
    alt:"Oben "+stock+" cm Vorrat. Unten "+count+" Stücke zu je "+part+" cm, bisher ohne Schnittverlust.",
    explain:"Der schraffierte Teil am Ende ist der gesamte Verschnitt von "+loss+" cm. "+title+".",
    paint({ctx,m,model}){
      const t=model.show?m.range(.6,2.1):0;
      q.frame(ctx,{progress:t,metric:t>0,
        caption:t===1?title:t>0?"dazu einmal "+loss+" cm Verlust":"unten noch ohne Verschnitt"});
    }}),fields:[
      writtenDecimal("use","Nur die fertigen Stücke",placeText(count*part),{unit:"m",
        wrong:"Zähle nur die gleichen Längen. Der Verschnitt kommt erst in der nächsten Zeile dazu."}),
      writtenDecimal("order","Gesamter Bedarf",placeText(q.order),{unit:"m",
        wrong:"Der Verlust ist für den ganzen Auftrag angegeben. Die Stückzahl bezieht sich nur auf die fertigen Schnüre."}),
      choice("fits","Reicht der Vorrat?",{yes:"Ja, die Schnur reicht.",no:"Nein, es fehlt etwas."},fits?"yes":"no",
        {wrong:"Vergleiche den Vorrat mit dem Bedarf samt Verlust. Ist der Vorrat größer oder kleiner?"}),
      number("gap","Wie viel bleibt übrig oder fehlt? Nur den Betrag eintragen.",amount,{unit:"cm",
        wrong:"Rechne erst beide Längen in Zentimeter um. Ziehe die kleinere von der größeren ab."})
    ]};
}
shortTest({decoration:false,steps:[
  {title:"Fünf Anhänger",
    question:"Du hast 2,5 m Schnur. Für fünf Anhänger brauchst du je 0,48 m. Beim Schneiden gehen insgesamt 0,06 m verloren. Reicht die Schnur? Gib beide Längen als Dezimalzahlen in Metern an, den Unterschied in Zentimetern.",
    ...order(250,48,5,6),
    hint:"Rechne in Zentimetern. Wie viele Zentimeter bleiben nach fünfmal 48 cm für den gesamten Verschnitt?",
    solution:"5 · 0,48 m = 2,40 m. Mit dem Verlust brauchst du 2,46 m. 2,50 m − 2,46 m = 0,04 m. Es reicht. 4 cm bleiben übrig."}
]},{
  title:"Sieben kleine Windspiele",
  question:"Eine Rolle hat noch 3 m Schnur. Für sieben Windspiele sind je 0,41 m nötig. Der Schnittverlust beträgt insgesamt 14 cm. Reicht die Rolle? Gib die Längen als Dezimalzahlen in Metern und den Unterschied in Zentimetern an.",
  ...order(300,41,7,14),
  hint:"Schreibe auch den Verlust in Metern oder rechne alles in Zentimetern. Runde den Bedarf nicht auf ganze Meter.",
  solution:"7 · 0,41 m = 2,87 m. 14 cm sind 0,14 m. Der Bedarf beträgt 3,01 m, die Rolle enthält 3,00 m. Es fehlt ein einziger Zentimeter. Eine auf ganze Meter gerundete Angabe würde die Lücke verbergen."
});
