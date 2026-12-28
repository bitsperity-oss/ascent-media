import { bench } from "../../shared/math/stage/bench.js";
import { loaf,breadBoard } from "../../shared/math/material/loaf.js";
import { label,box,line,dot } from "../../shared/math/view/draw.js";
import { clamp,mix } from "../../shared/math/core/numbers.js";

const surface=breadBoard({width:900,height:500}),light=loaf(),dark=loaf({rye:true});
const x=120,unit=12;
const sizes=[1,2,4],groups=["Ganz","Hälften","Viertel"];
const length=n=>4*n+" cm";
const distance=t=>42*clamp(t)+28*clamp(t-1);
function paint({ctx,model,m}){
  surface(ctx);
  const half=clamp(m.t),quarter=clamp(m.t-1);
  const parted=half>0;
  const n=sizes[Math.round(m.t)];
  const rows=[model.a*4,model.b*4];
  for(const [i,cm] of rows.entries()){
    const w=cm*unit,y=122+i*212,draw=i?dark:light,mid=cm/n;
    const edge=x+w+distance(m.t);
    const color=i?"#79321a":"#15564a";
    label(ctx,i?"B":"A",78,y+7,{size:41,weight:650,color});
    for(let k=0;k<4;k++){
      const left=x+k*w/4+42*half*Number(k>=2)+14*quarter*Math.ceil(k/2);
      draw(ctx,left,y-43,w,86,{from:k/4,to:(k+1)/4,edge:false,
        opacity:k===0?1:k===1?1-.62*quarter:1-.62*half});
    }
    const selected=x+mix(mix(w,w/2,half),w/4,quarter);
    if(parted){
      const offset=half<1?8:quarter>0?5:9;
      box(ctx,x-offset,y-49,selected-x+offset*2,106,null,7,color);
    }
    dot(ctx,edge+27,y+4,20,color,"#fbf2da",2.5);
    for(const z of [-3,3])line(ctx,[[edge+27+z,y-4],[edge+27+z,y+12]],"#fff2cc",2.5);
    const align=i===0?y-76:y+94;
    const caption=n===1?cm+" cm":mid+" cm von "+cm+" cm";
    label(ctx,caption,450,align,{size:34,color,weight:620});
  }
  if(m.t===1||m.t===2){
    for(const [i,cm] of rows.entries()){
      const u=x+cm/n*unit;
      line(ctx,[[u,i?282:182],[u,228]],i?"#79321a":"#15564a",3,[6,7]);
    }
    line(ctx,[[x,228],[x+Math.max(...rows)*unit/n,228]],"#483719",3);
    dot(ctx,x,228,6.6,"#483719");
    for(const cm of rows)dot(ctx,x+cm/n*unit,228,6.6,"#815023");
  }
}

bench({aria:"Brote aufteilen",paint,views:groups,travel:880,
  parameters:[{id:"a",label:"Brot A",min:3,max:12,value:5,format:length},
    {id:"b",label:"Brot B",min:3,max:12,value:10,format:length}],
  select({x:at,y,mode,set}){
    const row=y<231?"a":"b";
    if(Math.abs(y-(row==="a"?126:338))>76||at<x-10)return;
    return u=>set(row,(u-x-27-distance(mode))/(4*unit));
  },
  effect(sound,from,to,seconds){
    sound.cue(to>from?"line":"turn",{level:.65,pan:-.45,to:.34});
    if(seconds>.34)sound.cue("paper",{level:.58,pan:-.08,to:.49,delay:seconds-.29});
  },
  read({a,b},mode){
    const n=sizes[mode],lo=4*a/n,hi=4*b/n;
    const description="Zwei gleich breite und gleich dicke Brote. A ist "+4*a+" cm lang und B "+4*b+
      " cm. "+(n===1?"Ein Stück pro Brot. Die Brote sind ":n+" Stücke pro Brot. Die Stücke sind ")+lo+" cm und "+hi+" cm lang.";
    if(!mode)return {title:"Welches Stück wird größer?",description,
      text:"Beide Brote sind gleich breit und dick. Wähle Hälften und ändere die Länge."};
    const title=lo===hi?"Gleich lange Stücke":(lo>hi?"A":"B")+" gibt das längere Stück";
    const other=lo>hi?"B":"A";
    const text=lo===hi?"Beide Ganzen sind gleich groß. Was ändert sich, wenn nur ein Brot wächst?":
      Math.max(lo,hi)>4*Math.min(a,b)?"Das Stück überragt das ganze Brot "+other+". Probier auch gleich lange Brote.":
        mode===1?"Kann eine Hälfte länger sein als das andere ganze Brot?":
        "Zwei Viertel desselben Brotes sind eine Hälfte. Wechsle zurück und prüfe das Bild.";
    return {title,description,text};
  }
});
