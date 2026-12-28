import { sequence } from "../../shared/math/stage/sequence.js";
import { group,label,line,box,arrow,brace,dot } from "../../shared/math/view/draw.js";
import { aperture } from "../../shared/math/view/aperture.js";
import { book } from "../../shared/math/view/book.js";
import { token } from "../../shared/math/material/coin.js";
import { glow } from "../../shared/math/material/fireflies.js";
import { ledger,euros } from "../../shared/math/models/balance.js";
import { mix } from "../../shared/math/core/numbers.js";
import { linear } from "../../shared/math/core/motion.js";
import { lanes } from "../../shared/math/core/lanes.js";
import { arrange,morph } from "../../shared/math/view/algebra.js";

const rows=ledger({initial:200,rate:3,periods:3});
const title=(ctx,p,t,y=49)=>label(ctx,t,380,y,{size:35,color:p.ink,face:"Fraunces",max:710});
function principal({ctx,p,m}){
  const keep=m.range(31,40);
  title(ctx,p,keep===1?"Zum zweiten Jahresanfang":"Zu Beginn   ·   200 €");
  for(let i=0;i<2;i++){
    const x=214+i*332;
    for(let j=0;j<3;j++){
      const n=3*i+j;
      const t=m.stagger(n,.9,12,1.3);
      // The interest comes out from behind the principal, which stays put.
      if(t)token(ctx,x+78*(j-1)*t,mix(195,289,t),34,{text:t>.69?"1":"",silver:true});
    }
    token(ctx,x,160,79,{text:"100"});
    group(ctx,{opacity:m.range(5,9)-keep},()=>label(ctx,"3 %",x+121,151,{size:29,color:p.mark}));
  }
  group(ctx,{opacity:keep},()=>box(ctx,61,72,638,262,null,19,p.mark));
  group(ctx,{opacity:m.range(18,21)},()=>label(ctx,keep>.5?"206 € auf dem Konto":"6 € Zinsen",380,366,{size:34,color:p.mark}));
}
function cents({ctx,p,m}){
  const split=m.range(4,10),lower=m.range(14,20);
  group(ctx,{opacity:m.range(5,10)},()=>{
    box(ctx,39,23,682,109,p.soft,12);
    label(ctx,"200 €",169,76,{size:35,color:p.ink});
    arrow(ctx,[276,77],[467,77],p.mark,3,14);
    label(ctx,"3 %",370,53,{size:24,color:p.mark});
    label(ctx,"6 €",578,76,{size:37,color:p.mark});
  });
  group(ctx,{opacity:1-m.range(2.5,5)},()=>title(ctx,p,"206 €   =   200 €   +   6 €",76));
  for(let i=0;i<6;i++){
    const x=101+111*i;
    const y=mix(166,198,split);
    token(ctx,x,y,40,{text:"1",silver:true});
    group(ctx,{opacity:lower},()=>arrow(ctx,[x,244],[x,274],p.other,2.7,11));
    for(let j=0;j<3;j++){
      const index=i*3+j,t=m.stagger(index,.52,20,1.15);
      const u=x+(j-1)*32;
      group(ctx,{opacity:t},()=>{
        glow(ctx,u,302,43,"#ffdc69",.57);
        token(ctx,u,302,14,{text:"1"});
      });
    }
  }
  title(ctx,p,m.t<20?"6 € aus dem ersten Jahr":m.t<30?"je 3 Cent":"6 · 3 Cent = 18 Cent",362);
}
const data=[["Jahr","Anfang","Zins","Ende"],...rows.map(r=>[r.period,euros(r.start),euros(r.interest),euros(r.value)])];
function accounts({ctx,p,m}){
  const active=m.t<8?1:m.t<20?2:3;
  const start=[0,0,8,20];
  const layout=book(ctx,p,data,{weights:[.6,1.5,1.12,1.5],y:34,h:65,
    show:(i,j)=>!i||!j?1:i>1&&j===1?Number(m.t>=start[i]):m.range(start[i]+(j-1)*2,start[i]+(j-1)*2+1.3),
    active:(i,j)=>i===active&&j===3||j===1&&i>1&&m.t>=start[i]-2.4&&m.t<start[i]});
  for(let i=1;i<=2;i++){
    const end=start[i+1],t=m.range(end-2.4,end-1.6,linear)+m.range(end-1.6,end,linear);
    if(t===0||t===2)continue;
    const from=layout.cell(i,3),to=layout.cell(i+1,1);
    const [x,y]=lanes([from],[to],{first:"y",extent:[188,46]})(0,t);
    // Slip a copy into the still empty row. Keep the entire old row intact.
    const top=from[1]+layout.h/2;
    aperture(ctx,[layout.x,top,layout.width,layout.h],fits=>{
      box(ctx,x-94,y-23,188,46,p.other,12);
      if(fits(x,y,178,32))label(ctx,euros(rows[i-1].value),x,y,{color:p.paper,size:27});
    });
  }
  const msg=["","200,00 € · 0,03 = 6,00 €","6,00 € + 0,18 € = 6,18 €",
    m.t<31?"212,18 € · 0,03 = 6,3654 €":"212,18 € + 6,3654 € ≈ 218,55 €"][active];
  title(ctx,p,msg,351);
}
function factor({ctx,p,m}){
  const formula=parts=>arrange(ctx,parts.map(([id,text,color])=>({id,text,color})),380,77,{size:47});
  const first=formula([["a","K"],["add","+"],["p","0,03",p.other],["times","·"],["k","K"]]);
  const second=formula([["left","("],["a","1"],["add","+"],["p","0,03",p.other],["right",")"],["times","·"],["k","K"]]);
  const third=formula([["p","1,03",p.other],["times","·"],["k","K"]]);
  if(m.t<9)morph(ctx,first,second,m.range(3,8),p);
  else morph(ctx,second,third,m.range(9,14),p);
  for(let i=0;i<=3;i++){
    const x=91+193*i,a=m.stagger(i,4,14,2.8);
    group(ctx,{opacity:a},()=>{
      if(i){
        arrow(ctx,[x-162,208],[x-24,208],p.other,2.8,13);
        label(ctx,"· 1,03",x-93,176,{size:27,color:p.other});
      }
      dot(ctx,x,208,19,p.ink);
      label(ctx,i,x,209,{color:p.paper,size:23});
      label(ctx,i?euros(rows[i-1].value):"200,00 €",x,265,{color:p.ink,size:27});
    });
  }
  group(ctx,{opacity:m.range(30,34)},()=>title(ctx,p,"Kₙ = 200 · 1,03ⁿ",344));
}
function compare({ctx,p,m}){
  const show=m.range(5,10);
  title(ctx,p,"Drei Jahresenden",49);
  book(ctx,p,[["Jahr",1,2,3],["Auszahlung","206,00 €","212,00 €","218,00 €"],
    ["Gutschrift",...rows.map(r=>euros(r.value))]],{
    y:103,h:67,weights:[1.22,1,1,1],size:26,
    active:(i,j)=>j===3&&i!==0,show:(i,j)=>i===2&&j>0?show:1});
  group(ctx,{opacity:show},()=>{
    brace(ctx,562,721,309,14,p.mark,2.5);
    label(ctx,"Unterschied   0,55 €",480,360,{size:31,color:p.mark});
  });
}
sequence([
 {paint:principal,paper:"night",lines:[
  [0,"Die Werkstatt hat 200 Euro übrig. Wir legen sie in einem Rechenmodell zu 3 Prozent Zins pro Jahr an."],
  [8,"Die beiden großen Marken stehen für je hundert Euro. Für jede gibt es am ersten Jahresende drei Euro dazu."],
  [17,"Aus 3 Prozent von 200 Euro werden sechs Euro. Der Zinssatz und der Zinsbetrag sind verschiedene Größen.","200 € · 3/100 = 6 €"],
  [26,"In Klasse sieben haben wir uns die sechs Euro auszahlen lassen. Was würde passieren, wenn sie auf dem Konto blieben?"],
  [35,"Beim nächsten Jahresanfang gehören die sechs Euro zum Guthaben. Es gibt keine weiteren Einzahlungen.","200 € + 6 € = 206 €"],
  [44,"Jetzt muss der ganze Betrag verzinst werden. Wir zerlegen ihn, um selbst die kleinen Teile zu sehen."]
 ]},
 {paint:cents,paper:"dusk",lines:[
  [53,"Wir rechnen wieder mit 3 Prozent. Die erste Rechnung kennen wir schon."],
  [61,"Aus den ursprünglichen 200 Euro entstehen wieder sechs Euro Zins. Unten warten die sechs Euro aus dem Vorjahr."],
  [70,"Jeder dieser Euro besteht aus hundert Cent. Drei Prozent davon sind drei Cent.","1 € · 0,03 = 0,03 €"],
  [78,"Verfolge die kleinen Marken. Jede einzelne steht diesmal für einen Cent."],
  [86,"Sechs Dreiergruppen ergeben achtzehn Cent. Das ist der Zins auf den früheren Zins, der Zinseszins."],
  [95,"Am zweiten Jahresende kommen also sechs Euro und achtzehn Cent neu dazu.","206 € + 6,18 € = 212,18 €"],
  [104,"Hätten wir nur die 200 Euro verzinst, würden diese achtzehn Cent fehlen."]
 ]},
 {paint:accounts,paper:"linen",lines:[
  [112,"Im Buch erscheint für jedes Jahr genau eine Zeile. Der Endbetrag wandert an den Anfang der nächsten Zeile."],
  [120,"Im zweiten Jahr ist die erste Gutschrift schon dabei. Sie wird beim Addieren nicht noch einmal erfasst."],
  [130,"Nun beginnt das dritte Jahr bei 212,18 Euro. Wir setzen wieder denselben Prozentsatz ein."],
  [139,"Die dritte Rechnung liefert 6,3654 Euro Zins. Wir behalten intern alle Stellen und runden nur die Anzeige."],
  [148,"Die dritte Nachkommastelle ist fünf. Deshalb wird aus 218,5454 Euro auf Cent gerundet 218,55 Euro."]
 ]},
 {paint:factor,paper:"tide",lines:[
  [158,"Nenne den jeweiligen Anfangsbetrag K. Zur ganzen Summe kommen drei Hundertstel derselben Summe hinzu.","K + 0,03 · K"],
  [167,"Klammere K aus. Die nächste Summe entsteht durch Multiplikation mit dem Faktor 1,03.","Kₙ₊₁ = 1,03 · Kₙ"],
  [175,"Noch vor der ersten Gutschrift sind null Jahre vergangen. Wir starten bei Index null mit 200 Euro."],
  [183,"Drei Jahresenden bedeuten drei Multiplikationen mit demselben Faktor. Die Hochzahl zählt diese Wiederholungen.","200 · 1,03 · 1,03 · 1,03 = 200 · 1,03³"],
  [193,"Bei unverändertem Jahreszins, ohne Auszahlungen, weitere Einlagen oder Zwischenrundung gilt das für jede ganze Jahreszahl n ab null."]
 ]},
 {paint:compare,paper:"clay",lines:[
  [203,"Vergleiche das gesamte Geld. Oben bleiben 200 Euro auf dem Konto. Jede Auszahlung legen wir unverzinst daneben."],
  [212,"Unten bleibt der Zins auf dem Konto. Nach drei Jahren beträgt der Unterschied gerundet 55 Cent."],
  [221,"Bei einer Auszahlung bleibt der jährliche Zinsbetrag gleich. Bei Gutschrift bleibt der Faktor gleich."],
  [230,"Die Werkstatt möchte jetzt nach jedem Jahreszins noch zehn Euro einzahlen. Wann verdienen die ersten zehn Euro selbst Zinsen?"]
 ]}
],{cover:90});
