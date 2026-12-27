import { sequence } from "../../shared/math/stage/sequence.js";
import { terrarium } from "../../shared/math/material/terrarium.js";
import { unfurl } from "../../shared/math/material/unfurl.js";
import { firstPair } from "../../shared/math/models/forecast.js";
import { plane } from "../../shared/math/models/plane.js";
import { curve } from "../../shared/math/view/plot.js";
import { line,group,dot,box,label } from "../../shared/math/view/draw.js";

const glass=terrarium();
const model=firstPair(8,12),g=plane([0,3],[0,30],[171,62,405,231]);
const graphs=[model.linear,model.geometric,t=>24-16*.75**t];
const ink=["#ffdb84","#e7a5ff","#9df2e4"],dashes=[[],[12,6],[3,7]];
function view({ctx,m,index}){
  const u=m.range(0,21);
  const settle=m.range(19,31);
  glass(ctx,{light:0,mist:.65-.44*settle},()=>{
    for(let i=0;i<11;i++){
      const side=i%2?1:-1,d=.14+.083*i,stage=.52+.45*u;
      unfurl(ctx,{x:380+side*d*86,y:322,seed:172+i,tint:i%3,stage:stage-.01*i,
        length:277-i*8,lean:side*d*.94,bend:side*(.21+.03*i)});
    }
  });
  group(ctx,{opacity:settle},()=>{
    box(ctx,101,32,552,302,"#0c292dd4",47);
    line(ctx,[g.point(0,30),g.point(0,0),g.point(3,0)],"#e5f8dd",2.3);
    for(let x=0;x<=3;x++)label(ctx,"Tag "+x,g.x(x),314,{size:21,color:"#fff2c3"});
    for(const y of [8,12]){
      line(ctx,[g.point(0,y),g.point(3,y)],"#e5f8dd70",1.3,[5,6]);
      label(ctx,y,143,g.y(y),{size:24,color:"#fff2c3"});
    }
    label(ctx,"cm²",145,76,{size:20,color:"#fff2c3"});
    for(const [i,fn] of graphs.entries()){
      const a=m.range([36,46,57][i],[44,54,65][i]);
      if(a)curve(ctx,g,fn,ink[i],{start:0,end:a*3,dash:dashes[i],width:4.7});
    }
    for(const [i,y] of [8,12].entries()){
      const a=m.stagger(i,7,22,3);
      dot(ctx,...g.point(i,y),a*9,"#fffdef","#2e6d54",3);
    }
    if(index>=7)for(const [i,fn] of graphs.entries())dot(ctx,...g.point(3,fn(3)),7,ink[i],"#133d3e",2);
  });
}
sequence([{paint:view,lines:[
  [0,"Erinnerst du dich an das Glas vom Jahresanfang? Ein Farn rollt sich ins Licht."],
  [10,"Damals haben wir Wedel gezählt. Jetzt betrachten wir, wie viel Fläche sie in einer Aufnahme von oben bedecken."],
  [20,"Zwei Messwerte aus unserem Modell liegen vor. Am ersten Morgen, Tag null, sind es acht Quadratzentimeter."],
  [28,"Einen Tag später sind es zwölf. Wir markieren beide Werte auf dem Glas."],
  [36,"Wenn jeden Tag dieselbe Fläche hinzukommt, läuft die Spur gerade weiter."],
  [46,"Wenn jeden Tag derselbe Anteil hinzukommt, biegt sich die zweite Spur nach oben."],
  [57,"Wenn dagegen der freie Platz entscheidend ist, kann der tägliche Zuwachs schrumpfen."],
  [68,"Alle drei Kurven treffen beide Messpunkte. Weiter rechts entfernen sie sich voneinander."],
  [79,"Welche trägt über den nächsten Tag? Die nächste Zahl lassen wir erst einmal verdeckt."],
  [87,"Halte deine Vorhersage fest, bevor du nachsiehst."]
]}],{cover:20});
