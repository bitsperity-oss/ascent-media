import { sequence } from "../../shared/math/stage/sequence.js";
import { decimalLens } from "../../shared/math/models/decimal-lens.js";
import { millimetre } from "../../shared/math/scenes/millimetre.js";
import { wovenScale } from "../../shared/math/view/woven-scale.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { label,box,line,dot,group } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";

const table=forestTable(),lens=millimetre();
const x=69,w=622,h=63,ink="#123b33",ivory="#fff2cb";
function band(ctx,p,y,n,extra=0,inkColor="#136657"){
  const pos=x+w*n/100;
  wovenScale(ctx,p,x,y,w,h,{parts:10,count:n/10,extra:100,progress:extra,ink:inkColor});
  if(n>0){
    line(ctx,[[pos,y-16],[pos,y+h+11]],ink,6);
    line(ctx,[[pos,y-16],[pos,y+h+10]],"#ffd167",2.4);
    dot(ctx,pos,y-14,6,ivory,ink,2.4);
  }
  for(const [u,caption] of [[x,"0"],[x+w,"1 cm"]]){
    box(ctx,u-48,y+h+8,96,39,ink,7);
    label(ctx,caption,u,y+h+28,{color:ivory,size:29,weight:580});
  }
}
function places({ctx,p,m}){
  table(ctx);
  const t=m.t;
  const phase=m.range(66,72),small=phase===1;
  const filled=small?4:10*[0,1,2,3].reduce((n,i)=>n+m.stagger(i,1.2,9.3,.8),0);
  band(ctx,p,44,filled,m.range(36,41),small?"#b45328":"#136657");
  const cell=i=>176+i*204;
  for(const [i,title] of ["Einer","Zehntel","Hundertstel"].entries()){
    const u=cell(i);
    box(ctx,u-98,209,196,156,ivory,12,ink);
    box(ctx,u-96,211,192,50,ink,10);
    label(ctx,title,u,236,{size:31,color:ivory,max:181,weight:590});
    dot(ctx,u-79,281,3,"#937445");
  }
  dot(ctx,278,339,24,ink,"#ffe7ac",2.5);
  dot(ctx,280,333,5.3,ivory);
  line(ctx,[[281,333],[280,341],[273,350]],ivory,5.5);
  const digit=(n,i,alpha,color=ink)=>group(ctx,{opacity:alpha},()=>{
    label(ctx,n,cell(i),312,{size:75,face:"Fraunces",weight:580,color});
  });
  digit(0,0,m.range(18,19.5));
  digit(0,2,m.range(55,57)-m.range(64,65.6));
  digit(0,1,m.range(70,72));
  digit(4,mix(1,2,phase),m.range(26,27.5),"#903617");
}
function fine({ctx,m}){
  const u=m.range(0,2.6);
  lens.paint(ctx,decimalLens(0,4),{open:u,detail:u,caption:"vier kleine Schritte"});
}
function together({ctx,p,m}){
  table(ctx);
  for(const [i,amount,caption] of [[0,40,"0,4 cm = 0,40 cm"],[1,4,"0,04 cm"]]){
    const y=76+i*188;
    box(ctx,163,y-61,434,47,ink,8);
    label(ctx,caption,380,y-37,{size:34,color:ivory,weight:580});
    band(ctx,p,y,amount,m.range(1,3),i?"#b45328":"#136657");
  }
}
sequence([{paint:places,paper:"linen",lines:[
  [0,"Das ganze Band ist einen Zentimeter lang. Zwischen den beiden Rändern liegen zehn gleich große Abschnitte."],
  [9,"Färbe vier Abschnitte. Jeder ist ein Zehntelzentimeter lang, zusammen sind es vier Zehntel.","4/10 cm"],
  [18,"Im Fach für ganze Zentimeter steht eine Null. Die Markierung hat den ersten ganzen Zentimeter noch nicht erreicht."],
  [26,"Rechts vom Komma kommt zuerst das Fach für Zehntel. Hier schreiben wir die Vier hin. Lies die Zahl als null Komma vier.","4/10 = 0,4"],
  [35,"Teile jedes Zehntel noch einmal in zehn gleiche Schritte. So entstehen hundert gleich große Teile. Bleibt die Marke stehen?"],
  [45,"Vor der Marke liegen vier Gruppen zu je zehn Schritten. Vier Zehntel sind also vierzig Hundertstel.","4/10 = 40/100"],
  [54,"Neben den vier Zehnteln brauchen wir keine weiteren Hundertstel. Im letzten Fach kann eine Null stehen. Die Länge bleibt gleich.","0,4 cm = 0,40 cm"],
  [64,"Aber was passiert, wenn wir die Null direkt hinter das Komma setzen? Dann rückt die Vier ein Fach weiter nach rechts."],
  [73,"Jetzt zählt die Vier Hundertstel. Die Markierung liegt noch vor dem ersten vollen Zehntel.","4/100 = 0,04"]
]},{paint:fine,paper:"linen",lines:[
  [86,"Die Lupe zeigt nur das erste Zehntel. Vier feine Schritte von der Null führen genau bis zur Marke.","0,04 cm"]
]},{paint:together,paper:"linen",lines:[
  [96,"Oben sind vierzig Hundertstel grün, unten vier Hundertstel rot. Das obere Stück ist zehnmal so lang wie das untere.","0,04 · 10 = 0,40"],
  [106,"Schau auf die Stelle der Vier. Eine angehängte Null hinter den Nachkommastellen ändert ihren Wert nicht. Eine davor schon.","0,04 < 0,4 = 0,40"]
]}],{cover:59});
