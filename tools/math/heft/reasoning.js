// Worked diagrams use exactly the same lengths, counts and units as the tasks.
// Explanatory captions also describe which parts correspond in each view.
import { ink,leaf,clay,mist,svg,seg,path,group,dot,rect,mark,many,lattice } from "./art.js";
import { table,text } from "./layout.js";
import { boxPattern } from "./figures.js";
import { travel } from "./tasks.js";

const green="#b9dac8",amber="#f2ca88",gray="#e8ece8",dash="2 1.3";
const dashed=[clay,.44,"none",dash];
const label=(x,y,s)=>mark(x,y,s,ink,4,"start");
function picture(title,h,caption,art){
  return `<figure class="evidence"><b>${text(title)}</b>${svg(158,h,caption,art)}<figcaption>${text(caption)}</figcaption></figure>`;
}
function cells(n,width,shade,step=width){
  return many(n,i=>rect(width*i,0,width,step,ink,.33,shade(i)));
}
function ticks(n,x,y,step){
  return seg(x,y,x+n*step,y)+many(n+1,i=>seg(x+i*step,y-2,x+i*step,y+2));
}
function sticks(){
  const glyph=rect(-.69,1,1.38,11,ink,.28,green,.55);
  const row=group(12,5,many(11,i=>group(i*13,0,glyph))+
    many(10,i=>[0,13].map(y=>group(i*13,y,glyph,"rotate(-90)")).join(""))+
    many(10,i=>mark(i*13+6.5,8,""+(i+1),ink,3.8)));
  return picture("7 · In zwei Richtungen zählen",23,"Zehn obere und zehn untere Stäbe. Für die senkrechten braucht es auch den allerersten am linken Rand.",row);
}
function shares(){
  const row=n=>cells(n,13,i=>i<3?green:"white")+many(n/3+1,i=>seg(39*i,-1,39*i,14,ink,.65));
  return picture("1 · Gleiche Kästchen, andere Ganze",46,
    "Beide gefärbten Teile bedecken drei Kästchen. Im ersten Ganzen ist für zwei solche Teile Platz, im zweiten für drei.",
    group(4,5,row(6))+group(4,28,row(9))+label(127,13,"3/6 = 1/2")+label(127,36,"3/9 = 1/3"))+
    picture("3 · Unter der Lupe",21,"Ein Schritt ist hier ein Vierundzwanzigstel. Zwischen den Marken bei 30 und 32 liegt die 31.",
      ticks(6,15,12,21)+many(7,i=>mark(15+21*i,18,(30+i)+"/24",i===1?clay:ink,3.65))+
      [0,2,6].map((i,j)=>mark(15+21*i,6,["5/4","8/6","3/2"][j])).join("")+dot(36,12,1,clay,amber));
}
function road(){
  return picture("1 · Ein Kilometer in 24 Schritten",28,"Neun Schritte im Wald und acht auf der Wiese lassen noch sieben bis zum Haus.",
    group(7,4,cells(24,6,i=>i<9?green:i<17?amber:"white",11))+mark(34,22,"9/24")+mark(85,22,"8/24")+mark(130,22,"7/24"))+
    picture("2 · Siebtel und Vierzehntel",46,"Die neuen Striche verdoppeln die Anzahl der markierten Teile. Die Strecke bleibt gleich lang.",
      group(9,4,cells(7,20,i=>i<2?green:i<5?amber:"white",11))+group(9,27,cells(14,10,i=>i<4?green:i<10?amber:"white",11))+
      mark(29,12,"2/7")+mark(79,12,"3/7")+mark(29,35,"4/14")+mark(79,35,"6/14")+seg(109,15,109,27,...dashed));
}
function ribbons(){
  const labels=many(4,i=>mark(20.5+i*27,17,"3/16 m",ink,3.5));
  return picture("2 · Wie viele Schleifen?",41,
    "Vom ganzen Meter sind 14 Teile da. Vier Schleifen brauchen 12 davon. Zum fünften Dreierblock fehlt genau ein Teil.",
    group(7,5,cells(16,9,i=>i<12?green:i<14?amber:gray,8))+seg(133,2,133,33,...dashed)+
    many(4,i=>rect(7.5+i*27,13.4,26,6,leaf,.35,"none",.8))+labels+
    mark(70,29,"14/16 m vorhanden")+mark(142,29,"fehlt",clay)+
    path("M7 32v3H133v-3M133 32v3H151v-3"));
}
function between(){
  return picture("3 · Genau in der Mitte",32,"Jeder kleine Schritt ist ein Tausendstel. Der Mittelpunkt liegt fünf solcher Schritte von jedem Rand entfernt.",
    ticks(10,9,16,14)+mark(9,24,"0,2")+mark(149,24,"0,21")+mark(79,8,"0,205",clay)+dot(79,16,1.25,clay,amber));
}
function interval(){
  const line=(y,left,right,s)=>seg(left,y,right,y,leaf,1.2)+dot(left,y,1.3,leaf,leaf)+dot(right,y,1.3,leaf,"white")+
    mark((left+right)/2,y-3,s,ink,3.65);
  return picture("6 · Ganze Meter auf dem Etikett",54,"Die volle Markierung gehört dazu, die offene nicht. Zusammen kommen die Längen beliebig nah an 4 m heran.",
    ticks(8,11,46,17)+many(9,i=>mark(11+17*i,52,String(i/2).replace(".",","),ink,3.55))+
    line(10,28,62,"1 m")+line(22,62,96,"2 m")+line(34,79,147,"Summe"));
}
function temperatures(){
  const arrow=(start,end,y,s,c)=>group(start,y,seg(0,0,end-start,0,c,.6)+
    path("M"+(end-start-Math.sign(end-start)*3)+" -1.6L"+(end-start)+" 0l"+(-Math.sign(end-start)*3)+" 1.6",c,.6)+
    mark((end-start)/2,-2,s,c,3.75));
  return picture("3 · Zwei Änderungen auf derselben Skala",30,
    "Von −4 °C geht es auf 3 °C und zurück auf −2 °C. Am Ende ist es zwei Grad wärmer als zu Beginn.",
    ticks(9,11,22,15)+many(10,i=>mark(11+15*i,29,String(i-5).replace("-","−"),ink,3.75))+
    arrow(26,131,7,"+7 °C",leaf)+arrow(131,56,15,"−5 °C",clay));
}
function prices(){
  return picture("1 · Zwei verschiedene Viertel",49,
    "Zuerst fällt der Preis um ein Viertel von 20 €. Beim Rückweg kommt ein Viertel von 15 € dazu. Die gestrichelte Marke zeigt den Anfangspreis.",
    group(8,5,cells(4,27,i=>i<3?green:amber,12))+group(8,29,cells(5,20.25,i=>i<4?green:amber,12))+
    seg(89,17,89,29,leaf,.4,"none",dash)+seg(116,4,116,43,...dashed)+
    mark(102.5,13,"−5 €",ink,3.8)+mark(99.125,37,"+3,75 €",ink,3.4)+label(121,13,"20 €")+label(121,37,"18,75 €"));
}
function triangles(){
  const pattern=n=>many(n,i=>many(i+1,j=>dot((j-i/2)*4.8,4.4*i,1.93,ink,i===n-1?amber:green,.24)));
  return picture("5 · Eine neue Reihe",43,"Jede Figur bekommt eine neue Reihe. Es gibt auch andere Regeln, die zu den ersten vier Anzahlen passen.",
    many(6,i=>group([9,26,46,70,98,133][i],28-4.4*i,pattern(i+1))+mark([9,26,46,70,98,133][i],38,(i+1)*(i+2)/2)));
}
function crossings(){
  // Scale 0.4. Distances 12, 16, 20 are a scaled 3-4-5 triangle.
  return picture("1 · Der Kreis schneidet den zweiten Weg",45,
    "Verkleinerte Konstruktion. Beide Schnittpunkte sind in der Originalzeichnung 5 cm vom Baum entfernt.",
    seg(14,22,144,22)+seg(14,6,144,6)+dot(79,22,20,leaf)+
    seg(79,22,79,6,ink,.3,"none","1 .9")+path("M67 6L79 22L91 6",clay,.55)+
    dot(67,6,1,ink,amber)+dot(91,6,1,ink,amber)+dot(79,22,1,ink,green)+label(104,20,"Baum"));
}
function symmetry(){
  const center=dot(0,0,.9,ink,amber);
  const card=(x,w,h,n)=>group(x,22,rect(-w,-h,2*w,2*h,ink,.36,green)+seg(-w-3,0,w+3,0,...dashed)+
    seg(0,-h-3,0,h+3,...dashed)+(n===4?path("M-17-17L17 17M-17 17L17-17",...dashed):"")+center);
  return picture("5 · Wo falten, wo drehen?",55,
    "Vier, zwei, keine Spiegelachse. Eine halbe Drehung um den markierten Mittelpunkt gelingt bei allen drei Formen.",
    card(24,14,14,4)+card(76,20,13,2)+group(131,22,path("M-22 13H9L22-13H-9Z",ink,.36,green)+center)+
    mark(24,48,"Quadrat")+mark(76,48,"Rechteck")+mark(131,48,"Parallelogramm",ink,3.7));
}
function reflect(){
  function plot(x,axis){
    const pts=axis?"M-20 10L10 0L0 30Z":"M20 10L-10 0L0 30Z";
    return group(x,40,group(-35,-35,lattice(14,14))+
      path("M-37 0H37M0-37V37",ink,.36)+path("M-20-10L10 0L0-30Z",leaf,.6,green)+path(pts,...dashed)+
      dot(10,0,.97,ink,amber)+dot(axis?10:-10,0,.9,clay,amber)+mark(0,46,axis?"an der x-Achse":"am Ursprung"));
  }
  return picture("9 · Vom selben Ausgangsdreieck",90,
    "Ein Kästchen entspricht fünf Einheiten. Das Original ist gefüllt, das Bild gestrichelt. Links bleibt B liegen. Rechts liegt es auf der anderen Seite der Null.",
    plot(40,true)+plot(118,false));
}
function corner(){
  const size=6;
  return picture("1 · Zwei neue Randstücke",56,
    "Links verschwinden oben und rechts je zwei Zentimeter. Rechts ersetzen die beiden gleich langen Kanten am Ausschnitt die verlorenen Stücke.",
    group(16,8,rect(0,0,48,36,ink,.4,green)+rect(36,0,12,12,ink,.36,amber)+lattice(8,6,size)+path("M36 0H48V12",clay,1.1))+
    group(92,8,path("M0 0H36V12H48V36H0Z",ink,.4,green)+lattice(6,6,size)+group(36,12,lattice(2,4,size))+path("M36 0V12H48",clay,1.1))+
    mark(40,52,"8 cm mal 6 cm")+mark(116,52,"Umfang wieder 28 cm"));
}
function altitudes(){
  const a=[44,52],b=[110,52],c=[71,23],h=[71,52-27*39/29];
  const project=(p,q,r)=>{
    const x=r[0]-q[0],y=r[1]-q[1],t=((p[0]-q[0])*x+(p[1]-q[1])*y)/(x*x+y*y);
    return [q[0]+x*t,q[1]+y*t];
  };
  const height=(p,q,r)=>{
    const f=project(p,q,r);
    const arm=v=>{const x=v[0]-f[0],y=v[1]-f[1],k=2.2/Math.hypot(x,y);return [x*k,y*k];};
    const [x,y]=arm(q),[u,v]=arm(p);
    return (p===c?'':seg(...r,...f,ink,.25))+seg(...p,...f,clay,.51)+seg(...(p===c?p:f),...h,...dashed)+
      group(...f,path(`M${x} ${y}l${u} ${v}l${-x} ${-y}`,ink,.28));
  };
  return picture("6 · Der Treffpunkt liegt draußen",61,
    "Nur das Lot von C trifft die Gegenseite auf dem gezeichneten Stück. Die anderen Lote treffen verlängerte Seiten. Alle drei Höhenlinien gehen durch H.",
    path("M44 52L110 52L71 23Z",ink,.44,green)+seg(26,23,132,23,leaf,.3,"none",dash)+
    height(a,b,c)+height(b,a,c)+height(c,a,b)+
    dot(...h,.9,ink,amber)+mark(71,12,"H")+mark(38,56,"A")+mark(116,56,"B")+mark(64,22,"C"));
}
function sticker(){
  return picture("5 · Was liegt innen?",61,
    "Die Unterseite des kleinen Würfels deckt auf dem Quader vier Quadratzentimeter ab. Am Würfel selbst sind dieselben vier Quadrate ebenfalls innen.",
    group(23,9,rect(0,0,48,36,ink,.4,green)+rect(12,0,24,24,clay,.5,amber)+lattice(4,3,12))+
    group(105,9,rect(0,0,24,24,clay,.5,amber)+lattice(2,2,12))+
    mark(47,54,"Oberseite des Quaders")+mark(117,54,"Unterseite des Würfels"));
}
function seam(){
  return picture("8 · Eine gemeinsame Kante",65,
    "Beim Falten schließen die beiden dick markierten Strecken die Ecke. Die erste verläuft am linken Feld oben, die zweite am oberen Feld links.",
    group(43,24,boxPattern(18,18,18)+path("M0 0H18V-18",clay,1.15)+
      dot(0,0,1.2,ink,amber)+dot(18,-18,1.2,ink,amber)+mark(7,-3,"a",clay)+mark(15,-9,"b",clay)));
}
function leaves(){
  const c=[green,amber,"white"];
  const sectors=[12,5,3].map((n,i)=>{
    const start=[0,12,17][i];
    const xy=k=>[23*Math.sin(Math.PI*k/10),-23*Math.cos(Math.PI*k/10)].join(" ");
    return path(`M0 0L${xy(start)}A23 23 0 ${n>10?1:0} 1 ${xy(start+n)}Z`,ink,.36,c[i]);
  }).join("");
  return picture("4 · Zwanzig Blätter",54,
    "Jedes Kästchen steht für 5 % oder 18°. Zwölf grüne Blätter füllen 216°, fünf gelbe 90° und drei rote 54°.",
    group(3,19,cells(20,4.7,i=>c[i<12?0:i<17?1:2],13))+mark(31,15,"12 grüne")+mark(71,15,"5 gelbe",ink,3.55)+mark(91,15,"3 rote",ink,3.55)+
    mark(31,39,"60 %")+mark(71,39,"25 %")+mark(90,39,"15 %")+group(130,27,sectors)+
    mark(139,36,"12")+mark(117,30,"5")+mark(123,16,"3"));
}
function minutes(){
  const mean=travel.map(row=>row.reduce((a,b)=>a+b)/row.length);
  const scene=(start,x)=>{
    const y=n=>46-(n-start)*2.65;
    return group(x,0,path("M0 3V46H52",ink,.4)+
      [start,...mean].map(n=>seg(0,y(n),52,y(n),mist,.32)+mark(-5,y(n)+1.2,n,ink,3.6)).join("")+
      mean.map((n,i)=>rect(8+23*i,y(n),15,46-y(n),ink,.34,i?amber:green)+mark(15.5+i*23,52,"Woche "+(i+1),ink,3.6)).join("")+
      mark(26,60,"Start bei "+start+" min"));
  };
  return picture("7 · Dieselben Zeiten, andere Wirkung",63,
    "Bei gleicher Höhe pro Minute zeigen die Balken rechts nur zwei und vier Minuten.",
    scene(0,16)+scene(10,95));
}

const illustrations={
  "6A-1":()=>table("1 · Welche Packungen sind noch geschlossen?",["Schritt","Kartons","Lose Tüten","Einzelne"],[["Start",2,0,4],["Karton öffnen",1,10,4],["Tüte öffnen",1,9,14],["Weggeben",1,9,7]]),
  "6A-6":sticks,"6B-1":shares,"6C-1":road,"6D-1":ribbons,
  "6E-1":between,"6E-5":interval,"6F-1":temperatures,
  "6G-1":prices,"6G-5":triangles,"6H-1":crossings,"6H-5":symmetry,"6H-8":reflect,
  "6I-1":corner,"6I-4":altitudes,
  "6J-1":()=>table("1 · Ein Liter in drei Lagen",["Boden","Fläche","Volumen","Wasserhöhe"],[
    ["40 cm mal 25 cm","1 000 cm²","1 000 cm³","1 cm"],["25 cm mal 30 cm","750 cm²","1 000 cm³","4/3 cm"],["40 cm mal 30 cm","1 200 cm²","1 000 cm³","5/6 cm"]]),
  "6J-5":sticker,"6J-8":seam,"6K-1":leaves,"6K-5":minutes,
  "6L-1":()=>table("2 · Jeweils 5 l Regen und 4 l zum Gießen",["Ablauf","Start","Nach Schritt 1","Nach Schritt 2","Übergelaufen"],[["Regen zuerst","8 l","10 l","6 l","3 l"],["Gießen zuerst","8 l","4 l","9 l","0 l"]])
};
export const evidence=key=>illustrations[key]();
