import { sequence } from "../../shared/math/stage/sequence.js";
import { layer } from "../../shared/math/view/surface.js";
import { notch } from "../../shared/math/models/notch.js";
import { seedbed } from "../../shared/math/material/seedbed.js";
import { dot,line,label,polygon,group,trace,box } from "../../shared/math/view/draw.js";
import { track } from "../../shared/math/core/motion.js";
import { decimal } from "../../shared/math/view/plot.js";
import { signedArea } from "../../shared/math/models/polygon.js";
const bed=notch(9,6,4,3);
const seeds=seedbed(9,6,i=>["poppy","pearl","green","violet","sky","poppy"][i*31%6],{side:48});
const at=([x,y])=>[68+x*48,344-y*48];
const edge=bed.boundary.map(at),blank=bed.outside.map(at);
const inks=["#d9b670","#a3c8ae","#9dbcca","#efa682"];
const text=(ctx,p,s,x,y,size=28)=>label(ctx,s,x,y,{color:p.ink,size,max:215,face:"Fraunces"});
function plants(ctx){
  group(ctx,{},()=>{
    polygon(ctx,edge);ctx.clip();
    ctx.drawImage(garden,68,56,432,288);
  });
}
const garden=layer(432,288,seeds.draw,1.8);
function scaffold(ctx,p,grid=0){
  polygon(ctx,edge,p.paper,p.ink,3);
  group(ctx,{opacity:grid},()=>{
    for(let i=1;i<9;i++)line(ctx,[at([i,0]),at([i,i>5?3:6])],p.grid,1.8);
    for(let j=1;j<6;j++)line(ctx,[at([0,j]),at([j>3?5:9,j])],p.grid,1.8);
  });
}
function lengths(ctx,p){
  for(const [s,x,y] of [["9 m",284,371],["6 m",33,200],["4 m",404,174],["3 m",345,123]]){
    label(ctx,s,x,y,{color:p.ink,size:24});
  }
}
function opening({ctx,p,m}){
  const u=m.range(9,15);
  group(ctx,{x:96*(1-u)},()=>{
    scaffold(ctx,p,1);
    group(ctx,{opacity:1-.88*u},()=>plants(ctx));
    line(ctx,trace([...edge,edge[0]],m.range(0,8)),"#ffc54d",5);
    for(const [i,a] of edge.entries())dot(ctx,...a,7*m.stagger(i,1,1),p.ink,"#ffe7ac",2);
    group(ctx,{opacity:u},()=>lengths(ctx,p));
    group(ctx,{opacity:m.range(16,19)},()=>{
      box(ctx,68,296,48,48,p.glow,0,p.ink);
      text(ctx,p,"1 m · 1 m",624,141);
      text(ctx,p,"= 1 m²",624,192,34);
    });
    group(ctx,{opacity:m.range(24,28)},()=>{
      line(ctx,[edge[2],edge[4]],p.mark,3,[7,5]);
      text(ctx,p,"außerhalb",624,272);
    });
  });
}
function rectangles({ctx,p,m}){
  const gap=m.at(track([0,0],[6,0],[13,1],[27,1],[33,0]));
  const horizontal=m.t>=34;
  const s=horizontal?m.range(34,39):m.range(0,6);
  scaffold(ctx,p,1);
  const a=edge[3],b=at(horizontal?[0,3]:[5,0]);
  line(ctx,trace([a,b],s),p.mark,4,[9,5]);
  group(ctx,{opacity:s},()=>{
    const parts=horizontal?bed.rows:bed.columns;
    for(const [i,q] of parts.entries()){
      group(ctx,{x:(2*i-1)*gap*21},()=>{
        polygon(ctx,q.map(at),inks[i],p.ink,2.4);
        const [x,y]=at(q[0].map((v,j)=>(v+q[2][j])/2));
        text(ctx,p,(q[1][0]-q[0][0])+" · "+(q[2][1]-q[0][1]),x,y,34);
      });
      group(ctx,{opacity:m.range((horizontal?37:11)+i*6,(horizontal?40:14)+i*6)},()=>{
        text(ctx,p,signedArea(q)+" m²",633,104+77*i,34);
      });
    }
    group(ctx,{opacity:m.range(horizontal?48:24,horizontal?51:27)},()=>{
      line(ctx,[[551,224],[714,224]],p.ink,2);
      text(ctx,p,"42 m²",633,273,39);
    });
  });
}
function triangles({ctx,p,m}){
  scaffold(ctx,p,1);
  const shift=m.at(track([0,0],[6,0],[11,1],[13,1],[16,0]));
  const spans=["5 · 3","6 · 5","9 · 3","3 · 4"];
  for(const [i,t] of bed.triangles.entries()){
    const show=m.stagger(i,1.3,0,1.4);
    const [dx,dy]=[[0,-23],[-22,0],[0,20],[23,0]][i];
    group(ctx,{x:dx*shift,y:dy*shift,opacity:show},()=>{
      polygon(ctx,t.map(at),inks[i],p.ink,2.6);
      const center=at(t[0].map((v,j)=>(v+t[1][j]+t[2][j])/3));
      if(i===1)center[1]-=36;
      if(i===2)center[0]-=45;
      text(ctx,p,decimal(signedArea(t)),...center,28);
    });
    group(ctx,{opacity:m.stagger(i,7,10,2)},()=>{
      dot(ctx,536,72+i*61,10,inks[i],p.ink,1.5);
      text(ctx,p,spans[i]+" : 2",642,72+i*61,28);
    });
  }
  const altitude=(q,k,v)=>{
    line(ctx,[edge[3],q],"#fff4d9",7);
    line(ctx,[edge[3],q],p.ink,2.5,[6,4]);
    box(ctx,q[0]+k,q[1]+v,12,12,null,p.ink);
  };
  if(m.t>=19&&m.t<29)altitude(at([0,3]),0,-12);
  if(m.t>=29&&m.t<37)altitude(at([5,0]),0,-12);
  group(ctx,{opacity:m.range(38,42)},()=>text(ctx,p,"42 m²",633,341,37));
}
function restore({ctx,p,m}){
  const extra=m.at(track([0,0],[7,1],[23,1],[29,0]));
  const close=m.range(36,43);
  group(ctx,{x:96*close},()=>{
    scaffold(ctx,p,1);
    group(ctx,{opacity:extra},()=>{
      polygon(ctx,blank,"#eab489",p.ink,2.5);
      for(let x=6;x<9;x++)line(ctx,[at([x,3]),at([x,6])],p.ink+"6a");
      for(let y=4;y<6;y++)line(ctx,[at([5,y]),at([9,y])],p.ink+"6a");
      text(ctx,p,"12",404,127,33);
    });
    group(ctx,{opacity:1-close},()=>{
      text(ctx,p,"9 · 6 = 54",633,98);
      if(m.t>=8)text(ctx,p,"4 · 3 = 12",633,174);
      if(m.t>=16)text(ctx,p,"54 − 12",633,251,33);
      if(m.t>=23)text(ctx,p,"42 m²",633,321,37);
    });
    group(ctx,{opacity:m.range(28,38)},()=>plants(ctx));
  });
}
sequence([
 {paper:"meadow",paint:opening,lines:[
  [0,"Für die Blumen brauchen wir Erde. Wie groß ist das Beet? Folge dem Rand einmal bis zum Startpunkt."],
  [8,"An der sechseckigen Form fällt eine Ecke nach innen. Wir betrachten das Beet genau von oben. Die benachbarten Seiten stehen senkrecht aufeinander."],
  [16,"Ein Kästchen ist einen Meter lang und einen Meter breit. Sein Inhalt ist unsere Einheit.","1 m · 1 m = 1 m²"],
  [24,"Darfst du zwei beliebige Ecken verbinden, um das Beet zu zerlegen? Die gestrichelte Strecke führt über den Weg außerhalb. Dieser Schnitt hilft uns nicht."]
 ]},
 {paper:"linen",paint:rectangles,lines:[
  [34,"Verlängere die senkrechte Kante der Kerbe bis zum Boden der Zeichnung. Die ganze Strecke liegt im Beet."],
  [42,"Der Schnitt erzeugt zwei Rechtecke. Beim Auseinanderrücken bleibt jedes so groß wie vorher."],
  [50,"Links bleiben neun minus vier, also fünf Meter Breite. Die volle Höhe beträgt sechs Meter.","5 · 6 = 30"],
  [58,"Das rechte Stück ist vier Meter breit und sechs minus drei Meter hoch. Zusammen ergibt das zweiundvierzig Quadratmeter.","30 + 4 · 3 = 42"],
  [67,"Zurück mit den Stücken. Können wir die Kerbe auch in die andere Richtung verlängern?"],
  [75,"Unten liegt nun ein Streifen über die ganze Breite. Oben bleibt ein kleineres Rechteck.","9 · 3 = 27   und   5 · 3 = 15"],
  [83,"Beide Paare überdecken das ganze Beet. Die gemeinsame Kante hat keine Breite, trägt also keine Fläche doppelt bei.","27 + 15 = 42"]
 ]},
 {paper:"tide",paint:triangles,lines:[
  [92,"Und wenn ein Grundstück schräge Grenzen hat? Ein Dreieck lässt sich auch dann messen. Wir erproben das hier an der inneren Ecke."],
  [100,"Von dort führen drei innere Diagonalen zu den übrigen nicht benachbarten Ecken. Sie bilden vier Dreiecke."],
  [108,"Oben liegt ein halbes Rechteck. Beim linken Dreieck wählen wir die sechs Meter lange linke Außenkante als Grundseite.","5 · 3 : 2 = 7,5"],
  [115,"Die zugehörige Höhe steht senkrecht auf der Grundseite. Sie läuft hier waagerecht von der Kerbe nach links.","6 · 5 : 2 = 15"],
  [122,"Zum unteren Rand sind es senkrecht drei Meter. Mit der ganzen Breite als Grundseite ergibt das dreizehneinhalb Quadratmeter.","9 · 3 : 2 = 13,5"],
  [129,"Das kleine Dreieck rechts hat die halbe Fläche eines vier mal drei Meter großen Rechtecks.","4 · 3 : 2 = 6"],
  [137,"Die vier Inhalte addieren sich zum selben Ergebnis. Bei einem anderen Vieleck prüfst du zuerst, ob jede Diagonale innen bleibt.","7,5 + 15 + 13,5 + 6 = 42"]
 ]},
 {paper:"meadow",paint:restore,lines:[
  [146,"Noch ein Blick von oben. Ergänze die freie Ecke in Gedanken. Welche Form erscheint jetzt?"],
  [154,"Neun mal sechs Kästchen. Dieses Rechteck misst vierundfünfzig Quadratmeter. Davon gehören zwölf zum Weg.","4 · 3 = 12"],
  [162,"Der Weg gehört nicht zum Beet. Wir ziehen genau den Teil ab, den wir gerade ergänzt haben.","54 − 12 = 42"],
  [170,"Kannst du die zwei Rechtecke und die vier Dreiecke noch im Beet sehen? Bei allen Rechnungen wird jeder Teil genau einmal erfasst."],
  [180,"Für die Erdschicht kennen wir jetzt die Grundfläche. Wie viel Erde wir brauchen, hängt auch von der gewünschten Tiefe ab.","A = 42 m²"]
 ]}
],{cover:103});
