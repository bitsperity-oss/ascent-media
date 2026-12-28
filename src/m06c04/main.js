import { sequence } from "../../shared/math/stage/sequence.js";
import { sharedUnit } from "../../shared/math/models/shared-unit.js";
import { measuringPier } from "../../shared/math/material/measuring-pier.js";
import { box,line,group,label,dot } from "../../shared/math/view/draw.js";
import { notation,frac,tint } from "../../shared/math/view/notation.js";
import { mix } from "../../shared/math/core/numbers.js";

const {x,top,bottom,draw,kerf}=measuringPier();
const {counts:[a,b],n,sum}=sharedUnit([[1,3],[1,4]]);
const at=i=>x(i/n);
const red="#962518",blue="#0c5364",cream="#fff5d4",night="#0a3031";
function paths({ctx,p,m}){
  const t=m.t;
  const fine=m.range(26,30.4),split=m.range(33.8,36.4);
  const slide=m.range(71.7,74.9)-m.range(99.9,102.8)+m.range(118.4,120.4);
  const connect=m.range(74.9,76.5)-m.range(98.6,99.9)+m.range(120.4,121.4);
  const target=m.range(42.4,44.7)-m.range(62,64);
  draw(ctx,m.reduced?0:t,{},()=>{
    kerf(ctx,a/n,{depth:15,ink:red});
    kerf(ctx,b/n,{depth:15,ink:blue,upper:false});
    for(let i=1;i<n;i++){
      const u=at(i);
      if(i%a===0)group(ctx,{opacity:m.range(9.2,11)},()=>line(ctx,[[u,top+3],[u,188]],red,3));
      if(i%b===0)group(ctx,{opacity:m.range(17.5,19.5)},()=>line(ctx,[[u,212],[u,bottom-3]],blue,3));
      group(ctx,{opacity:fine},()=>line(ctx,[[u,top+3],[u,bottom-3]],"#432714",2,[4,5]));
    }
    function bar(start,count,y,ink){
      box(ctx,at(start),y-13,at(count)-at(0),26,ink,1,night);
      group(ctx,{opacity:split},()=>{
        for(let i=1;i<count;i++)line(ctx,[[at(start+i),y-12],[at(start+i),y+12]],cream,2.4);
      });
    }
    bar(0,a,mix(168,200,connect),red);
    bar(a*slide,b,mix(232,200,connect),blue);
    group(ctx,{opacity:target},()=>{
      box(ctx,at(b),185,at(a)-at(b),30,"#ffe697",1,night);
      for(const i of [a,b])dot(ctx,at(i),200,4,night);
    });
  });
  const third=(k,d=n)=>tint(frac(k,d),"#ffc998");
  const fourth=(k,d=n)=>tint(frac(k,d),"#9fe4f1");
  const row=t<33?[third(1,3),"−",fourth(1,4),"=","?"]:
    t<37?[third(1,3),"=",third(a)]:t<42?[fourth(1,4),"=",fourth(b)]:
    t<62?[third(a),"−",fourth(b),"=",frac(t<51?"?":a-b,n)]:
    t<98||t>=118?[third(a),"+",fourth(b),"=",frac(t<77?"?":sum.count,n)]:
    [frac(sum.count,n),"−",fourth(b),"=",third(t<103?"?":a)];
  box(ctx,109,14,542,102,night,14);
  notation(ctx,p,row,380,65,{size:43,width:510,height:89,ink:cream});
  const text=t<9?"dasselbe Brett":t<17?"oben drei gleiche Teile":t<25?"unten vier gleiche Teile":t<35?"12 Abschnitte":
    t<43?"4 oben, 3 unten":t<62?"Längen vergleichen":t<98||t>=118?"Längen aneinanderlegen":t<108?"zurück zur oberen Kerbe":"am selben Anfang ausrichten";
  box(ctx,112,300,536,65,night,12);
  label(ctx,text,380,333,{size:33,color:cream,max:500});
}
sequence([{paint:paths,paper:"linen",lines:[
  [0,"Der rote Weg reicht bis zu einem Drittel. Der blaue endet bei einem Viertel. Beide beginnen an der linken Kante."],
  [9,"Zeichne alle Drittel am oberen Rand ein. In drei gleich langen Schritten erreichst du das Ende."],
  [17,"Unten brauchst du vier gleich lange Schritte. Ein Viertel ist kürzer als ein Drittel des gleichen Brettes."],
  [25,"Wir suchen eine Einteilung, die zu beiden passt. Zwölf ist das kleinste gemeinsame Vielfache von drei und vier."],
  [33,"In ein Drittel passen vier Zwölftel. In ein Viertel passen drei Zwölftel. Die beiden Wege bleiben dabei gleich lang wie zuvor."],
  [42,"Vergleiche die Enden. Oben reicht der Weg vier Abschnitte weit, unten drei. Die ersten drei liegen genau übereinander."],
  [51,"Der Unterschied ist ein einziges Zwölftel. Darum passt die Lücke genau zwölfmal auf das Brett.","1/3 − 1/4 = 4/12 − 3/12 = 1/12"],
  [62,"Nun soll der blaue Weg direkt am Ende des roten beginnen. Wie weit reichen beide zusammen?"],
  [71,"Verschiebe die blaue Strecke nach rechts, ohne sie zu strecken. Vier Zwölftel und drei weitere Zwölftel."],
  [80,"Das Ende liegt beim siebten Strich nach dem Start. Wir haben die Zähler addiert. Beide zählen Zwölftel.","1/3 + 1/4 = 4/12 + 3/12 = 7/12"],
  [90,"Passt die Antwort? Eine Hälfte sind sechs Zwölftel. Unsere Strecke geht einen Abschnitt über die Mitte hinaus."],
  [98,"Nimm die drei blauen Zwölftel wieder weg. Du landest bei vier Zwölfteln, genau an der oberen Kerbe.","7/12 − 3/12 = 4/12 = 1/3"],
  [108,"Beim Vergleich beginnen beide Wege an derselben Kante. Ihre Enden zeigen den Unterschied."],
  [118,"Für die Summe beginnt der zweite Weg, wo der erste aufhört. Die Größe eines Schrittes bleibt dabei gleich."]
]}],{cover:56});
