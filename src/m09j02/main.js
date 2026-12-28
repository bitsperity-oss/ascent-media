import { sequence } from "../../shared/math/stage/sequence.js";
import { woodland } from "../../shared/math/material/trail.js";
import { boards } from "../../shared/math/material/jetty.js";
import { splitRoutes,junction,routeTable } from "../../shared/math/view/routes.js";
import { tree } from "../../shared/math/view/tree.js";
import { line,trace,group,label,box,dot } from "../../shared/math/view/draw.js";
import { pairs } from "../../shared/math/models/outcomes.js";
import { notation } from "../../shared/math/view/notation.js";

const start=[38,200],fork=[435,200],end=[720,200];
const first=splitRoutes(start,fork,5,70),second=splitRoutes(fork,end,4,88);
const ground=woodland([...first,...second],{bed:15,shore:820});
const bridge=boards(101,37,{planks:3});
const abc=[..."ABCDE"],digits=[1,2,3,4],all=pairs(abc,digits);
function map({ctx,m,index}){
  ground(ctx);
  const stream=Array.from({length:46},(_,i)=>[236+6*Math.sin(i/11),i*4.3-7]);
  line(ctx,stream,"#234846",53);
  line(ctx,stream,"#457d83",42);
  line(ctx,stream,"#a3d8c9",6,[13,20]);
  for(const u of first.slice(0,2))bridge(ctx,u[30][0]-50,u[30][1]-18);
  if(index<3)box(ctx,450,0,310,400,"#142c26af");
  const route=index===4||index===5;
  const r=index===4?0:3;
  const names=[];
  for(const [j,row] of [first,second].entries()){
    for(const [i,path] of row.entries()){
      const at=j?26+1.6*i:i<2?i*3:9+(i-2)*2.1;
      const t=m.range(at,at+2);
      const ink=j?"#fff1c1":i<2?"#82ffea":"#ffb960";
      line(ctx,trace(path,t),"#193335",11);
      line(ctx,trace(path,t),ink,5);
      names.push({at:path[30],text:j?digits[i]:abc[i],ink,opacity:t,chosen:route&&i===(j?2:r)});
    }
  }
  if(route){
    const moment=index===4?35:43;
    const path=[...first[r],...second[2]];
    const drawn=trace(path,m.range(moment,moment+5));
    line(ctx,drawn,"#ff964a",7);
    if(drawn.length)dot(ctx,...drawn.at(-1),10,"#fff9ce","#592f19",3);
    box(ctx,627,6,99,47,"#102d23",15);
    label(ctx,abc[r]+"3",676,30,{size:29,color:"#fff2b0"});
  }
  // Wayposts stay above the travelling light, even as it passes a junction.
  for(const {at,text,ink,opacity,chosen} of names)group(ctx,{opacity},()=>{
    if(chosen)dot(ctx,...at,28,"#ff964a","#2f2818",2);
    dot(ctx,...at,22,"#142f2b",ink,3.2);
    label(ctx,text,...at,{size:26,color:ink});
  });
  junction(ctx,...start,"S");junction(ctx,...fork,"Z");
  if(index>=3)junction(ctx,...end,"F");
}
function table({ctx,p,m,index}){
  const starts=[0,7,10,13,16];
  routeTable(ctx,p,abc,digits,{x:86,y:49,h:291,w:551,show:(i,j)=>m.range(starts[i]+j*.45,starts[i]+j*.45+1),
    active:(i,j)=>index<2?i===index:j===2&&index===3});
  if(m.t>=18.4)label(ctx,"4 + 4 + 4 + 4 + 4 = "+all.length,380,374,{size:31,color:p.ink});
}
function paths({ctx,p,m}){
  const nodes=[{at:-2,x:44,y:200,text:"S",r:22}];
  for(const [i,key] of abc.entries()){
    const k=nodes.length;
    nodes.push({at:i*.87,x:286,y:46+76*i,parent:0,text:key,r:24,fill:i<2?p.glow:p.soft});
    for(const [j,d] of digits.entries()){
      nodes.push({at:7+1.8*i+j*.31,x:502,y:18+19*(i*4+j),parent:k,text:d,r:6,leaf:true});
    }
  }
  tree(ctx,p,m,nodes,{shape:(g,a,n)=>{
    dot(g,0,0,n.r,n.leaf?p.mark:n.fill??p.soft,p.ink,1.8);
    if(!n.leaf)label(g,n.text,0,0,{size:25,color:p.ink});
  }});
  for(const [i,key] of abc.entries())group(ctx,{opacity:m.stagger(i,1.8,9,.9)},()=>{
    label(ctx,key+"1 bis "+key+"4",627,46+76*i,{size:25,color:p.ink});
  });
}
function restricted({ctx,p,m,index}){
  const special=index>=1,closed=index>=2;
  routeTable(ctx,p,abc,digits,{x:86,y:47,w:556,h:262,s:23,
    allowed:(i,j)=>closed?j!==3:!(special&&i<2&&j===3),
    active:(i,j)=>j===3&&(closed||i<2)});
  const values=closed?"5 · 3 = 15":special?"2 · 3 + 3 · 4 = 18":"5 · 4 = 20";
  group(ctx,{opacity:m.range(1,2)},()=>notation(ctx,p,values,380,356,{size:38}));
}
function rules({ctx,p,m,index}){
  if(index===2)return restricted({ctx,p,m,index:1});
  for(const [i,[what,how,sum]] of [["entweder – oder","getrennte Möglichkeiten","2 + 3 = 5"],["zuerst – danach","je gleich viele Fortsetzungen","5 · 4 = 20"]].entries()){
    const u=195+370*i;
    group(ctx,{opacity:m.range(i*8,i*8+1.7)},()=>{
      label(ctx,what,u,79,{size:34,color:p.ink,face:"Fraunces",max:337});
      label(ctx,how,u,160,{size:23,color:p.other,max:336});
      notation(ctx,p,sum,u,279,{size:44,width:317,ink:p.mark});
    });
  }
}
sequence([
 {paint:map,paper:"night",lines:[
  [0,"Von S zum Zwischenziel Z gibt es zwei Brückenwege. Wir zählen nur Wege in der eingezeichneten Richtung, ohne Umkehren."],
  [9,"Hinzu kommen die drei Waldwege C, D und E. Keiner davon führt über eine Brücke."],
  [18,"Bis Z wähle ich genau eine Alternative. Die beiden Listen haben keinen Weg gemeinsam. Daher darf ich die Anzahlen addieren.","2 + 3 = 5"],
  [26,"Erst ab Z geht es zum Ziel F. Für jeden der fünf Anfänge stehen dieselben vier Fortsetzungen offen."],
  [35,"Ein Beispiel. Ich gehe über die obere Brücke und nehme danach Pfad 3. Mein Weg heißt A3."],
  [43,"Der Waldweg D mit demselben letzten Stück ist eine andere Wanderung. Wir brauchen beide Entscheidungen.","A3 ≠ D3"]]},
 {paint:table,paper:"meadow",lines:[
  [51,"Jede erste Entscheidung erhält eine Zeile. Die vier Wege mit Anfang A bilden die erste Zeile."],
  [58,"Mit B entstehen vier neue Wege. Kein Eintrag füllt zwei Felder, weil der erste Buchstabe zum Weg gehört."],
  [67,"Fünf Zeilen zu vier Wegen. Jetzt ist Multiplizieren eine Abkürzung für das Addieren gleich großer Gruppen.","5 · 4 = 20"],
  [75,"Lies die dritte Spalte von oben nach unten. Zu jedem der fünf Anfänge gehört genau eine Wanderung mit Abschluss 3."],
  [83,"Zähle spaltenweise. Vier Spalten mit je fünf Einträgen geben dasselbe Ergebnis. Die Wanderung selbst behält ihre Richtung.","4 · 5 = 5 · 4"]]},
 {paint:paths,paper:"tide",lines:[
  [91,"Im Baumdiagramm beginnt alles an der Wurzel S. Die erste Gabel hat fünf Äste."],
  [98,"Nach jedem der fünf Äste zeichnen wir vier Enden. Im Baum zeichnen wir Z mehrfach. Jedes Z erinnert sich an den Weg dorthin."],
  [108,"Verfolge eine Verbindung von der Wurzel bis zu einem Ende. Jedes Ende steht für genau ein vollständiges Paar."],
  [116,"Fünf plus vier würde nur die Entscheidungsoptionen der beiden Abschnitte aufzählen. Das ergibt keine Liste der vollständigen Wege."]]},
 {paint:restricted,paper:"clay",lines:[
  [124,"Eine Zusatzregel für eine neue Wanderung. Wer über eine Brücke geht, darf anschließend Pfad 4 nicht mehr benutzen."],
  [132,"Bei A und B bleiben je drei Fortsetzungen. Alle drei Waldwege behalten vier. Wir addieren die beiden Produkte.","3 + 3 + 4 + 4 + 4 = 18"],
  [142,"Wäre Pfad 4 für alle gesperrt, könnten wir wieder direkt multiplizieren. Jeder Anfang hätte genau drei Fortsetzungen.","5 · 3 = 15"]]},
 {paint:rules,paper:"linen",lines:[
  [152,"Frage bei Alternativen zuerst, ob du etwas doppelt zählst. Haben die Gruppen keine gemeinsamen Fälle, darfst du ihre Größen addieren."],
  [160,"Frage bei mehreren Schritten, wie viele Möglichkeiten nach jeder Wahl noch offen sind. Bei gleich vielen passt das Produkt."],
  [168,"Wie bei der Sperre nach A und B. Zähle pro Ast und addiere. Jede Route zählt genau einmal."]]}
],{cover:41});
