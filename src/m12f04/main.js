import { sequence } from "../../shared/math/stage/sequence.js";
import { axisChange } from "../../shared/math/models/axis-change.js";
import { axisChangeView } from "../../shared/math/view/axis-change.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { integralLine,integral,evaluateAt } from "../../shared/math/view/integral.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { group,dot,line,label,arrow,box } from "../../shared/math/view/draw.js";
import { frac,parens,notation } from "../../shared/math/view/notation.js";

const change=axisChange(4,1),reverse=axisChange(-2,3);
const board=axisChangeView(change,Math.cos),back=axisChangeView(reverse,u=>u,{limit:3});
const a=frac(1,4),b=frac(1,"k");
const row=items=>({ctx,p,m})=>mathLines(ctx,p,m,items,{size:36});
function print(items){
  return ({ctx,p,m})=>{
    const d=380/items.length;
    items.forEach(([start,parts],i)=>group(ctx,{opacity:start?m.range(start,start+2):1},()=>{
      integralLine(ctx,p,parts,380,10+(i+.5)*d,{size:37,height:d-11});
    }));
  };
}
function translate({ctx,p,m}){
  const k=m.range(4,14);
  board(ctx,p,{progress:k,at:m.at(track([0,.125],[14,.125],[25,.82])),
    caption:k===1?"u = 4x + 1":"Zwei Kopien derselben Welle"});
}
function edges({ctx,p,m}){
  const x=t=>82+t*116;
  for(const [i,name] of ["x","u"].entries()){
    const y=77+205*i;
    arrow(ctx,[56,y],[692,y],p.ink,2.4,11);
    for(let n=0;n<=5;n++){
      line(ctx,[[x(n),y-6],[x(n),y+7]],p.ink,2.1);
      label(ctx,String(n),x(n),y+29,{size:23,color:p.ink});
    }
    label(ctx,name,713,y,{size:28,color:p.ink});
  }
  for(const t of [0,1]){
    const c=t?p.mark:p.other,a=x(t),u=x(change.value(t)),k=m.range(1+7*t,6+7*t);
    dot(ctx,a,77,8,c,p.paper,2);
    arrow(ctx,[a,121],[a+(u-a)*k,121+150*k],c,3.8,13);
    group(ctx,{opacity:k},()=>{
      dot(ctx,u,282,8,c,p.paper,2);
      label(ctx,"4 · "+t+" + 1 = "+change.value(t),t?543:185,361,{color:c,size:29});
    });
  }
}
function piece({ctx,p,m}){
  const k=m.range(3,10),b=90,h=112,y=175;
  const w=h*(1+3*k);
  box(ctx,b,y-61,w,122,p.other+"36",0,p.other);
  for(let i=1;i<4;i++){
    group(ctx,{opacity:m.range(10,11)},()=>line(ctx,[[b+h*i,y-61],[b+h*i,y+61]],p.other,2.4,[7,6]));
  }
  arrow(ctx,[b,265],[b+w,265],p.ink,3.2,12);
  arrow(ctx,[b-23,236],[b-23,114],p.mark,3.2,12);
  label(ctx,"gleiche Höhe",b+7,74,{color:p.mark,size:24,align:"left"});
  label(ctx,k===1?"Δu = 4 Δx":k===0?"Δx":"",b+w/2,300,{size:27,color:p.ink});
  group(ctx,{opacity:m.range(10,13)},()=>notation(ctx,p,["Δx =",a,"Δu"],378,355,{size:33,height:74}));
}
const first=integral(0,1,"cos(4x + 1)");
const second=integral(1,5,"cos u","u");
sequence([
  {paint:translate,paper:"tide",lines:[
    [0,"Oben siehst du einen engen Ausschnitt von cos(4x + 1) zwischen null und eins. Unten liegt eine Kopie. Alle Winkel sind im Bogenmaß."],
    [8,"Unten ändern wir die waagerechte Koordinate zu u gleich vier x plus eins. Die Höhen bleiben dieselben. Die Welle wird breiter und rückt nach rechts."],
    [16,"Wandere mit der Marke durch beide Bilder. Über zusammengehörigen Stellen liest du dieselbe Höhe ab. Oben heißt sie cos(4x + 1), unten cos u."],
    [24,"Beide Achsen haben denselben Maßstab. Das ganze Stück und jedes einzelne Teilstück sind unten viermal so breit."]
  ]},
  {paint:edges,paper:"linen",lines:[
    [32,"Was passiert mit den Grenzen? Zum linken x gleich null gehört u gleich eins."],
    [39,"Die rechte Grenze x gleich eins wird u gleich fünf. Auch ohne Graph kannst du jetzt die Breiten vergleichen."],
    [46,"Die Breite wächst von eins auf vier. Die Verschiebung um eins zählt an beiden Enden mit und verschwindet in der Differenz."]
  ]},
  {paint:row([[0,"u = 4x + 1"],[6,"Δu = (4(x + Δx) + 1) − (4x + 1)"],[13,"Δu = 4 Δx"],
    [19,["Δx =",a,"Δu"]]]),paper:"meadow",lines:[
    [54,"Betrachte zwei beliebige nahe Stellen x und x plus Delta x."],
    [60,"Setze jede Stelle in die neue Koordinate ein und ziehe die beiden Ergebnisse voneinander ab."],
    [67,"Vier x und eins fallen jeweils weg. Es bleibt genau viermal der ursprüngliche Schritt."],
    [73,"Für das gesuchte Integral brauchen wir aber die kleine Breite. Löse also nach Delta x auf."]
  ]},
  {paint:piece,paper:"linen",lines:[
    [80,"Halte die Höhe eines Näherungsrechtecks fest. Ziehe nur seine Breite auseinander."],
    [87,"Das breite Rechteck fasst vier der schmalen. Um aus seinem Beitrag wieder den ursprünglichen zu gewinnen, nimm ein Viertel."],
    [94,"Der gleiche Faktor gilt für jeden Streifen und damit für die ganze Summe. Auch ein negativer Beitrag wird mit einem Viertel gewichtet."]
  ]},
  {paint:print([[0,[first]],[7,["=",a,second]],[14,["=",a,evaluateAt(1,5,"sin u"),"=",a,parens("sin 5 − sin 1")]]]),paper:"tide",lines:[
    [102,"Oben steht die Rechnung in x. Jetzt wechseln wir gleichzeitig den Ausdruck, die Breite und beide Grenzen."],
    [109,"Auf der neuen Achse bleibt der gewöhnliche Kosinus von eins bis fünf. Ein Viertel vor dem Integral gleicht die vierfache Breite aus."],
    [116,"Eine Stammfunktion zum Kosinus ist der Sinus. Setze fünf und eins ein. Die Argumente bleiben im Bogenmaß."],
    [124,"Eine häufige Falle sind die alten Grenzen null und eins neben dem neuen Buchstaben u. Dann würdest du ein ganz anderes Stück der Welle auswerten."]
  ]},
  {paint:row([[0,["F(x) =",a,"sin(4x + 1)"]],[7,["F′(x) =",a,"cos(4x + 1) · 4"]],
    [14,"F′(x) = cos(4x + 1)"]]),paper:"linen",lines:[
    [132,"Prüfe den Faktor unabhängig davon am ursprünglichen Ausdruck. Eine mögliche Stammfunktion ist ein Viertel mal Sinus von vier x plus eins."],
    [139,"Die Kettenregel liefert außen den Kosinus und innen die Vier. Der feste Faktor bleibt stehen."],
    [146,"Das Viertel und die innere Vier heben einander auf. Ohne das Viertel hättest du das Vierfache der geforderten Ableitung."]
  ]},
  {paint:row([[0,"u = kx + c,     k ≠ 0"],[7,"H′(u) = h(u)"],[14,["F(x) =",b,"H(kx + c)"]],
    [21,["F′(x) =",b,"h(kx + c) · k = h(kx + c)"]]]),paper:"meadow",lines:[
    [153,"Allgemein sei k eine feste Zahl ungleich null. Bei k gleich null wäre der innere Ausdruck konstant. Diesen Fall integrierst du wie jede konstante Höhe."],
    [160,"Sei h auf dem betrachteten u-Intervall stetig, H eine Stammfunktion von h."],
    [167,"Setze den linearen Ausdruck in H ein und teile durch k. Das liefert eine Stammfunktion in der ursprünglichen Variablen."],
    [174,"Denn beim Ableiten entsteht der Faktor k wieder. Diese Begründung gilt auch für eine fallende neue Koordinate."]
  ]},
  {paint:({ctx,p,m})=>back(ctx,p,{at:m.range(0,14,linear),caption:"u = 3 − 2x"}),paper:"tide",lines:[
    [181,"Nimm u gleich drei minus zweimal x und die Höhe h(u) gleich u. Wenn x von null bis eins läuft, startet u bei drei und endet bei eins."],
    [188,"Die Marke läuft unten rückwärts. Die geometrische Breite ist positiv. Der gerichtete Schritt Delta u hat das entgegengesetzte Vorzeichen."]
  ]},
  {paint:print([[0,[integral(0,1,"(3 − 2x)"),"= −",frac(1,2),integral(3,1,"u","u")]],
    [7,["=",frac(1,2),integral(1,3,"u","u"),"=",frac(1,2),"· 4 = 2"]],
    [14,[integral("a","b","h(kx + c)"),"=",b,integral("ka + c","kb + c","h(u)","u")]]]),paper:"linen",lines:[
    [196,"Der Faktor ist minus ein Halb. Die Grenzen bleiben in der Reihenfolge der Bewegung, von drei nach eins."],
    [203,"Erst wenn du die Grenzen tauschst, entsteht ein zweites Minus. Das Ergebnis zwei stimmt mit der mittleren Höhe der ursprünglichen Geraden über der Breite eins überein."],
    [211,"Bei jeder linearen Substitution gehören drei Änderungen zusammen. Übersetze den Ausdruck, die gerichtete Breite und beide Grenzen."]
  ]}
],{cover:20});
