import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { ledger,euros } from "../../shared/math/models/balance.js";
import { group,label,arrow } from "../../shared/math/view/draw.js";
import { book } from "../../shared/math/view/book.js";
const example=rate=>ledger({initial:100,periods:2,rate,deposit:10});
const rows=example(10);
exercise({decoration:false,lead:"100 € werden zweimal verzinst. Direkt nach jeder Gutschrift kommt dieselbe Einzahlung dazu. Nach der zweiten Einzahlung sind es genau 142 €. Der Jahreszins bleibt konstant.",
 steps:[
  {tag:"Einzahlung",title:"Drei Lücken im Sparbuch",question:"Hier beträgt der Jahreszins 10 %. Die beiden A stehen für denselben Betrag. Finde ihn, den ersten Endstand B und den Zinsbetrag C im zweiten Jahr.",
    widget:reveal({paper:"linen",duration:3.6,
      alt:"Jahr eins beginnt mit 100 Euro und bringt 10 Euro Zinsen. Nach Einzahlung A steht B fest. Jahr zwei bringt Zinsen C und nach erneuter Einzahlung A den Endstand 142 Euro.",
      explain:"Die Einzahlungen sind je 10 Euro. Nach einem Jahr stehen 120 Euro im Buch. Die nächsten Zinsen betragen 12 Euro.",
      paint({ctx,p,m,model}){
        const filled=i=>model.show&&m.t>=i;
        const a=filled(.7)?"10 €":"A";
        book(ctx,p,[["Jahr","Zinsen","Einzahlung","Endstand"],[1,"10 €",a,filled(1.7)?euros(rows[0].value):"B"],
          [2,filled(2.6)?euros(rows[1].interest):"C",a,"142,00 €"]],
          {weights:[.52,1,1.12,1.15],y:28,h:71,active:(i,j)=>i>0&&(j===2||j===(i===1?3:1))});
        label(ctx,"(110 + A) · 1,1 + A = 142",380,301,{size:35,color:p.ink,face:"Fraunces"});
        group(ctx,{opacity:m.range(2.5,3.55)},()=>label(ctx,"121 + 2,1 · A = 142",380,357,{size:32,color:p.mark}));
      }}),
    fields:[number("pay","A · jährliche Einzahlung",10,{unit:"€",wrong:"Die erste Einzahlung wächst einmal mit. Die zweite bleibt bis zum Ende unverändert."}),
      number("first","B · erster Endstand",120,{unit:"€",wrong:"Zum Anfangsbetrag kommen die Zinsen und dann A."}),
      number("interest","C · zweiter Zinsbetrag",12,{unit:"€",wrong:"Nimm 10 % von B, dem Anfangsbetrag im zweiten Jahr."})],
    hint:"Ohne Einzahlungen würden aus 100 € genau 121 €. Ein Euro je Einzahlung liefert insgesamt 1,10 € + 1 € am Ende.",
    solution:"(110 + A) · 1,1 + A = 142 ergibt 121 + 2,1A = 142 und damit A = 21 : 2,1 = 10. B ist 110 € + 10 € = 120 €. Im zweiten Jahr sind es C = 12 € Zins. Mit der letzten Einzahlung stehen 142 € im Buch."},
  {tag:"Zinssatz",title:"Nun fehlt der Prozentsatz",
    question:"Gegeben sind die 10 € jährliche Einzahlung. Welcher nichtnegative Jahreszinssatz führt zu 142 €? Prüfe deinen Vorschlag mit beiden Jahren. Gib auch an, warum kein höherer Satz passt.",
    widget:reveal({paper:"tide",duration:3,
      alt:"Drei Zinssätze werden am selben Startwert und bei derselben jährlichen Einzahlung verglichen.",
      explain:"Bei 9, 10 und 11 Prozent wachsen beide Jahresendbeträge mit dem Zinssatz.",
      paint({ctx,p,m,model}){
        const cases=[9,10,11];
        const values=cases.map(example);
        const row=n=>values.map(a=>model.show?euros(a[n].value):null);
        book(ctx,p,[["Jahreszins",...cases.map(n=>n+" %")],["Ende 1",...row(0)],["Ende 2",...row(1)]],{
          y:38,h:75,show:(i,j)=>!model.show||!i||!j?1:m.stagger((i-1)*3+j-1,.37,0,.7),active:(i,j)=>model.show&&i===2&&j===2});
        arrow(ctx,[275,300],[650,300],p.mark,3,14);
        label(ctx,"höherer Zinssatz",467,346,{color:p.mark,size:29});
      }}),
    fields:[number("rate","Passender Zinssatz",10,{unit:"%"}),
      number("sub","Nach dem zweiten Zins, vor der Einzahlung",132,{unit:"€",wrong:"Gehe vom Endstand einen Schritt zurück. Welche Buchung kommt zuletzt?"}),
      choice("proof","Weshalb ist die Lösung eindeutig?",{
        few:"Die drei angezeigten Versuche decken alle Zinssätze ab.",
        order:"Bei höherem Satz wächst schon der positive erste Stand stärker. Im zweiten Jahr wirkt der höhere Faktor auf mehr Kapital.",
        flat:"Beide Gutschriften sind gleich groß."},"order",{wrong:"Auch Zwischenwerte wie 10,1 % sind möglich. Was passiert mit jedem positiven Ausgangsbetrag, wenn der Zinssatz steigt?"})],
    hint:"Ziehe zuerst die letzte Einzahlung ab. Prüfe den Zinssatz aus der ersten Aufgabe und vergleiche ihn mit einem kleineren und einem größeren Satz.",
    solution:"Mit 10 % entstehen 110 € + 10 € = 120 €, dann 132 € + 10 € = 142 €. Ein höherer Zinssatz erhöht beide Endstände, ein kleinerer senkt sie. Die festen Einzahlungen ändern diese Ordnung nicht."}],
 ending:"10 € und 10 % übernehmen verschiedene Aufgaben. Die erste Angabe wird addiert, aus der zweiten entsteht ein Faktor."});
