import { film } from "../../shared/math/stage/film.js";
import { group,box,label,brace,line,arrow } from "../../shared/math/view/draw.js";
import { hazelnut,seedBox,twine } from "../../shared/math/material/nut.js";
import { arrange,morph } from "../../shared/math/view/algebra.js";
import { mix } from "../../shared/math/core/numbers.js";
import { toss } from "../../shared/math/core/motion.js";

// Preserve each nut's identity as the same three groups are viewed in a second order.
function crates({ctx,w,p,m}){
  const sort=m.range(54,63)-m.range(80,86);
  const more=m.range(86,92)-m.range(100,105);
  const missing=m.range(151,157)-m.range(170,178);
  const focus=m.range(25,28)-m.range(42,46);
  const symbolic=m.range(105,115);
  const low=m.range(115,122);
  const pairY=mix(265,303,sort)-low*60;
  group(ctx,{opacity:1-m.range(181,185)},()=>{
    for(let k=0;k<3;k++){
      const origin=138+242*k;
      const x=origin-98, y=40-low*25;
      const fade=m.arrive(0.06+k*1.1,2.4);
      const lost=k===0?0:missing;
      group(ctx,{opacity:fade*(1-sort)},()=>{
        seedBox(ctx,x,y,196,292-low*50);
        if(k===0) group(ctx,{opacity:focus},()=>box(ctx,x-7,y-7,210,306,null,13,p.mark));
      });
      const centerX=mix(origin,106+k*194,sort);
      for(let j=0;j<6;j++){
        const num=k*6+j;
        const x=origin-32+64*(j%2);
        const y=95+58*Math.floor(j/2)-low*30-14*more;
        const orderX=175+136*(j%4);
        const orderY=55+72*k;
        const alpha=fade*(j>=4?more:1)*(1-symbolic);
        const f=j<4?sort:0;
        const dest=toss([x,y],[orderX,orderY],24,f);
        group(ctx,{opacity:alpha},()=>hazelnut(ctx,dest[0],dest[1],32,num));
      }
      group(ctx,{opacity:symbolic},()=>{
        box(ctx,origin-73,64-low*10,146,122-low*24,p.paper,8);
        label(ctx,"x",origin,125-low*23,{color:p.ink,size:63,face:"Fraunces"});
      });
      group(ctx,{opacity:fade},()=>{
        const X=centerX+sort*47;
        const Y=pairY+lost*98;
        if(lost>0) box(ctx,X-76,Y-41,152,82,p.glow,9);
        for(let j=0;j<2;j++) hazelnut(ctx,X-29+j*58,Y,33,k*6+19+j);
        twine(ctx,X,Y,64,33);
      });
      group(ctx,{opacity:fade*(1-sort)*m.range(6,9)*(1-low)},()=>{
        const loose=symbolic>0.5?"x":more>0.5?"6":"4";
        label(ctx,loose+" + 2",origin,365,{color:p.ink,size:31,face:"Fraunces"});
      });
    }
    group(ctx,{opacity:sort},()=>{
      label(ctx,"3 · 4",661,130,{color:p.ink,size:34,face:"Fraunces"});
      label(ctx,"3 · 2",672,305,{color:p.mark,size:34,face:"Fraunces"});
      line(ctx,[[55,236],[706,236]],p.ink,1.5,[4,6]);
    });
    group(ctx,{opacity:m.range(34,40)*(1-sort)*(1-m.range(86,90))},()=>{
      brace(ctx,34,726,28,-15,p.mark,3);
    });
    group(ctx,{opacity:low*(1-m.range(149,152))},()=>{
      label(ctx,"3",237,349,{color:p.mark,size:46,face:"Fraunces"});
      label(ctx,"(",290,349,{color:p.ink,size:46,face:"Fraunces"});
      label(ctx,"x",343,349,{color:p.ink,size:46,face:"Fraunces"});
      label(ctx,"+",406,349,{color:p.ink,size:40,face:"Fraunces"});
      label(ctx,"2",468,349,{color:p.ink,size:46,face:"Fraunces"});
      label(ctx,")",522,349,{color:p.ink,size:46,face:"Fraunces"});
      for(const [to,when] of [[343,122],[468,132]]) {
        const f=m.range(when,when+4);
        group(ctx,{opacity:f},()=>{
          const pts=Array.from({length:36},(_,i)=>{
            const q=i/35*f;
            return [mix(241,to,q),319-(when===122?26:44)*4*q*(1-q)];
          });
          line(ctx,pts,p.mark,3);
          arrow(ctx,pts[32],pts[35],p.mark,4,9);
        });
      }
    });
    group(ctx,{opacity:missing},()=>{
      label(ctx,"Nur ein Paar gezählt",177,321,{size:23,color:p.mark});
      line(ctx,[[285,377],[700,377]],p.mark,3);
    });
  });
}
function law({ctx,p,m}){
  if(m.t<185) crates({ctx,p,m});
  const terms=(symbols,Y)=>arrange(ctx,symbols.map((text,i)=>({text,id:i,color:i===0||i===6||i===9?p.mark:p.ink})),380,Y,{size:46,maxWidth:675,gap:12});
  const original=["3","(","x","+","2",")","=","3x","+","3 · 2"];
  const rule=["a","(","b","+","c",")","=","ab","+","ac"];
  group(ctx,{opacity:m.range(182,185)},()=>{
    morph(ctx,terms(original,87),terms(rule,87),m.range(185,190),p);
    line(ctx,[[80,144],[680,144]],p.grid,2);
  });
  group(ctx,{opacity:m.range(191,194)},()=>{
    for(let i=0;i<3;i++){
      const x=127+i*195, y=199;
      box(ctx,x,y,150,78,p.soft,6,p.ink);
      const out=m.range(195,199);
      label(ctx,"x",x+mix(75,44,out),y+36,{color:p.ink,size:38,face:"Fraunces"});
      group(ctx,{opacity:out},()=>label(ctx,"− 2",x+104,y+36,{color:p.mark,size:32}));
      for(let j=0;j<2;j++) group(ctx,{opacity:out},()=>hazelnut(ctx,x+45+j*48,239+out*92,22,i*2+j));
    }
    group(ctx,{opacity:m.range(200,204)},()=>brace(ctx,142,651,361,18,p.mark,3));
  });
}
film({paper:"linen",cues:[
  [0,"Drei kleine Kisten werden zur Ernte gefüllt. Jede bekommt genau denselben Inhalt."],
  [7,"Oben liegen jeweils vier lose Haselnüsse. Weiter unten liegt ein Paar mit einer Schlaufe."],
  [16,"Du kannst erst die Nüsse einer Kiste zählen. Vier lose und zwei gebundene ergeben sechs.","4 + 2 = 6"],
  [26,"Schau auf den Rand aus Holz. Er hält die vier und die zwei als Gruppe zusammen.","(4 + 2)"],
  [35,"Von dieser ganzen Gruppe gibt es drei Exemplare. In der Rechnung übernimmt die Klammer die Aufgabe des Randes.","3 · (4 + 2)"],
  [45,"Dreimal sechs sind achtzehn. Die Schlaufen bleiben zu. Es geht jetzt auch anders.","3 · 6 = 18"],
  [54,"Wir sortieren nach Art. Jede Kiste gibt eine Reihe mit vier losen Nüssen ab. Die Paare bleiben unten."],
  [64,"Die drei Viererreihen geben zwölf. Die drei Paare ergeben weitere sechs.","3 · 4 + 3 · 2"],
  [73,"Es sind dieselben achtzehn Nüsse. Nur die Ordnung hat sich verändert.","3 · (4 + 2) = 12 + 6"],
  [81,"Zurück in die Kisten. Als Nächstes ändern wir, was jeweils lose darin liegt."],
  [86,"Je zwei lose Nüsse kommen hinzu. Nun hat jede Kiste sechs lose und weiterhin zwei gebundene."],
  [94,"Du kannst wieder kistenweise zählen oder nach losen und gebundenen Nüssen trennen.","3 · (6 + 2) = 18 + 6"],
  [102,"Ob vier, sechs oder eine andere Anzahl, die beiden Zählweisen stimmen überein."],
  [109,"Verdecken wir die losen Nüsse. Das x steht für dieselbe unbekannte Anzahl in jeder Kiste.","x + 2"],
  [118,"Drei Kisten. Was geschieht mit der Drei, wenn die Klammer verschwindet?","3 · (x + 2)"],
  [125,"Jede Kiste enthält x lose Nüsse. Das ergibt x plus x plus x, also dreimal x.","x + x + x = 3x"],
  [133,"Jede Kiste enthält auch zwei gebundene Nüsse. Die Drei gehört deshalb genauso zur Zwei.","2 + 2 + 2 = 3 · 2"],
  [142,"Verteile den Faktor auf beide Teile. Das heißt Distributivgesetz.","3(x + 2) = 3x + 6"],
  [151,"Angenommen, du schreibst nur dreimal x plus zwei. Wie viele Paare hast du berücksichtigt?","3x + 2  ?"],
  [159,"Ein Paar. Die beiden anderen liegen außerhalb deiner Zählung. Vier Nüsse fehlen.","3x + 2 + 4"],
  [170,"Wir nehmen beide Paare wieder auf. Jetzt stimmt die Rechnung für jede mögliche Anzahl x.","3x + 6"],
  [181,"Für die Anzahl der Kisten, die Zahl der losen Nüsse und die Zahl im Bündel dürfen wir Buchstaben einsetzen."],
  [188,"Für ganze Anzahlen erklärt das Bild den Satz. Als Rechengesetz gilt er auch für Brüche und negative Zahlen.","a(b + c) = ab + ac"],
  [195,"Nimm nun aus jeder von drei Gruppen zwei Nüsse weg. Jede Gruppe muss dafür mindestens zwei enthalten.","3(x − 2)"],
  [202,"Insgesamt fehlen dreimal zwei. Auch ein Minuszeichen wird beim Verteilen mitgenommen.","3(x − 2) = 3x − 6"]
].map(([at,say,math])=>({at,say,math,paint:at<181?crates:law}))});
