import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { limitPlot } from "../../shared/math/view/limits.js";
import { plane } from "../../shared/math/models/plane.js";
import { band } from "../../shared/math/models/limits.js";
import { Fraction as Q } from "../../shared/math/core/numbers.js";
import { notation,pow,sub,frac,parens } from "../../shared/math/view/notation.js";
import { box,dot,label,line } from "../../shared/math/view/draw.js";

const plot=first=>reveal({
  alt:first?"a mit Index n ist minus eins in Klammern hoch n.":"b mit Index n ist eins minus eins durch n.",
  explain:first?"Ungerade Indizes liefern −1, gerade 1.":"Die Werte steigen von 0 bis unter 1. Der Abstand zur 1 beträgt 1/n.",
  paper:first?"night":"meadow",duration:4.2,
  paint({ctx,p,m,model}){
    if(!model.show){
      notation(ctx,p,first?[sub("a","n"),"=",pow(parens("−1"),"n")]:
        [sub("b","n"),"= 1 −",frac(1,"n")],380,154,{size:66});
      notation(ctx,p,["n = 1, 2, 3, …"],380,295,{size:39,ink:p.other});return;
    }
    limitPlot(ctx,p,plane([0,14],first?[-1.4,1.4]:[-.1,1.25],[76,54,625,251]),
      {from:1,value:n=>first?(-1)**n:new Q(n-1,n),show:n=>m.stagger(n-1,.25,0,.7),
      band:first?null:band(1,.2),axes:{dy:first?.5:.2,xTitle:"n",yTitle:first?"aₙ":"bₙ"},
      title:first?"−1,  1,  −1,  1,  …":"Abstand zur 1 kleiner als 0,2 ab n = 6"});
  }
});
const pair=reveal({paper:"tide",duration:3.6,alt:"Links springt a zwischen −1 und 1. Rechts steigt b von 0 an und bleibt unter 1.",
  explain:({done})=>done?"Beide sind beschränkt. Nur rechts bleiben ab einer Stelle alle weiteren Punkte im Band.":"Ein schmales Band um die 1. Welche Folge verlässt es immer wieder?",
  paint({ctx,p,m,model}){
    const Y=v=>190-92*v,u=model.show?m.range(.2,1.2):0;
    for(const j of [0,1]){
      const x=48+j*362,f=j?n=>1-1/n:n=>(-1)**n;
      if(u)box(ctx,x,Y(1.2),302*u,Y(.8)-Y(1.2),p.glow,3);
      for(const v of [j?0:-1,1])line(ctx,[[x,Y(v)],[x+302,Y(v)]],p.ink,2,[6,6]);
      for(let n=1;n<=12;n++){
        const inside=Math.abs(f(n)-1)<.2;
        dot(ctx,x+n*23.5,Y(f(n)),7.5,u<1||inside?p.other:p.mark,p.paper,2);
      }
      label(ctx,j?"bₙ = 1 − 1/n":"aₙ = (−1)ⁿ",x+151,35,{size:31,face:"Fraunces",color:p.ink});
      if(model.done)label(ctx,j?"ab n = 6 immer im Band":"springt immer wieder heraus",x+151,345,{size:25,max:330,color:j?p.other:p.mark});
    }
  }});
exercise({decoration:false,
  lead:"Jemand behauptet, zwischen einem unteren und einem oberen Ufer müsse sich jede Folge einpendeln. Starte beide Folgen bei n = 1. Eine Schranke darf erreicht werden.",
  steps:[{tag:"Pendel",title:"Wie oft wechselt die Richtung?",question:"Für aₙ = (−1)ⁿ gelten welche engsten Schranken? Prüfe, wie die Folge dazwischen verläuft.",
    widget:plot(true),fields:[
      number("low","Größte untere Schranke",-1,{wrong:"Setze einen ungeraden Index ein. Welcher kleinere Wert wäre mit dieser Potenz noch möglich?"}),
      number("high","Kleinste obere Schranke",1,{wrong:"Jede gerade Anzahl von Minuszeichen ergibt ein positives Produkt."}),
      choice("order","Monotonie",{up:"Monoton steigend, denn a₂ > a₁.",none:"Keine. Jeder Anstieg wird von einem Abstieg gefolgt.",down:"Monoton fallend, denn a₃ < a₂."},"none",{wrong:"Eine Richtung muss für sämtliche Schritte gelten. Vergleiche die ersten drei Werte."})],
    hint:"Schreibe die ersten vier Potenzen aus. Entscheide dann für jeden geraden und ungeraden Index.",
    solution:"Der Betrag ist immer 1. Beide Werte werden erreicht. Die Teilfolge der geraden Indizes ist konstant 1, die der ungeraden konstant −1. Ein Band mit Radius ½ um irgendeine Zahl kann niemals beide Werte enthalten. Die Folge konvergiert nicht."},
  {tag:"Annäherung",title:"Ein Ufer bleibt unerreicht",question:"Bestimme für bₙ = 1 − 1/n wieder die engsten Schranken und prüfe das Vorzeichen der Differenz bₙ₊₁ − bₙ.",
    widget:plot(false),fields:[
      number("a","Größte untere Schranke",0,{wrong:"Der erste Index ist 1. Wie groß kann 1/n höchstens sein?"}),
      number("b","Kleinste obere Schranke",1,{wrong:"1/n bleibt positiv, kann aber beliebig klein werden."}),
      choice("step","Differenz",{down:"−1 / [n(n + 1)] < 0",up:"1 / [n(n + 1)] > 0",same:"0, weil sich beide Einsen aufheben."},"up",{wrong:"Bei der Subtraktion wechselt auch −1/n sein Vorzeichen. Erweitere auf den gemeinsamen Nenner."})],
    hint:"Rechne 1/n − 1/(n + 1). Für die Schranken genügt zunächst 0 < 1/n ≤ 1.",
    solution:"b₁ = 0. Die Differenz ist für jedes n positiv, also steigt die Folge streng. Der Abstand zur 1 beträgt 1/n. Jede kleinere obere Schranke u scheitert, sobald n > 1/(1 − u) gilt. Eine kleinste obere Schranke muss kein Folgenglied sein."},
  {tag:"Folgerung",title:"Was tragen die Ufer?",widget:pair,question:"Welche Aussage folgt aus dem Vergleich? Eine beschränkte Folge liegt vollständig zwischen zwei festen endlichen Zahlen.",
    fields:[choice("logic","Wähle die begründete Aussage",{
      both:"Jede beschränkte Folge konvergiert, da sie nicht beliebig groß wird.",
      reached:"Ein Grenzwert muss wenigstens einmal erreicht sein.",
      witness:"a widerlegt die Behauptung. Bei b erklärt der Abstand 1/n die Konvergenz."},"witness",{wrong:"Vergleiche bei a zwei aufeinanderfolgende Werte und bei b den Abstand zur 1."})],
    hint:"Für einen Grenzwert müssen in jedem noch so engen Band ab irgendeinem Index alle weiteren Werte liegen.",
    solution:"Beide Folgen sind beschränkt. Nur b konvergiert. Allgemein gilt für reelle Folgen der Monotoniesatz. Eine monoton steigende und nach oben beschränkte Folge strebt gegen ihre kleinste obere Schranke. Unterhalb davon liegt irgendwann ein größerer Wert, und die Folge fällt nie mehr zurück."}
  ]
});
