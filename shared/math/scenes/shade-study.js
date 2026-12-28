import {sail,ocean} from "../material/sail.js";
import {wood} from "../material/wood.js";
import {pencil} from "../material/pencil.js";
import {grain} from "../material/fibre.js";
import {frond} from "../material/botany.js";
import {gradient,layer} from "../view/surface.js";
import {box,dot,group,label,line,polygon,trace} from "../view/draw.js";
import {mix} from "../core/numbers.js";
import {plane,interpolate} from "../models/plane.js";

const ink="#133531",wine="#8d3018",cream="#fff7d9",gold="#ffc24e",navy="#0c2531",thread="#bdfff3";
const number=x=>String(x).replace(".",",");
const metres=dm=>number(dm/10)+" m";
const cover=a=>number(a.div(100).number())+" m²";
const palettes=[
  [{},ocean],
  [{ink:"#6c3016",shade:"#d97623",light:"#ffefb6"},{ink:"#442936",shade:"#843655",light:"#f19e92"}],
  [ocean,{ink:"#6b431b",shade:"#dd9229",light:"#ffef97"}]
];

// A little brass-bound cutting mat with the work ticket pinned beside it.
// The brass ticks are decorative and intentionally have no unit.
function table(i){
  const tone=["#143641","#4c2630","#15372e"][i];
  return layer(760,400,g=>{
    wood(g,760,400,419+i);
    for(const y of [114,249,382]){
      line(g,[[0,y],[760,y]],"#5f3520",3);
      line(g,[[0,y+3],[760,y+3]],"#fff2c2",1.3);
    }
    box(g,25,24,459,365,"#4d271cc7",9);
    box(g,18,16,459,365,gradient(g.createLinearGradient(36,362,396,47),tone,"#315653",tone),9,"#59401c");
    for(let k=0;k<2;k++)box(g,23+4*k,21+4*k,449-8*k,355-8*k,null,6,"#d4ad65");
    for(let j=0;j<57;j++){
      const x=34+7.6*j,len=j%5?5:12;
      for(const y of [26,372])line(g,[[x,y],[x,y+(y===26?len:-len)]],"#ffda88a3",1.6);
    }
    for(const [x,y,a,l] of [[-13,401,-1.36,134],[777,-24,2.13,112],[756,416,-2,118]])frond(g,x,y,l,a,884+i);
    pencil(g,[187,382],{size:.75,angle:.078,ink:"#84361a"});
    box(g,501,36,242,344,"#451b1299",7);
    box(g,494,30,242,341,gradient(g.createLinearGradient(493,366,749,42),"#f3d094","#fffbeb","#ffe4ae"),7,"#754721");
    box(g,502,39,226,323,null,5,"#a3733e");
    for(const x of [515,716]){
      dot(g,x+1,51,7.8,"#73442270");
      dot(g,x,49,7,gradient(g.createLinearGradient(x-3,43,x+5,57),"#b45b21","#ffdf8a","#ffeab0","#934421"),"#793c1b");
    }
    grain(g,10,602+i,1);
  },1.6);
}
function ticket(ctx,list){
  const y=list.length===2?[109,269]:[83,190,297];
  for(const [i,[k,value,accent]] of list.entries()){
    if(i)line(ctx,[[520,(y[i-1]+y[i])/2+7],[710,(y[i-1]+y[i])/2+7]],"#9f673a",1.7);
    label(ctx,k,615,y[i]-15,{color:ink,max:199,weight:570,size:33});
    label(ctx,value,615,y[i]+31,{color:accent?wine:ink,max:197,weight:600,size:40});
  }
}
function tag(ctx,text,x,y){
  box(ctx,x-59,y-24,118,48,navy,14,"#d9b677");
  label(ctx,text,x,y,{color:cream,max:106,weight:600,size:34});
}
function fabric(ctx,pieces,colors){
  for(const [i,pts] of pieces.entries()){
    group(ctx,{x:2,y:5},()=>polygon(ctx,pts,"#0a1e2199"));
    sail(ctx,pts,{...colors[i%2],opacity:1});
  }
}
function square(ctx,[x,y],right=true){
  line(ctx,[[x,y-18],[x+(right?18:-18),y-18],[x+(right?18:-18),y]],navy,6.6);
  line(ctx,[[x,y-18],[x+(right?18:-18),y-18],[x+(right?18:-18),y]],cream,3.2);
}
function ribbon(ctx,points,t,seam=false){
  if(t<=0)return;
  const path=trace(points,t);
  line(ctx,path,navy,12);
  line(ctx,path,seam?thread:gold,7,seam?[11,7]:[]);
  if(t<1)dot(ctx,...path.at(-1),8.5,cream,navy,3);
}

function pattern(ctx,q,colors,unit=metres){
  const p=plane([0,q.w],[0,q.h],[158,71,256,239],true);
  const pts=q.points.map(v=>p.point(...v));
  fabric(ctx,[pts],colors);
  square(ctx,pts[0]);
  const [a,b,c]=pts;
  tag(ctx,unit(q.w),(a[0]+b[0])/2,a[1]+35);
  tag(ctx,unit(q.h),a[0]-68,(a[1]+c[1])/2);
  tag(ctx,unit(q.s),(b[0]+c[0])/2+57,(a[1]+c[1])/2-40);
}
function single(ctx,{panel:q},m,show,colors){
  if(!show)pattern(ctx,q,colors);
  else{
    const p=plane([0,q.w],[0,q.h],[69,69,355,257],true);
    const pts=q.points.map(v=>p.point(...v));
    const [a,b,c]=pts,d=p.point(q.w,q.h);
    fabric(ctx,[pts],colors);
    group(ctx,{opacity:m.range(.35,1.3)*(1-.68*m.range(2.3,3.14))},()=>{
      fabric(ctx,[[d,c,b]],colors.slice(1));
    });
    square(ctx,a);
    ribbon(ctx,[a,b,c,a],m.range(3.21,6.3));
  }
  ticket(ctx,[["Stoff",show&&m.t>=2.7?cover(q.area):"?",true],["Rand",show&&m.t>=6.28?metres(q.rim):"?",true]]);
}
function fit(layouts,region,gap=0){
  const spans=layouts.map(l=>{
    const v=l.spread(gap).flat(),x=v.map(p=>p[0]),y=v.map(p=>p[1]);
    return [Math.max(...x)-Math.min(...x),Math.max(...y)-Math.min(...y)];
  });
  const a=Math.max(...spans.map(s=>s[0])),b=Math.max(...spans.map(s=>s[1]));
  const [x,y,w,h]=region;
  const k=Math.min(w/a,h/b),turn=Math.min(w/b,h/a)>k;
  const scale=turn?Math.min(w/b,h/a):k;
  return layout=>{
    const [u,v]=interpolate(...layout.join,.5);
    return ([a,b])=>[x+w/2+(turn?b-v:a-u)*scale,y+h/2-(turn?u-a:b-v)*scale];
  };
}
function joined(ctx,layout,transform,colors,gap,inside,outside){
  const lips=layout.spread(gap);
  fabric(ctx,lips.map(pts=>pts.map(transform)),colors);
  if(gap){
    for(const pts of lips){
      const k=layout.edge;
      ribbon(ctx,[pts[k],pts[(k+1)%3]].map(transform),1,true);
    }
  }else{
    ribbon(ctx,layout.join.map(transform),inside,true);
    ribbon(ctx,layout.boundary.map(transform),outside);
  }
}
function double(ctx,{layout:q,panel},m,show,colors){
  const gap=panel.h*.32;
  const transform=fit([q],[56,56,381,280],gap)(q);
  const close=show?m.range(.4,2.1):0;
  joined(ctx,q,transform,colors,gap*(1-close),1,show?m.range(2.4,5.6):0);
  ticket(ctx,[["Naht",metres(q.seam)],["Außen",show&&m.t>=5.6?metres(q.outside):"?",true],["Zusammen",show&&m.t>=6.41?metres(q.taped):"?",true]]);
}
function reverse(ctx,{layout:s,panel:q},m,show,colors){
  if(!show||m.t<.7){
    pattern(ctx,q,colors);
    ticket(ctx,[["Außen",metres(s.outside)],["Naht","?",true],["Sparbar","?",true]]);
    return;
  }
  const best=q.joined(1);
  const gap=q.h*.22,clip=[s,best];
  const draw=(pair,y,start)=>{
    const transform=fit(clip,[52,y,389,142],gap)(pair);
    joined(ctx,pair,transform,colors,gap*(1-m.range(start,start+1.1)),1,m.range(start+1.16,start+2.86));
  };
  if(m.t<4.4){
    draw(s,46,.86);
    ticket(ctx,[["Außen",metres(s.outside)],["Naht",m.t>2.65?metres(s.seam):"?",true],["Sparbar","?",true]]);
  }else{
    draw(s,46,.86);
    line(ctx,[[55,199],[435,199]],"#eed399b0",2.4);
    draw(best,213,4.52);
    ticket(ctx,[["Oben",metres(s.outside)],["Unten",m.t>=7.36?metres(q.shortest):"?"],["Ersparnis",m.t>=7.9?metres(s.outside-q.shortest):"?",true]]);
  }
}
function print(ctx,{small:q,n,mesh},m,show,colors){
  if(!show)pattern(ctx,q,colors,n=>n+" cm");
  else{
    const p=plane([0,q.w*n],[0,q.h*n],[65,55,359,280],true);
    const outline=mesh.outline.map(v=>p.point(...v));
    line(ctx,[...outline,outline[0]],cream,3.3,[7,7]);
    for(const [i,pts] of [...mesh.tiles].reverse().entries()){
      const at=.3+4.3*i/mesh.tiles.length;
      const isTurned=pts[0][0]>pts[1][0];
      group(ctx,{opacity:m.range(at,at+.39)},()=>{
        const c=isTurned?colors[1]:colors[0];
        const triangle=pts.map(v=>p.point(...v));
        polygon(ctx,triangle,gradient(ctx.createLinearGradient(...triangle[0],...triangle[1]),c.light??"#ffdb7c",c.shade??"#d4561a"),navy,3.8);
        line(ctx,[...triangle,triangle[0]],navy,3);
      });
    }
    ribbon(ctx,[...outline,outline[0]],m.range(4.95,6.67));
  }
  ticket(ctx,[["Je Kante","× "+n],["Stücke",show&&m.t>4.95?String(mesh.tiles.length):"?",true],["Rand",show&&m.t>6.67?q.rim*n+" cm":"?",true]]);
}
function drop(ctx,{tip,panel:q},m,show,colors){
  const {w,h}=q;
  const p=plane([Math.min(tip,0),Math.max(w,tip)],[0,h],[72,75,355,226],true);
  const u=show?m.range(2.57,4.32)-m.range(4.82,6.48):0;
  const x=mix(tip,tip<w*.5?w*.72:w*.28,u);
  const a=p.point(0,0),b=p.point(w,0),head=p.point(x,h),foot=p.point(x,0);
  if(show&&m.t>.4){
    for(const yy of [head[1],a[1]])line(ctx,[[43,yy],[449,yy]],cream,2.6,[7,7]);
  }
  fabric(ctx,[[a,b,head]],colors);
  ribbon(ctx,[a,b],1);
  dot(ctx,...head,8,gold,navy,3);
  if(show){
    ribbon(ctx,[head,foot],m.range(.4,2.05),true);
    if(m.t>=2.05)square(ctx,foot,x<w*.5);
  }
  ticket(ctx,[["Grundseite",metres(w)],["Fläche",cover(q.area)],["Höhe",show&&m.t>=2.12?h*10+" cm":"?",true]]);
}
const painters={single,double,drop,print,reverse};
const alt={
  single:"Ein rechtwinkliges Tuch. Die beiden kürzeren Kanten treffen am markierten rechten Winkel aufeinander.",
  double:"Zwei gleich große Stoffdreiecke. Die zum Verbinden vorgesehenen Kanten sind gestrichelt.",
  reverse:"Ein einzelner Zuschnitt und der gemessene Außenrand des doppelten Segels. Die Lage der Naht ist unbekannt.",
  print:"Das kleine rechtwinklige Muster und sein Vergrößerungsfaktor."
};
export function shadeStudy(index){
  const back=table(index),colors=palettes[index];
  return step=>{
    const {idea,where}=step;
    const desc=alt[idea]??"Über einer waagerechten Grundseite liegt eine Spitze "+
      ({left:"weiter links als das linke Ende.",right:"weiter rechts als das rechte Ende.",in:"zwischen den beiden Enden."})[where];
    return {duration:idea==="reverse"?9.5:7.89,alt:desc,explain:step.solution+" "+step.bridge,
      paint({ctx,m,model}){
        ctx.drawImage(back,0,0,760,400);
        painters[idea](ctx,step,m,model.show,colors);
      }};
  };
}
