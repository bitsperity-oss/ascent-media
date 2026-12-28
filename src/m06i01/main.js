import { bench } from "../../shared/math/stage/bench.js";
import { tiedBed } from "../../shared/math/scenes/tied-bed.js";
import { group,label,line,box,dot } from "../../shared/math/view/draw.js";
import { border } from "../../shared/math/models/rectangle.js";

const {draw,garden}=tiedBed(),ink="#0c3833",gold="#ffcb64",cream="#fff7d4",mint="#9df9e5";
function count(ctx,a,b,mode){
  const area=a*b;
  box(ctx,458,35,279,329,ink,13,cream);
  const title=["Beetschnur","Am Rand","Im Beet"][mode];
  label(ctx,title,598,85,{size:35,face:"Fraunces",color:cream,max:248});
  if(mode===1){
    const y=154;
    for(const [i,t] of border(a,b).entries()){
      const x=488+i*18;
      const color=t.name==="oben"||t.name==="unten"?gold:mint;
      line(ctx,[[x,y],[x+18,y]],color,9);
      dot(ctx,x,y,t.i?4:6,ink,color,2);
    }
    dot(ctx,704,y,5,ink,cream,2);
    label(ctx,[a,b,a,b].join(" + "),598,211,{size:31,color:cream});
    label(ctx,"12 m",598,293,{size:45,color:gold});
  }else if(mode===2){
    label(ctx,b+(b===1?" Reihe":" Reihen"),598,149,{size:31,color:cream});
    label(ctx,"je "+a+" m²",598,204,{size:32,color:cream});
    label(ctx,area+" m²",598,292,{size:48,color:gold});
  }else{
    label(ctx,"12 m",598,155,{size:54,color:gold});
    line(ctx,[[494,208],[702,208]],cream,2);
    label(ctx,"Fläche",598,251,{size:30,color:cream});
    label(ctx,area+" m²",598,307,{size:43,color:mint});
  }
}
bench({aria:"Was möchtest du zählen?",width:760,height:400,views:["Beet","Rand","Innen","Vergleich"],
  parameters:[{id:"a",label:"Obere Seite",min:1,max:5,value:4,format:n=>n+" m"}],
  travel:(i,j)=>Math.abs(i-j)>1?0:Math.abs(i-j)*420,
  select({set,x,y,mode}){
    if(mode===3)return u=>set("a",1+(u-89)/145);
    if(x>446||y>372)return;
    return u=>set("a",(u-113)/60);
  },
  paint({ctx,m,model:{a}}){
    garden(ctx);
    const b=6-a,mode=Math.round(m.t),v=1-2*Math.abs(m.t-mode);
    if(mode===3){
      group(ctx,{opacity:v},()=>{
        for(let i=1;i<=5;i++){
          const x=89+145*(i-1),h=6-i,unit=24;
          box(ctx,x-67,24,134,352,i===a?cream:ink,11,i===a?gold:cream);
          draw(ctx,i,h,{left:x-i*unit/2,top:183-h*unit/2,unit,rope:0,dim:false});
          const color=i===a?ink:cream;
          label(ctx,i+" × "+h,x,73,{size:31,color});
          label(ctx,i*h+" m²",x,308,{size:31,color});
          if(i===a)line(ctx,[[x-43,345],[x+43,345]],"#994318",6);
        }
      });
      return;
    }
    draw(ctx,a,b,{grid:mode===2?1:.27,steps:mode===1?12:0,
      inside:mode===2?a*b:0,marks:true,handle:true});
    group(ctx,{opacity:v},()=>count(ctx,a,b,mode));
  },
  effect(sound,from,to){
    sound.cue(["wing","line","scatter","compare"][to],{level:.58,pan:-.47,to:.48});
  },
  read({a},mode){
    const b=6-a,area=a*b;
    const description="Die obere Seite misst "+a+" m, die rechte "+b+" m. Das Beet hat "+area+" m² Fläche und 12 m Umfang.";
    if(mode===3)return {description:description+" Alle Breiten von 1 bis 5 m ergeben der Reihe nach 5, 8, 9, 8 und 5 m².",
      title:area+" m² bei "+a+" m Breite",text:"Alle fünf Beete brauchen dieselbe Schnur. Wähle eine Karte aus und öffne dann „Beet“. Welche zwei Formen passen nach einer Vierteldrehung aufeinander?"};
    if(mode===1)return {description,title:"Vier Seiten · immer 12 m",
      text:"Die Marken liegen je einen Meter auseinander. Oben und unten sind golden, links und rechts türkis. Verändere die obere Seite um 1 m. Was ändert sich an den anderen drei Seiten?"};
    if(mode===2)return {description,title:area+" Quadrate zu je 1 m²",
      text:a===b?"Neun Plätze im Quadrat. Prüfe, ob du bei irgendeiner anderen Einstellung noch mehr findest.":
        "Die Zahlen zählen ganze Quadratmeter. Tausche die beiden Seitenlängen, indem du die obere Seite auf "+b+" m stellst. Was bleibt gleich?"};
    return {description,title:a+" m breit und "+b+" m tief",
      text:"Ziehe die Ecke nach links oder rechts. In jedem Kästchen von 1 m mal 1 m steht eine Blüte. "+
        (a===b?"Hier sind beide Seiten gleich lang. Schau bei „Rand“ nach, ob die Schnur noch reicht.":"Vergleiche mit dem nächsten Beet. Wann finden die meisten Blüten Platz?")};
  }
});
