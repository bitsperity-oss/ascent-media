import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { ledger,euros } from "../../shared/math/models/balance.js";
import { book } from "../../shared/math/view/book.js";
import { group,label,line,box,brace } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";
const debt=ledger({initial:200,rate:5,periods:2,payment:110});
const principal=r=>r.start.sub(r.value);
function payment(ctx,p,row,t){
  const u=3,x=67;
  const owed=row.subtotal.number(),cap=-row.transfer.number();
  const start=row.start.number(),left=row.value.number();
  label(ctx,"Schuld zu Beginn   "+euros(row.start),380,45,{color:p.ink,size:31});
  box(ctx,x,96,u*start,67,p.soft,4);
  box(ctx,x,96,u*left,67,p.other,4);
  line(ctx,[[x+u*start,84],[x+u*start,172]],p.ink,2.4);
  const a=mix(96,239,t);
  box(ctx,x+left*u,a,u*(start-left),67,p.glow,2,p.ink);
  box(ctx,x+start*u,a,u*(owed-start),67,p.mark,2,p.ink);
  label(ctx,"Rest "+euros(row.value),x+left*u/2,130,{color:p.paper,size:29});
  group(ctx,{opacity:t},()=>{
    label(ctx,"Tilgung "+euros(principal(row)),x+left*u+150,272,{size:25,color:p.ink});
    label(ctx,"Zins "+euros(row.interest),671,203,{color:p.mark,size:24,align:"right"});
    line(ctx,[[681,205],[681,232]],p.mark,2.7);
    brace(ctx,x+u*left,x+u*owed,316,14,p.ink);
    label(ctx,"Rate "+euros(row.transfer.mul(-1)),x+u*left+u*cap/2,360,{size:31,color:p.ink});
  });
}
exercise({decoration:false,lead:"Die Werkstatt schuldet 200 €. Am Jahresende kommen erst 5 % Zinsen auf die Restschuld. Dann zahlt sie so viel wie möglich, höchstens 110 €. Gebühren fallen keine an.",
 steps:[
  {tag:"Erste Zahlung",title:"Was tilgen 110 Euro?",
    question:"Die Rate bezahlt zuerst die Zinsen. Nur was übrig bleibt, senkt die ursprüngliche Schuld. Bestimme alle drei Beträge nach einem Jahr.",
    widget:reveal({paper:"linen",duration:3,alt:"Eine Schuld von 200 Euro. Eine Rate darf höchstens 110 Euro betragen.",
      explain:"Die erste Zahlung von 110 Euro deckt 10 Euro Zinsen und 100 Euro Tilgung ab. 100 Euro Restschuld bleiben.",
      paint({ctx,p,m,model}){
        if(model.show)return payment(ctx,p,debt[0],m.range(.3,2.7));
        const x=71;
        for(const [i,[name,v]] of [["Schuld",200],["Höchstbetrag",110]].entries()){
          const y=95+161*i;
          label(ctx,name+"   "+v+" €",x,y-39,{size:32,align:"left",color:p.ink});
          box(ctx,x,y,v*3,59,i?p.glow:p.other,3,p.ink);
          for(let j=10;j<v;j+=10)line(ctx,[[x+j*3,y],[x+j*3,y+59]],p.paper,1.8);
        }
      }}),
    fields:[number("interest","Zinsen",10,{unit:"€",wrong:"Berechne 5 % von der Schuld unmittelbar vor der Zinsberechnung."}),
     number("principal","Tilgung",100,{unit:"€",wrong:"Ziehe von der Rate zuerst die Zinsen ab."}),
     number("debt","Restschuld",100,{unit:"€",wrong:"Übrig bleibt die Anfangsschuld abzüglich der Tilgung."})],
    hint:"Zerlege die 110 € in Zins und Tilgung. Rechne als Probe Anfangsschuld plus Zins minus gesamte Rate.",
    solution:"5 % von 200 € sind 10 €. Von der ersten Rate tilgen 110 € − 10 € = 100 € die Schuld. Es bleiben 200 € + 10 € − 110 € = 100 €."},
  {tag:"Schlussrate",title:"Wann ist die Schuld beglichen?",
    question:"Berechne die Zinsen im zweiten Jahr. Lege die letzte Zahlung fest und begründe, warum sie bis zur vollständigen Tilgung reicht.",
    paper:"clay",alt:"Im zweiten Jahr starten wir mit 100 Euro Restschuld. Die Höchstzahlung bleibt 110 Euro.",
    paint({ctx,p,model}){
      const row=(d,i)=>[i+1,euros(d.start),...[d.interest,d.transfer.mul(-1),d.value].map(n=>i===0||model.done?euros(n):null)];
      book(ctx,p,[["Jahr","Anfang","Zins","Rate","Rest"],...debt.map(row)],{y:51,h:77,size:25,weights:[.56,1.22,.93,1.16,1.16],active:(i,j)=>i===2&&j===3});
      label(ctx,model.done?"Insgesamt 215 €   ·   davon 15 € Zins":"Jährlich höchstens 110 €",380,340,{color:p.ink,size:30});
    },
    fields:[number("cost","Zinsen im zweiten Jahr",5,{unit:"€",wrong:"Der neue Grundwert ist die Restschuld nach der ersten Zahlung."}),
      number("end","Schlussrate",105,{unit:"€",wrong:"Die Rate ist nach oben begrenzt. Wie viel wird einschließlich der letzten Zinsen tatsächlich noch geschuldet?"}),
      choice("test","Welche Kontrolle passt?",{
       ignore:"Die Rate muss der Restschuld zu Beginn entsprechen.",
       negative:"Weitere 110 € zu zahlen wäre sinnvoll, weil dann die Schuld negativ wird.",
       zero:"Die Rate tilgt den ganzen Rest und deckt die letzten Zinsen. Danach ist die Schuld null."},"zero",
       {wrong:"Prüfe, ob die letzte Rate den fälligen Gesamtbetrag genau ausgleicht."})],
    hint:"Vergleiche den fälligen Betrag mit der maximalen Rate. Der kleinere Betrag ist zu zahlen.",
    solution:"Auf 100 € Restschuld kommen 5 € Zinsen. Die Schlussrate beträgt 105 €, davon sind 100 € Tilgung. 100 € + 5 € − 105 € = 0 €. Die restlichen 5 € des Budgets bleiben in der Werkstatt."}],
 ending:"Die beiden Tilgungen ergeben zusammen 200 €, die beiden Zahlungen 215 €. Genau die Differenz von 15 € entfällt auf Zinsen."});
