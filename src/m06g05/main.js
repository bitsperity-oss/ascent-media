import { sequence } from "../../shared/math/stage/sequence.js";
import { equalGrids } from "../../shared/math/models/equal-grids.js";
import { apple } from "../../shared/math/material/orchard.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { layer } from "../../shared/math/view/surface.js";
import { label,box,line,group } from "../../shared/math/view/draw.js";
import { table } from "../../shared/math/view/table.js";

const surface=forestTable(),ink="#103a32",cream="#fff0bd";
const field=equalGrids(24,[3,6,4,8,12],{x:246,step:37});
const fruit=Array.from({length:24},(_,i)=>layer(52,52,c=>apple(c,26,28,18,i+47),1.6));
const r=Math.min(.417*field.distance,14);
function pack({ctx,m}){
  surface(ctx);
  const position=m.range(17.7,22.5)+m.range(35.55,40.2)+m.range(47.7,52.45)+m.range(62.7,66.8);
  const {points,grid}=field.at(position),s=field.step;
  if(grid){
    const {cols,rows,top,left}=grid;
    box(ctx,left-5,top-5,s*cols+10,s*rows+10,"#563318",6,cream);
    for(let i=0;i<cols;i++){
      const hot=i===0&&m.t>=7&&m.t<16;
      box(ctx,left+s*i+1,top,s-2,s*rows,hot?"#ffc265":"#fff0c8",3);
    }
    for(let j=1;j<rows;j++){
      const y=top+j*s;
      line(ctx,[[left,y],[left+s*cols,y]],"#5b351895",1.3,[5,4]);
    }
  }
  for(const [i,[x,y]] of points.entries()){
    const k=52*r/18;
    ctx.drawImage(fruit[i],x-k/2,y-k*28/52,k,k);
  }
  box(ctx,496,59,243,281,ink,12,cream);
  label(ctx,"24 Äpfel",617,112,{size:41,color:cream});
  line(ctx,[[521,154],[714,154]],cream,2.2);
  if(grid){
    label(ctx,grid.cols+" Kisten",617,203,{size:33,color:cream});
    label(ctx,grid.rows+" je Kiste",617,275,{size:36,color:"#ffcb61"});
  }else label(ctx,"Umpacken",617,237,{size:33,color:cream});
}
function records({ctx,p,m}){
  const first=m.t<11;
  const rows=[["Kisten",3,6,4,8,12],["Äpfel je Kiste",8,4,6,3,2]];
  table(ctx,p,rows,{x:30,y:81,h:87,width:700,key:242,size:37,active:first?[0,1]:[2,3],
    rule:{from:first?0:2,to:first?1:3,labels:["· 2",": 2"],opacity:first?m.range(3.1,4):1}});
  label(ctx,first?"3 · 8 = 6 · 4 = 24":"4 · 6 = 8 · 3 = 24",380,340,{color:p.mark,size:43});
}
function whatStays({ctx,p,m}){
  const divide=m.t>=8;
  const list=divide?[["Kisten",3,6],["Äpfel je Kiste",8,4]]:[["Portionen",3,6],["Masse in g",36,72]];
  table(ctx,p,list,{x:35,y:78,width:690,h:83,key:243,size:37,
    rule:{from:0,to:1,labels:["· 2",divide?": 2":"· 2"],opacity:1}});
  label(ctx,divide?"3 · 8 = 6 · 4":"36 : 3 = 72 : 6",380,329,{size:46,color:p.ink});
}
function limit({ctx,m}){
  surface(ctx);
  for(let i=0;i<5;i++){
    box(ctx,66+i*105,54,94,283,"#fff1c1",10,"#54301b");
    for(let j=0;j<4;j++)ctx.drawImage(fruit[4*i+j],78+i*105,57+j*68,70,70);
  }
  box(ctx,627,54,87,283,ink,8,cream);
  for(let i=0;i<4;i++)ctx.drawImage(fruit[20+i],635,57+i*68,70,70);
  group(ctx,{opacity:m.range(1.5,2.6)},()=>{
    box(ctx,625,6,91,44,ink,7);
    label(ctx,"Rest",670,28,{color:cream,size:29});
  });
  box(ctx,203,347,354,44,ink,6);
  label(ctx,"5 Kisten · 4 übrig",380,369,{color:cream,size:31});
}
sequence([
  {paint:pack,paper:"night",lines:[
    [0,"24 Äpfel sind geerntet. Wir verteilen sie gleichmäßig auf drei Kisten. Jede Spalte im Bild steht für eine Kiste."],
    [8,"Die goldene Spalte zeigt, wie viele Äpfel pro Kiste hineingehören. Acht Stück. Was geschieht, wenn wir sechs Kisten nehmen?","24 : 3 = 8"],
    [17,"Wir holen drei weitere Kisten. Achte beim Umpacken darauf, wie viele Äpfel in jeder Spalte bleiben."],
    [25,"Doppelt so viele Kisten. In jeder liegen nur noch halb so viele Äpfel. Sechs Kisten mit je vier ergeben wieder 24.","6 · 4 = 24"],
    [34,"Packen wir auf vier Kisten um. Das Rechteck wird schmaler und dafür höher."],
    [40.3,"Vier Kisten mit je sechs Äpfeln.","4 · 6 = 24"],
    [44,"Verdopple wieder die Zahl der Kisten. Wie hoch darf das Rechteck werden, wenn seine Fläche gleich bleiben soll?"],
    [53,"Jetzt sind es acht Spalten mit jeweils drei Äpfeln. Die Breite ist doppelt so groß, die Höhe halb so groß.","8 · 3 = 24"],
    [62,"Versuche es mit zwölf Kisten. Wie viele Äpfel bleiben nun pro Kiste?"],
    [67,"Gegenüber vier Kisten sind es dreimal so viele. Je Kiste bleibt ein Drittel.","12 · 2 = 24"]
  ]},
  {paint:records,paper:"linen",lines:[
    [72,"Multipliziere in jeder Spalte die Anzahl der Kisten mit dem Inhalt einer Kiste. Immer ergibt das Produkt die ganze Ernte."],
    [83,"Das nennt man umgekehrt proportional. Multiplizierst du die obere Zahl mit zwei, teilst du die untere durch zwei."]
  ]},
  {paint:whatStays,paper:"meadow",lines:[
    [94,"Erinnere dich an die Saat. Doppelt so viele Portionen brauchten doppelt so viel Saat. Der Quotient blieb gleich.","36 : 3 = 72 : 6 = 12"],
    [102,"Hier haben wir nur die eine Ernte. Ihr Gesamtumfang bleibt gleich. Darum bleibt das Produkt gleich.","3 · 8 = 6 · 4 = 24"]
  ]},
  {paint:limit,paper:"night",lines:[
    [111,"Können wir auch fünf Kisten gleich füllen? Verteilen wir vier Äpfel pro Kiste, bleiben vier übrig.","24 = 5 · 4 + 4"],
    [121,"24 durch fünf ergibt 4,8. Wir wollen aber alle Äpfel ganz lassen. Für genau fünf gleich volle Kisten geht das hier nicht.","24 : 5 = 4,8"]
  ]}
],{cover:30});
