import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { trialPair } from "../../shared/math/scenes/trial-pair.js";
import { group } from "../../shared/math/view/draw.js";

function test(a,b){
  const pair=trialPair([a,b]);
  const [A,B]=pair.trials;
  const more=A.k>B.k?"a":"b",higher=A.percent.number()>B.percent.number()?"a":"b";
  const beds={a:"Beet A",b:"Beet B"};
  return {widget:reveal({duration:5.6,requireAnswer:true,
    alt:"In Beet A keimen "+A.text+" Samen. In Beet B keimen "+B.text+".",
    explain:"In A sind "+A.rate+" gekeimt, in B "+B.rate+". Der schraffierte Teil vergleicht jeden Anteil mit seinem eigenen Ganzen.",
    paint({ctx,m,model}){
      const t=model.show?m.range(.42,1.94):0;
      if(t>0&&t<1)pair.stage(ctx);
      if(t<.5)group(ctx,{opacity:1-t*2},()=>pair.beds(ctx,{title:q=>q.name+"   ·   "+q.text,marks:true,
        footer:"Wie viele? Welcher Anteil?"}));
      if(t>.5)group(ctx,{opacity:2*t-1},()=>pair.bars(ctx,{equal:m.range(1.95,4.27),split:false,
        caption:q=>m.t<4.27?q.text:q.text+"   ·   "+q.rate,
        footer:m.t<4.27?"Beide Streifen werden gleich lang.":"Das ganze Beet entspricht jeweils 100 %."}));
    }}),
    fields:[
      choice("more","Mehr junge Pflanzen",beds,more,{wrong:"Hier zählt jeder einzelne Keimling. Vergleiche die beiden Anzahlen direkt."}),
      ...[A,B].map(q=>number("p"+q.name,"Keimanteil in Beet "+q.name,q.percent.toString(),
        {unit:"%",wrong:"Teile "+q.k+" durch die "+q.n+" Samen dieses Beetes. Wie viel entspricht das von hundert?"})),
      choice("rate","Größerer Keimanteil",beds,higher,{wrong:"Vergleiche die beiden Prozentzahlen. Ein großes Beet kann auch mit einem kleineren Anteil mehr Pflanzen liefern."})
    ]};
}
shortTest({decoration:false,steps:[
  {title:"Die beiden Aussaaten",
    question:"In A keimen 18 von 24 Samen, in B sind es 28 von 40. In welchem Beet wachsen mehr Pflanzen? Wo ist der Anteil der gekeimten Samen größer? Gib beide Anteile in Prozent an.",
    ...test([18,24,8],[28,40,8]),
    hint:"Schreibe die beiden Brüche mit der Anzahl aller Samen des jeweiligen Beets im Nenner. Kürze zuerst.",
    solution:"Für den Verkauf liefert B mit 28 Pflanzen mehr als A mit 18. In A keimen 18/24 = 3/4 = 75 %, in B sind es 28/40 = 7/10 = 70 %. Beim Keimanteil liegt A um fünf Prozentpunkte vorn."}
]},{
  title:"Zwei neue Beete",
  question:"Jetzt keimen in A 20 von 32 Samen, in B 15 von 20. Vergleiche die Anzahlen und dann die Anteile. Gib die Prozente genau an, bei Bedarf mit Komma.",
  ...test([20,32,8],[15,20,5]),
  hint:"Ein Achtel entspricht 12,5 %. Kommt in einem der beiden gekürzten Brüche eine Acht im Nenner vor?",
  solution:"A liefert mit 20 Pflanzen fünf mehr als B. In B sind 15/20 = 3/4 = 75 % gekeimt. In A waren es 20/32 = 5/8 = 62,5 %. Der größere Anteil gehört zu B."
});
