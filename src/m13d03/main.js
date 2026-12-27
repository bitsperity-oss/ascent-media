import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { matrixTable } from "../../shared/math/tasks/matrix-table.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { exchange } from "../../shared/math/models/exchange.js";
import { matrix,col,arrayMath } from "../../shared/math/view/array-math.js";
import { entry,arrayOf } from "../../shared/math/view/matrix-product.js";
import { lightPassage } from "../../shared/math/models/light-passage.js";
import { meadowPair } from "../../shared/math/scenes/meadow-pair.js";
import { label } from "../../shared/math/view/draw.js";

const law=exchange(.2,.1),first=law.step([300,0]),second=law.step(first.to),meadow=meadowPair();
const before=lightPassage(exchange(0,0).step(first.to)),crossing=lightPassage(second);
const display=q=>q==null?"?":String(q).length>18?"…":entry(q);
const grid=matrixTable({caption:"Wege in einer Nacht",rows:["nach A","nach B"],columns:["aus A","aus B"],expected:law.M,
  wrong:(i,j)=>i===j?"Der Anteil auf der eigenen Wiese ist eins minus der ausgehende Anteil.":
    "Beginne in der Wiese über der Spalte. Wie groß ist der Anteil zur Wiese vor der Zeile?",
  visual:{height:240,paper:"meadow",alt:"Deine Übergangsmatrix. Oben Ziel A, unten Ziel B. Spaltensummen stehen darunter.",
    paint({ctx,p},A){
      arrayMath(ctx,p,["M =",matrix(A.map(row=>row.map(display)),{ink:p.other})],380,93,{size:56,height:146,width:596});
      for(let j=0;j<2;j++){
        const a=A[0][j],b=A[1][j];
        const sum=a&&b?a.add(b):null;
        const text=sum==null?"?":String(sum).length>15?"…":String(sum);
        label(ctx,"Spalte "+(j?"B":"A")+"   ·   Summe "+text,194+j*373,206,{size:24,color:p.ink,max:342});
      }
    }}});
exercise({decoration:false,lead:"Von A wechseln nachts 20 % nach B, von B wechseln 10 % nach A. Alle übrigen Lichteinheiten bleiben am Ort. Rechne mit festen Anteilen. Am Anfang liegen alle 300 Einheiten in A.",
  steps:[{tag:"Matrix",title:"Gib jedem Weg seinen Platz",
    question:"Trage die vier Anteile als Brüche oder Dezimalzahlen ein. Lies jede Spalte von der Herkunft aus. Begründe, welche Bedingung für die Erhaltung des Gesamtbestands gilt.",
    widget:grid.widget,validate:grid.validate,fields:[choice("total","Welche Prüfung gilt für beliebige Starts?",{
      rows:"Die beiden Zeilensummen müssen eins sein.",
      columns:"Jede Spalte muss die ganze Menge ihrer Herkunft aufteilen. Ihre Einträge sind nichtnegativ und summieren sich zu eins.",
      all:"Alle vier Einträge zusammen müssen eins ergeben."},"columns",{wrong:"Probiere gedanklich den Start (1 | 0) und danach (0 | 1). Welche Einträge wirken jeweils?"})],
    hint:"Die Zahl 20 % gehört zur Herkunft A, aber zum Ziel B. Damit steht sie unten links. Wo bleibt der Rest aus A?",
    solution:"Spalte A ist (0,8 | 0,2), Spalte B ist (0,1 | 0,9). Die Zeilensummen betragen 0,9 und 1,1. Entscheidend für die Erhaltung sind die beiden Spaltensummen eins."},
    {tag:"Erste Nacht",title:"Die zweite Spalte wartet",
      question:"Berechne die erste Verteilung als Spaltenvektor. Warum trägt die zweite Spalte diesmal nichts bei?",
      alt:"Deine Matrix wirkt auf den Startvektor mit 300 Einheiten in A und null in B.",paper:"linen",
      paint({ctx,p}){
        arrayMath(ctx,p,[arrayOf(law.M),"·",col([300,0],{ink:p.mark}),"=",col(["?","?"])],380,161,{size:52,width:704,height:220});
        label(ctx,"Alte Verteilung    →    neue Verteilung",380,322,{color:p.other,size:27});
      },
      fields:[number("a","A nach einer Nacht",String(first.to[0]),{wrong:"Nimm für A den Anteil, der in A bleibt."}),
        number("b","B nach einer Nacht",String(first.to[1]),{wrong:"Die erste Spalte verteilt die vollen 300 Einheiten."}),
        choice("why","Anteil aus B",{gone:"Die Regel enthält keinen Rückweg.",
          empty:"Beide Einträge der zweiten Spalte werden mit dem alten Bestand null multipliziert.",
          later:"Die zehn Prozent werden erst nach dem Zugang aus A berechnet."},"empty",{wrong:"Beide Spalten arbeiten gleichzeitig mit den alten Beständen."})],
      hint:"Die erste Spalte zählt dreihundertfach, die zweite nullfach.",
      solution:"300 · (0,8 | 0,2) + 0 · (0,1 | 0,9) ergibt (240 | 60). Der Rückweg wird erst in der nächsten Nacht tatsächlich benutzt."},
    {tag:"Zweite Nacht",title:"Jetzt wirken beide Spalten",
      question:"Bestimme zuerst die beiden wechselnden Mengen. Berechne dann die Verteilung am zweiten Morgen. Die Lichtwege werden sichtbar, wenn alle vier Zahlen stimmen.",
      ...sealed({alt:"Vor der zweiten Nacht liegen 240 Einheiten in A und 60 in B.",
        explain:"48 wechseln zu B, 6 zu A. Am Ende sind 198 in A und 102 in B.",duration:3.1,paper:"night",
        paint({ctx,p,m,model}){
          meadow(ctx,p,model.open?crossing:before,{progress:model.open?m.range(0,2.9):1,t:m.t,motion:!m.reduced,
            title:model.open?"Zweite Nacht":"Davor",display:["20 %","10 %"]});
        }}),
      fields:[number("toB","Von A nach B",String(second.flow[1][0]),{wrong:"20 % beziehen sich jetzt auf die verbliebenen 240."}),
        number("toA","Von B nach A",String(second.flow[0][1]),{wrong:"10 % wechseln aus dem alten Bestand von 60 zurück."}),
        number("a","A am zweiten Morgen",String(second.to[0]),{wrong:"Ziehe den Weggang ab und addiere erst danach den Rückweg."}),
        number("b","B am zweiten Morgen",String(second.to[1]),{wrong:"Aus B wechseln sechs weg. Prüfe außerdem, ob beide Zielmengen zusammen wieder 300 ergeben."})],
      hint:"Verwende zweimal dieselbe alte Verteilung. Ein Weggang in der einen Wiese ist ein Zugang in der anderen.",
      solution:"Von A gehen 48, von B gehen 6. A hat danach 240 − 48 + 6 = 198, B hat 60 − 6 + 48 = 102. Die Summe ist 300. Netto wechseln nur 42 Einheiten nach B."}
  ]});
