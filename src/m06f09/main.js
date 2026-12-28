import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { machineEquation } from "../../shared/math/tasks/machine-equation.js";
import { chainOrder } from "../../shared/math/tasks/chain-order.js";
import { stretchBy,shiftBy } from "../../shared/math/models/chain.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { unfold } from "../../shared/math/scenes/unfold.js";
import { working } from "../../shared/math/scenes/working.js";
import { label,box,line,arrow,dot } from "../../shared/math/view/draw.js";
import { gradient } from "../../shared/math/view/surface.js";

const stages={add:{...shiftBy(3),label:"Drei dazu",stamp:"+ 3"},halve:{...stretchBy(.5),label:"Halbieren",stamp:": 2"}};
const back=chainOrder({input:-8,stages,initial:["halve","add"],expected:["add","halve"],
  wrong:"Drehe die Reihenfolge um. Was hat die Maschine zuletzt gemacht? Hebe genau diesen Schritt zuerst auf."});
function machine(reversed=false){
  const rules=reversed?["− 3","· 2"]:["· 2","− 3"];
  const first=reversed?"x − 3":"2x";
  return reveal({...unfold({
    start:"x    →    ?    →    −8",finish:reversed?"2 · (x − 3) = −8":"2x − 3 = −8",
    alt:reversed?"Von x erst drei abziehen und dann verdoppeln. Am Ziel steht minus acht.":"Von x erst verdoppeln und dann drei abziehen. Am Ziel steht minus acht.",
    explain:reversed?"Nach der ersten Tafel ist der Wert x minus drei. Der ganze Ausdruck wird verdoppelt.":"Verdoppeln liefert zwei mal x. Erst danach wird drei abgezogen.",
    body:247,draw({ctx,p,progress}){
      for(const [i,text] of rules.entries()){
        const x=225+310*i;
        const brass=gradient(ctx.createLinearGradient(x-72,35,x+78,120),"#ffe6a3","#b7773e","#ffdb83","#934815");
        box(ctx,x-81,35,162,94,brass,13,"#60401f");
        box(ctx,x-71,44,142,76,"#123636",9);
        for(const a of [-1,1])dot(ctx,x+61*a,82,4.2,"#f7d677");
        label(ctx,text,x,83,{size:44,color:"#fff0c1"});
        line(ctx,[[x,129],[x,151]],p.ink,3);
        arrow(ctx,[x-83,183],[x+83,183],p.ink,4,16);
      }
      for(const [i,text] of ["x",progress>=.56?first:"?","−8"].entries()){
        label(ctx,text,70+310*i,183,{size:43,max:125,color:i===1?p.mark:p.ink});
      }
    }}),requireAnswer:true});
}

exercise({decoration:false,steps:[
  {title:"Den Hinweg aufschreiben",tag:"Gleichung",
    question:"Nenne die Eingabe x. Die Maschine verdoppelt diese Zahl und zieht dann 3 ab. Das Ergebnis ist −8. Schreibe die Gleichung vor dem Lösen. Auf eine Seite kommt die Rechenvorschrift mit x, auf die andere die Ausgabe. Für „mal“ kannst du * tippen.",
    widget:machine(),fields:[machineEquation("way","Gleichung mit x","2x-3",-8,
      {wrong:"Vorne steht die doppelte Eingabe. Erst nach dem Verdoppeln verschwinden drei. Welche Zahl steht nach dem Gleichheitszeichen?"})],
    hint:"Verdoppeln kannst du als x + x oder als 2 · x schreiben. Das Gleichheitszeichen bedeutet, dass die beiden Seiten denselben Wert haben.",
    solution:"Doppelt x ist 2 · x oder kurz 2x. Nach der zweiten Tafel steht 2x − 3. Also gilt 2x − 3 = −8. Das Gleichheitszeichen verbindet die Rechnung mit dem bekannten Ergebnis."},
  {title:"Die Tafeln für den Rückweg",tag:"Umkehren",
    question:"Starte jetzt links bei −8. Wähle die beiden Tafeln nacheinander an, um ihre Plätze zu tauschen. Was macht den letzten Schritt rückgängig? Bestimme den Zwischenwert und die gesuchte Eingabe.",
    widget:back.widget,validate:back.validate,
    fields:[number("mid","Nach der ersten Tafel",back.output.values[1],{wrong:"Du hebst das Abziehen von drei auf. Gehe von −8 drei Schritte nach rechts."}),
      number("value","Ursprüngliche Eingabe x",back.output.value,{wrong:"Halbiere den Zwischenwert. Zwei gleich große negative Zahlen dürfen zusammen auch eine ungerade ganze Zahl ergeben."})],
    hint:"Beim Anziehen kommt die Socke zuerst und dann der Schuh. Wie ist es beim Ausziehen? Die letzte Tafel auf dem Hinweg muss zuerst rückgängig werden.",
    solution:"−8 + 3 = −5. Das ist die verdoppelte Zahl. Eine Hälfte ist −5 : 2 = −2,5. Also gilt x = −2,5."},
  {title:"Zwei Kandidaten am Eingang",tag:"Probe",
    question:"Len hat zuerst halbiert und dann drei addiert. Er erhält −1. Schicke seine Zahl und −2,5 jeweils vorwärts durch die Maschine. Welche Eingabe führt wirklich zu −8?",
    widget:reveal({...working([
      ["2x − 3 = −8","gesucht"],
      ["2 · (−1) − 3 = −5","Len"],
      ["2 · (−2,5) − 3 = −8","trifft"]
    ],{alt:"Die Verdopplung gefolgt vom Abziehen der Drei soll minus acht ergeben.",explain:"Nur minus zweieinhalb liefert minus acht."}),requireAnswer:true}),
    fields:[number("len","Ausgabe für −1",-5,{wrong:"Verdopple zuerst die negative Eins und ziehe dann drei ab."}),
      number("ours","Ausgabe für −2,5",-8,{wrong:"Zweimal minus zweieinhalb ergibt minus fünf. Es fehlt noch die zweite Tafel."}),
      choice("fault","Was ist bei Len passiert?",{sign:"Er hat das falsche Vorzeichen beim Halbieren gewählt.",
        order:"Seine beiden Umkehrschritte stimmen einzeln. Ihre Reihenfolge stimmt für diese Maschine nicht.",
        both:"Beide Eingaben liefern die richtige Ausgabe."},"order",{wrong:"Prüfe, welche Tafel als letzte auf dem Hinweg wirkt."})],
    hint:"Die Probe geht immer in der ursprünglichen Richtung. Erst verdoppeln, dann drei abziehen.",
    solution:"Aus −1 wird −2, dann −5. Aus −2,5 wird −5, dann −8. Nur −2,5 löst die Gleichung. Len hat beim Rückweg die Reihenfolge des Hinwegs beibehalten."},
  {title:"Für welche Maschine hätte Len recht?",tag:"Umbau",
    question:"Vertausche im Kopf die Tafeln des Hinwegs. Jetzt wird erst 3 abgezogen und danach das Ergebnis verdoppelt. Die Ausgabe bleibt −8. Schreibe die neue Maschinengleichung und bestimme x.",
    widget:machine(true),fields:[
      machineEquation("other","Neue Gleichung","2(x-3)",-8,{wrong:"Setze das ganze Zwischenergebnis in Klammern, bevor du es verdoppelst."}),
      number("start","Eingabe x",-1,{wrong:"Halbiere auf dem Rückweg die −8, dann addiere drei."})],
    hint:"Der Ausdruck x − 3 geht jetzt vollständig in den Verdoppler.",
    solution:"Es gilt 2 · (x − 3) = −8. Halbieren ergibt −4, drei dazu ergibt −1. Probe mit −1 ergibt 2 · (−1 − 3) = −8. Für diese neue Maschine passt Lens Weg."}
],ending:"Die Gleichung beschreibt den Hinweg. Auf dem Rückweg hebst du die Schritte in umgekehrter Reihenfolge auf. Ob du richtig liegst, zeigt der ursprüngliche Hinweg."});
