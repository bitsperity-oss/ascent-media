import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { chain } from "../../shared/math/view/sequence.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { progression,geometric } from "../../shared/math/models/series.js";
import { Fraction } from "../../shared/math/core/numbers.js";

const rows=[progression(4,2),geometric(4,new Fraction(3,2))];
const falling=reveal({paper:"tide",duration:3,alt:"Erste Folge 18, 12, 6. Zweite Folge 18, 12, 8.",
  explain:({done})=>done?"Oben ziehen wir 6 ab bis 0. Unten nehmen wir zwei Drittel bis 16/3.":"Der erste Schritt passt zu beiden Regeln. Erst der zweite verrät, welche gemeint ist.",
  paint({ctx,p,m,model}){
    for(const [i,row] of [["18","12","6","0"],["18","12","8","16/3"]].entries())
      chain(ctx,p,model.done?row:[...row.slice(0,3),"?"],{name:i?"B":"A",y:78+i*197,x:92,end:665,ink:i?p.mark:p.other,
        active:model.show&&!model.done?2:3,link:()=>model.done?i?"· 2/3":"− 6":"",show:j=>model.done&&j===3?m.range(.4,2):1});
  }});
shortTest({decoration:false,lead:"Für zwei Folgen kennen wir die Werte der ersten drei Jahre. Hier trägt der erste Wert den Index 0. Welche Vorhersage passt zum jeweiligen Modell?",
 steps:[{title:"Zwei plausible Fortsetzungen",question:"Betrachte 4, 6, 8 und 4, 6, 9. Gib für die erste Folge den festen Unterschied d und für die zweite den festen Faktor q an. Berechne jeweils das nächste Glied.",
   widget:reveal({alt:"Erste Folge 4, 6, 8. Zweite Folge 4, 6, 9.",explain:"Oben addieren wir 2 bis 10. Unten multiplizieren wir mit 1,5 bis 13,5.",
    paper:"meadow",paint({ctx,p,m,model}){
      for(const [i,row] of rows.entries()){
        const list=[0,1,2,3].map(n=>n<3||model.show?row.term(n).number():"?");
        chain(ctx,p,list,{name:i?"b":"a",y:78+i*197,x:92,end:665,ink:i?p.mark:p.other,active:3,
          link:()=>model.show?i?"· 1,5":"+ 2":"",show:j=>model.show&&j===3?m.range(.6,2.4):1});
      }
    }}),
   fields:[number("d","d für 4, 6, 8",2,{wrong:"Ziehe jeweils den vorigen Wert ab."}),
    number("a","Danach mit festem d",10,{wrong:"Addiere d zum letzten gegebenen Glied 8."}),
    number("q","q für 4, 6, 9","3/2",{wrong:"Teile 6 durch 4 und vergleiche mit 9 durch 6."}),
    number("b","Danach mit festem q","27/2",{wrong:"Multipliziere 9 mit dem Faktor. Der Zuwachs ist jetzt größer als vorher."}),
    choice("unique","Was folgt allein aus je drei Zahlen?",{sure:"Die nächsten Zahlen stehen zwingend fest.",open:"Erst die angenommene Regel legt den nächsten Wert fest."},"open",{wrong:"Eine Regel kann bei den ersten drei Zahlen passen und ab der vierten abweichen."})],
   hint:"Vergleiche zuerst die Differenzen, dann die Quotienten aufeinanderfolgender Zahlen. Was wäre, wenn sich die Regel nach dem dritten Jahr änderte?",
   solution:"Mit d = 2 folgt 10. Mit q = 1,5 folgt 13,5. Auch 4 + 2n + n(n − 1)(n − 2) liefert für n = 0, 1, 2 genau 4, 6, 8, danach aber 16. Die drei Werte erzwingen also keine Fortsetzung."}]},
 {title:"Zwei abnehmende Folgen",widget:falling,question:"A beginnt mit 18, 12, 6. B beginnt mit 18, 12, 8. Finde je eine passende Regel mit festem Unterschied oder festem Faktor. Welcher nächste Wert folgt jeweils?",
  fields:[number("nextA","A · nächster Wert",0,{wrong:"6 − 12 ist negativ. Verwende dieselbe Differenz noch einmal."}),
    number("nextB","B · nächster Wert als exakte Zahl","16/3",{wrong:"Der Quotient 12/18 ist auch 8/12. Gib das Ergebnis als Bruch ein."}),
    choice("which","Regelpaar",{a:"A hat d = −6, B hat q = 2/3.",b:"A hat q = 2/3, B hat d = −6.",c:"Beide haben q = 2/3."},"a",{wrong:"Kontrolliere auch den zweiten Übergang."})],
  hint:"Der erste Schritt passt in beiden Fällen zu beiden Regeln. Teste deine Wahl am dritten Glied.",
  solution:"Für A liefern die Differenzen −6, also 6 − 6 = 0. Für B liefern beide Quotienten 2/3. Dann ist der nächste Wert 8 · 2/3 = 16/3."});
