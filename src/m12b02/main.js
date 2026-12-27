import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { productChange } from "../../shared/math/models/product-change.js";
import { productTiles } from "../../shared/math/view/product-change.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { frac,pow,notation,parens,tint } from "../../shared/math/view/notation.js";
import { group,label,line,box } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const plot=productChange(6,4,2,1);
function pieces({ctx,p,m}){
  const k=[m.range(8,13),m.range(16,21),m.range(25,30)];
  const shift=16*m.range(31,35);
  productTiles(ctx,p,plot,{x:163,y:332,unit:51,open:k,shift,colors:[p.other+"32",p.other+"66",p.mark+"66",p.glow]});
  notation(ctx,p,m.t<8?["A = uv"]:m.t<16?["vΔu"]:m.t<25?["vΔu + uΔv"]:["ΔA = vΔu + uΔv + ΔuΔv"],
    380,23,{size:31,width:705,height:41});
}
function difference({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["Δu = u(x+h) − u(x)"],"ebenso für v"],
    [8,["A(x+h) = (u+Δu)(v+Δv)"],"neues Produkt"],
    [16,["= uv + vΔu + uΔv + ΔuΔv"],"vier Teile"],
    [25,["ΔA = vΔu + uΔv + ΔuΔv"],"altes uv weg"]
  ],{size:37});
}
const shrinking=track([0,1],[9,1],[15,.5],[22,.5],[30,.1],[37,.1],[46,.01]);
function size({ctx,p,m}){
  const h=Math.round(m.at(shrinking)*1000)/1000,f=productChange(6,4,2*h,h);
  productTiles(ctx,p,f,{x:56,y:305,unit:47,edges:false,names:["24",null,null,null]});
  for(const [i,t] of ["8h","6h","2h²"].entries()){
    const color=[p.other,p.mark,p.ink][i];
    label(ctx,t,501,103+66*i,{size:31,color,align:"left"});
    label(ctx,decimal(f.parts[i].number(),6),716,103+66*i,{size:29,color,align:"right"});
  }
  label(ctx,"h = "+decimal(h,3)+" min",267,41,{size:27,color:p.ink});
  label(ctx,"ΔA = "+decimal(f.change.number(),6)+" m²",379,355,{size:32,color:p.ink});
}
function quotient({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["ΔA = 8h + 6h +",tint("2h²",p.mark)],"h in min"],
    [8,[frac("ΔA","h"),"= 8 + 6 +",tint("2h",p.mark)],"h ≠ 0"],
    [18,["h = 0,1   ⇒",frac("ΔA","h"),"= 14,2"],"m²/min"],
    [27,["h → 0      ⇒",frac("ΔA","h"),"→ 14"],"m²/min"]
  ],{size:36});
}
function rule({ctx,p,m}){
  const du=frac("Δu","h"),dv=frac("Δv","h");
  mathLines(ctx,p,m,[
    [0,[frac("ΔA","h"),"= v",du,"+ u",dv,"+",du,"Δv"]],
    [10,[du,"→ u′       ",dv,"→ v′"],"Ableitungen"],
    [19,["Δv = h ·",dv,"→ 0"],"v stetig"],
    [28,[du,"· Δv → u′ · 0 = 0"],"Eckbeitrag"],
    [37,["(uv)′ = u′v + uv′"],"Produktregel"]
  ],{size:38});
}
function signed({ctx,p,m}){
  const a=productChange(6,4,2,-1);
  const x=84,y=293,k=52;
  box(ctx,x,y-k*4,k*6,k*4,p.other+"36",0,p.other);
  const open=m.range(1,7);
  box(ctx,x+k*6,y-k*4,k*2*open,k*4,p.other+"86",0,p.other);
  group(ctx,{opacity:m.range(8,13)},()=>{
    box(ctx,x,y-k*4,k*6,k,p.mark+"97",0,p.mark);
    box(ctx,x+k*6,y-k*4,2*k,k,p.mark+"d0",0,p.mark);
    for(let i=0;i<16;i++){
      const left=x+k*i*.5;
      line(ctx,[[left,y-3*k],[left+k*.5,y-4*k]],p.ink,1.8);
    }
    line(ctx,[[x,y-3*k],[x+8*k,y-3*k],[x+8*k,y],[x,y],[x,y-3*k]],p.ink,3.8);
  });
  const ink=[p.other,p.mark,p.mark];
  for(const [i,z] of a.parts.entries()){
    if(i>0&&m.t<8)continue;
    label(ctx,(i?"− ":"+ ")+Math.abs(z.number()),617,107+72*i,{size:34,color:ink[i]});
  }
  label(ctx,"zuvor 6 · 4 = 24",241,220,{size:28,color:p.ink});
  group(ctx,{opacity:m.range(15,18)},()=>label(ctx,"8 · 3 = 24     →     ΔA = 0",380,352,{size:33,color:p.ink}));
}
function example({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["u(x) = x      v(x) = x"],"zwei Faktoren"],
    [8,[parens(pow("x",2)),"′ = 1 · x + x · 1"],"beide Beiträge"],
    [16,["= 2x"],"bekannte Regel"],
    [24,["1 · 1 = 1    ≠    2 · 3"],"Probe bei x = 3"]
  ],{size:38});
}
sequence([
  {paint:pieces,paper:"meadow",lines:[
    [0,"Die Lichtung hat Breite u und Tiefe v. Beide hängen von unserem Zeitpunkt ab. Wir betrachten zunächst den alten Flächeninhalt."],
    [8,"Wächst die Breite um Δu, hat der rechte Streifen zunächst noch die alte Tiefe v."],
    [16,"Wächst zugleich die Tiefe um Δv, rechnen wir den oberen Streifen mit der alten Breite u."],
    [25,"Übrig bleibt das Eckstück. Dort treffen die beiden Änderungen aufeinander.","Δu · Δv"],
    [33,"Stelle dir die drei neuen Stücke auseinandergezogen vor. Keines wird doppelt gezählt."]
  ]},
  {paint:difference,paper:"linen",lines:[
    [40,"Sei x die alte Stelle und h die Schrittweite. Zur Abkürzung stehen u und v für die Funktionswerte an der alten Stelle."],
    [48,"Am neuen Zeitpunkt steht jeder Faktor mit seiner Änderung in einer Klammer. Multipliziere die beiden Klammern."],
    [56,"Die vier Produkte im Ergebnis entsprechen dem alten Rechteck, zwei Säumen und der Ecke."],
    [65,"Um die Änderung zu bekommen, ziehen wir das alte Produkt ab. Bisher ist alles exakt. Wir haben keine kleine Fläche weggelassen."]
  ]},
  {paint:size,paper:"tide",lines:[
    [74,"Zu Beginn sind die Seiten sechs und vier Meter lang. Pro Minute wächst die Breite um zwei Meter, die Tiefe um einen.","Δu = 2h     Δv = h"],
    [83,"Nach einer Minute haben die Streifen acht und sechs Quadratmeter. Die Ecke hat zwei. Halbiere die Zeitspanne."],
    [91,"Beide Streifen haben jetzt die halbe Fläche. Bei der Ecke haben sich beide Seiten halbiert. Sie hat nur noch ein Viertel ihrer vorherigen Fläche."],
    [100,"Bei einer Zehntelminute sind die Streifen zehnmal kleiner, die Ecke ist hundertmal kleiner als nach der vollen Minute."],
    [109,"Auf der Zeichnung verschwindet sie bald. Rechnerisch gehört sie bei jeder positiven Schrittweite noch dazu."],
    [116,"Was geschieht, wenn wir die Änderung pro Minute betrachten?"]
  ]},
  {paint:quotient,paper:"linen",lines:[
    [123,"Schreibe die drei Flächen als Terme in h. Die ersten beiden wachsen linear mit der Zeitspanne. Die Ecke wächst quadratisch."],
    [131,"Teile alle drei Terme durch h. Jetzt vergleichen wir Raten. Von der Ecke bleibt noch ein Beitrag proportional zu h."],
    [141,"Bei einem Zehntel Minute kommen wir auf 14,2 Quadratmeter pro Minute. Das ist die mittlere Rate des kurzen Abschnitts."],
    [150,"Erst im Grenzwert verschwindet der Eckbeitrag. Die momentane Flächenänderung am Start beträgt vierzehn Quadratmeter pro Minute."]
  ]},
  {paint:rule,paper:"night",lines:[
    [159,"Die Seiten müssen nicht gleichmäßig wachsen. Nimm zwei Funktionen, die bei x differenzierbar sind. Teile die vollständige Differenz durch h."],
    [169,"Die beiden bekannten Differenzenquotienten haben endliche Grenzwerte. Sie liefern die Ableitungen an der Stelle x."],
    [178,"Außerdem geht Δv gegen null. Denn es ist h mal der zweite Quotient, und dessen Grenzwert ist endlich."],
    [187,"Im Eckterm steht nun der erste Quotient mal Δv. Ein endlicher Grenzwert mal null ergibt null."],
    [196,"Übrig bleiben zwei Summanden. Leite jeweils einen Faktor ab und lasse den anderen an der alten Stelle stehen."]
  ]},
  {paint:signed,paper:"clay",lines:[
    [205,"Die algebraische Rechnung verträgt auch negative Änderungen. Erhöhe sechs auf acht und senke vier auf drei.","Δu = 2     Δv = −1"],
    [213,"Rechts kommen acht hinzu. Oben müssen wir sechs und an der Ecke noch zwei abziehen.","8 − 6 − 2 = 0"],
    [221,"Beide Rechtecke haben vierundzwanzig Flächeneinheiten. Ohne das Vorzeichen der Ecke ginge die Rechnung nicht auf."]
  ]},
  {paint:example,paper:"meadow",lines:[
    [228,"Eine letzte Probe. Schreibe x zum Quadrat als Produkt von x mit sich selbst."],
    [236,"Jeder Faktor hat Ableitung eins. Jeweils der andere Faktor bleibt als x stehen."],
    [244,"Die Summe ist zweimal x, wie schon aus der Potenzregel bekannt."],
    [252,"Die Ableitungen bloß zu multiplizieren gäbe bei drei eins statt sechs."]
  ]}
],{cover:36});
