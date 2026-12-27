import { sequence } from "../../shared/math/stage/sequence.js";
import { group,label,line,dot,box } from "../../shared/math/view/draw.js";
import { mosaic } from "../../shared/math/view/root-tiles.js";
import { bracket } from "../../shared/math/view/bracket.js";
import { proofLines } from "../../shared/math/view/reason.js";
import { decimal } from "../../shared/math/view/plot.js";
import { bisectRoot,heron,fixed,power } from "../../shared/math/models/roots.js";
import { mix } from "../../shared/math/core/numbers.js";
const halves=bisectRoot(7,2,3,14).rows;
const roots=heron(7,3,3);
function river({ctx,p,m}){
  const u=Math.max(0,m.t-12),i=Math.min(3,Math.floor(u/16));
  const {lo,hi,mid,test}=halves[i],next=halves[i+1];
  const k=m.after(12+16*i),settle=k.range(9,14);
  const a=mix(lo.number(),next.lo.number(),settle),b=mix(hi.number(),next.hi.number(),settle);
  label(ctx,"√7",380,36,{size:35,color:p.ink});
  bracket(ctx,p,{start:2,end:3,lo:a,hi:b,y:141,time:m.reduced?0:m.t,
    low:decimal(a,4),high:decimal(b,4),probe:mid.number(),mark:k.range(0,2)*(1-k.range(9,11))});
  if(m.t<12){
    label(ctx,"2² = 4    <    7    <    9 = 3²",380,284,{size:37,color:p.other});
    label(ctx,"2 < √7 < 3",380,351,{size:36,color:p.ink});
    return;
  }
  const rel=test.n<0?"<":">";
  const formula=decimal(mid.number())+"² = "+decimal(power(mid).number(),8)+" "+rel+" 7";
  label(ctx,"Mitte   "+decimal(mid.number()),380,254,{color:p.other,size:31});
  group(ctx,{opacity:k.range(3,5)},()=>label(ctx,formula,380,307,{color:p.ink,size:32}));
  group(ctx,{opacity:k.range(11,14)},()=>label(ctx,decimal(next.lo.number())+" < √7 < "+decimal(next.hi.number()),380,362,{color:p.mark,size:30}));
}
function nesting({ctx,p,m}){
  label(ctx,"Schritt",85,39,{color:p.ink,size:24});
  label(ctx,"2",185,39,{color:p.ink,size:25});label(ctx,"3",563,39,{color:p.ink,size:25});
  label(ctx,"Breite",666,39,{color:p.ink,size:24});
  for(let i=0;i<6;i++){
    const y=85+52*i;
    const {lo,hi}=halves[i];
    group(ctx,{opacity:m.stagger(i,1.8,-1,1.4)},()=>{
      label(ctx,String(i),82,y,{size:29,color:p.ink});
      line(ctx,[[185,y],[563,y]],p.grid,2);
      const a=185+378*(lo.number()-2),b=185+378*(hi.number()-2);
      line(ctx,[[a,y],[b,y]],p.other,8);
      for(const x of [a,b])dot(ctx,x,y,6,p.glow,p.ink,1.6);
      label(ctx,String(hi.sub(lo)),666,y,{size:28,color:p.mark});
    });
  }
}
function heronTile({ctx,p,m}){
  const i=m.t<24?0:m.t<43?1:2;
  const r=roots[i],t=m.after([0,24,43][i]);
  const k=i===0?0:t.range(0,5);
  const x=mix(roots[Math.max(i-1,0)].x.number(),r.x.number(),k),y=7/x;
  const unit=99,left=237-unit*x/2,base=198+unit*y/2;
  mosaic(ctx,p,{x:left,y:base,w:x,h:y,unit,mode:"blue",caption:"A = 7",size:37});
  if(!i||k===1){
    label(ctx,String(r.x),237,base+32,{size:28,color:p.ink});
    label(ctx,String(r.other),left-12,193,{size:25,color:p.ink,align:"right",max:left-20});
  }
  label(ctx,"Schritt "+i,563,58,{color:p.mark,size:27});
  label(ctx,"x  ≈  "+fixed(r.x,6),562,131,{color:p.ink,size:31});
  label(ctx,"7/x  ≈  "+fixed(r.other,6),562,195,{color:p.ink,size:31});
  group(ctx,{opacity:t.range(i===0?12:6,i===0?16:9)},()=>{
    box(ctx,418,248,303,116,p.soft,14);
    label(ctx,"Mittelwert",569,280,{size:25,color:p.ink});
    label(ctx,"≈ "+fixed(r.next,7),569,326,{size:31,color:p.mark});
  });
}
function finish({ctx,p,m}){
  const r=roots[2];
  const zoom=m.range(4,11);
  const center=(r.lo.number()+r.hi.number())/2;
  const start=center-(center-2)*((center-2.6456)/(center-2))**zoom;
  const end=center+(3-center)*((2.6459-center)/(3-center))**zoom;
  label(ctx,"Heron  ·  Schritt 2",380,47,{color:p.ink,size:30});
  bracket(ctx,p,{start,end,lo:r.lo.number(),hi:r.hi.number(),low:String(r.lo),high:String(r.hi),
    time:m.reduced?0:m.t,y:166,size:27});
  label(ctx,"336/127  <  √7  <  127/48",380,289,{size:35,color:p.ink});
  group(ctx,{opacity:m.range(13,16)},()=>label(ctx,"Breite < 0,0002",380,353,{size:31,color:p.mark}));
}
sequence([
 {paper:"tide",paint:river,lines:[
   [0,"Wir suchen die positive Zahl mit Quadrat sieben. Zwei ist zu klein, drei zu groß."],
   [6,"Die beiden Ufer markieren die Grenzen. Dazwischen liegt die gesuchte Zahl."],
   [12,"Teste die Mitte. Zwei Komma fünf zum Quadrat ergibt sechs Komma zwei fünf."],
   [20,"Das Quadrat ist kleiner als sieben. Wir dürfen das linke Ufer bis zur Mitte verschieben."],
   [28,"Die neue Mitte ist zwei Komma sieben fünf. Das Quadrat liegt über sieben."],
   [36,"Die Mitte war zu groß. Diesmal rückt das rechte Ufer heran."],
   [44,"Die nächste Mitte ist 2,625. Ihr Quadrat ist etwas kleiner als sieben."],
   [52,"Also rückt das linke Ufer nach rechts. Die Wurzel bleibt eingeschlossen."],
   [60,"Bei 2,6875 liegt das Quadrat über sieben."],
   [68,"Wieder kann das rechte Ufer ein Stück nach links wandern. Wir haben die Breite schon viermal halbiert."]
 ]},
 {paper:"linen",paint:nesting,lines:[
   [76,"Legen wir die Intervalle untereinander. Jedes liegt ganz in seinem Vorgänger."],
   [83,"Das nennt man Intervallschachtelung. Die Breite wird hier mit jedem Schritt halbiert."],
   [90,"Ein ausreichend schmales Intervall lässt sich für jede gewünschte Genauigkeit erreichen. Gibt es einen Weg, der hier schneller eng wird?"]
 ]},
 {paper:"meadow",paint:heronTile,lines:[
   [100,"Beim Heron-Verfahren beginnen wir mit einem Rechteck der Fläche sieben. Die erste Seite wählen wir drei."],
   [106,"Die zweite Seite muss dann sieben Drittel lang sein. Ist die eine zu lang für ein Quadrat, ist die andere zu kurz."],
   [114,"Nimm beide Längen zusammen und teile durch zwei. Ihr Mittel ist acht Drittel. Das ist unsere nächste Schätzung.","(3 + 7/3) / 2 = 8/3"],
   [124,"Wir machen acht Drittel zur neuen Breite. Die Höhe folgt aus sieben durch diese Breite. Die Fläche bleibt sieben."],
   [131,"Die neue Höhe ist einundzwanzig Achtel. Beide Seiten sind bereits fast gleich lang.","7 : (8/3) = 21/8"],
   [138,"Wieder mitteln. Für die nächste Breite erhalten wir den Bruch 127 durch 48."],
   [145,"Die neue Höhe ist 336 durch 127. Im Bild ist das Rechteck kaum noch vom Quadrat zu unterscheiden."],
   [154,"Die Zahlen zeigen noch einen Unterschied. Die Zeichnung allein könnte uns über die Genauigkeit täuschen."]
 ]},
 {paper:"linen",paint:({ctx,p,m})=>proofLines(ctx,p,m,[
   [-1,"x > 0,   y = 7/x","Rechteck"],
   [7,"x · y = 7","Fläche fest"],
   [14,"m = (x + y)/2","Mittelwert"],
   [21,"m² − 7 = (x − y)²/4","binomische Formel"],
   [28,"m ≥ √7 ≥ 7/m","neue Grenzen"]
 ],{top:48,size:34}),lines:[
   [162,"Warum bleibt die Wurzel zwischen den Seiten? Wären beide kleiner, wäre die Fläche kleiner als sieben."],
   [169,"Wären beide größer, wäre auch das Produkt größer als sieben. Die zwei Seiten schließen die Wurzel ein."],
   [176,"Nennen wir den neuen Mittelwert m. Sein Quadrat ist das Quadrat der Summe geteilt durch vier."],
   [183,"Ziehe sieben ab, also das Produkt x mal y. Es bleibt ein Viertel vom Quadrat der Differenz. Das ist niemals negativ.","(x² + 2xy + y² − 4xy) / 4"],
   [190,"Daher ist m mindestens so groß wie die Wurzel, die neue andere Seite höchstens so groß."]
 ]},
 {paper:"tide",paint:finish,lines:[
   [197,"Zurück zum zweiten Schritt. Sehen die zwei Ufer wie ein Strich aus? Wir vergrößern jetzt nur den Ausschnitt."],
   [206,"Die Brüche bleiben exakt dieselben. Hier ist ihre Differenz schon kleiner als zwei Zehntausendstel."],
   [213,"Für eine sichere Rundung müssen beide Grenzen im selben Rundungsbereich liegen. Das prüfen wir als Nächstes."]
 ]}
],{cover:109});
