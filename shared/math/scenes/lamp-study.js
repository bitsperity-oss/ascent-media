import {lampSite,brassLamp} from "../material/winch.js";
import {metres} from "../models/lift-path.js";
import {mix} from "../core/numbers.js";
import {arrow,box,group,dot,line,label} from "../view/draw.js";
import {gradient} from "../view/surface.js";

const cream="#fff3cd",gold="#ffcb67",ice="#96f1e4",dark="#0d2525",deep="#112c37";
const level=h=>200-.54*h;
const read=h=>metres(h,true)+" m";
const span=d=>metres(d)+" m";
function description({idea,route:q,share,stop,travel}){
  const shift=[idea==="departure"?"Hinweg":"Fahrt",read(q.change),(q.change<0?"−":"+")+Math.abs(q.change)+" cm"],start=["Start",read(q.from)],end=["Ziel",read(q.to)];
  const net=["Änderung",read(q.change)],distance=["Weg",span(q.distance)];
  switch(idea){
    case "arrival":return {given:[start,shift],want:[end,["Unter 0",span(q.below)]]};
    case "departure":return {given:[end,shift],want:[start,["Zurück",read(-q.change)]]};
    case "difference":return {given:[start,end],want:[net,["Weg",q.distance+" cm"]]};
    case "fraction":return {given:[start,end,["Anteil",String(share)]],want:[["Weg",span(travel)],["Beim Foto",read(stop)]]};
    case "return":return {given:[start,["Wende",read(q.legs[0].v)],end],want:[net,distance]};
  }
}

function scale(ctx){
  box(ctx,210,20,34,360,dark,8,"#eed29a");
  for(let n=-12;n<=12;n++){
    const y=level(n*25);
    line(ctx,[[212,y],[n%4===0?241:n%2===0?233:226,y]],n===0?gold:cream,n%4?2:4);
  }
  for(const height of [-200,0,200]){
    const y=level(height);
    box(ctx,252,y-24,111,48,dark,13,"#bf9c68");
    label(ctx,read(height),307.5,y,{color:height===0?gold:cream,max:99,size:37,weight:600});
  }
}
function chart(ctx,{given,want},answers,reverse,returning){
  box(ctx,373,22,370,365,"#081e28a8",19);
  box(ctx,368,15,370,368,gradient(ctx.createLinearGradient(375,32,658,293),deep,dark,"#153936"),19,"#e0c493");
  const x=555;
  const heading=reverse?"Vom Ziel aus":returning?"Mit Umkehr":"Auf der Skala";
  label(ctx,heading,x,54,{face:"Fraunces",size:37,max:304,color:gold,weight:510});
  function row([name,val],y,focus=false){
    label(ctx,name,392,y,{align:"left",color:focus?ice:cream,max:152,size:33,weight:500});
    label(ctx,val,716,y,{align:"right",color:focus?ice:cream,max:156,size:37,weight:600});
  }
  for(const [i,[name,value,before]] of given.entries())
    row([name,answers?value:before??value],given.length===3?110+53*i:128+68*i);
  line(ctx,[[390,253],[714,253]],"#bdd0aeb0",1.9);
  for(const [i,[name,val]] of want.entries())row([name,answers?val:"?"],290+54*i,true);
}

// Leave the lamp in place. Two arrows now reach the same pin from
// different reference levels, with a separation of exactly three metres.
function twoZeros(ctx,h,m,travel){
  const levelOfWater=level(-300),y=level(h);
  const piece=(x,a,b,t,color)=>{
    const end=mix(a,b,t);
    if(!t)return;
    for(const [ink,w] of [[dark,5],[color,2.4]])
      line(ctx,[[x,end],[212,end]],ink,w,[5,6]);
    arrow(ctx,[x,a],[x,end],dark,12,25);
    arrow(ctx,[x,a],[x,end],color,6,19);
    dot(ctx,x,a,7,color,dark,2);
  };
  line(ctx,[[0,levelOfWater],[216,levelOfWater]],dark,7);
  line(ctx,[[0,levelOfWater],[216,levelOfWater]],ice,3.8);
  piece(79,200,y,m.range(6.6,7.65),gold);
  piece(111,levelOfWater,y,m.range(7.7,9.1),ice);
  const sign=(text,x,y,color,size,max=310)=>label(ctx,text,x,y,{color,size,max,weight:600});
  box(ctx,368,15,370,368,dark,19,"#e0c493");
  sign("Dasselbe Foto",553,56,cream,37);
  sign("Weg  "+span(travel),553,109,cream,36);
  for(const [title,cm,cy,col,at] of [["Ab dem Ring",h,185,gold,7.6],["Ab dem Wasser",300+h,299,ice,9.05]]){
    line(ctx,[[393,cy-36],[713,cy-36]],col,1.9);
    sign(title,553,cy,col,34);
    sign(m.t>=at?read(cm):"?",553,cy+48,col,40);
  }
}

function trail(ctx,x,from,to,progress,tint){
  const y=level(from),v=level(mix(from,to,progress));
  if(!progress)return;
  arrow(ctx,[x,y],[x,v],dark,12,25);
  arrow(ctx,[x,y],[x,v],tint,6.1,19);
  dot(ctx,x,y,6,tint,dark,2.4);
}
export function lampStudy(kind){
  const set=lampSite(kind);
  return step=>{
    const {route:q,idea,stop,share,water,travel}=step;
    const back=idea==="departure",both=idea==="return",photo=idea==="fraction";
    const from=back?q.to:q.from,to=back?q.from:q.to;
    const turn=both?q.legs[0].v:null;
    const goal=photo?stop:to;
    const rows=description(step);
    const alt="Eine Lampe hängt vor einer senkrechten Skala. Die Spitze rechts am Gehäuse zeigt "+read(from)+". Positive Höhen liegen über der Nullmarke.";
    const explain=(back?"Vom Ziel geht es zurück zum Start. ":photo?"Die Lampe hält für das Foto. ":"")+
      rows.want.map(([name,value])=>name+" "+value+".").join(" ")+
      (water?" Dieselbe Lampe ist "+span(300+stop)+" über dem Wasser.":"");
    return {duration:water?10.7:6.7,alt,explain,
      paint({ctx,m,model}){
        const show=model.show;
        set(ctx,m.t);
        const first=show?m.range(.6,both?2.45:4.3):0;
        const second=show&&both?m.range(2.94,4.96):0;
        const h=both?mix(mix(from,turn,first),goal,second):mix(from,goal,first);
        const y=level(h);
        line(ctx,[[0,200],[333,200]],"#091f2b",5);
        line(ctx,[[0,200],[333,200]],gold,2.9,[12,6]);
        const compare=water&&show&&m.t>=6.5;
        if(show&&photo&&!compare){
          line(ctx,[[101,level(from)],[101,level(to)]],dark,9);
          line(ctx,[[101,level(from)],[101,level(to)]],cream,4,[6,6]);
          const count=Number(share.d);
          for(let k=0;k<=count;k++){
            const Y=level(mix(from,to,k/count));
            line(ctx,[[83,Y],[119,Y]],dark,7.3);
            line(ctx,[[83,Y],[119,Y]],cream,3.8);
          }
        }
        if(show&&!compare){
          const marks=new Set([from,h]);
          if(both&&first===1)marks.add(turn);
          for(const at of marks)if(at!==0){
            const guide=[[both?77:101,level(at)],[210,level(at)]];
            line(ctx,guide,dark,4.7,[5,6]);
            line(ctx,guide,cream,2.1,[5,6]);
          }
          trail(ctx,both?77:101,from,both?turn:goal,first,ice);
          if(both)trail(ctx,118,turn,to,second,gold);
          if(idea==="arrival"){
            const a=level(Math.min(0,from)),b=level(Math.min(0,goal));
            group(ctx,{opacity:m.range(4.29,4.97)},()=>{
              line(ctx,[[81,a],[66,a],[66,b],[81,b]],dark,10);
              line(ctx,[[81,a],[66,a],[66,b],[81,b]],gold,5.7);
            });
          }
          if(photo)group(ctx,{opacity:m.range(4.28,4.74)},()=>{
            line(ctx,[[89,y],[213,y]],ice,2.8,[7,6]);
            dot(ctx,101,y,11,null,ice,3.4);
          });
        }
        if(compare)twoZeros(ctx,h,m,travel);
        brassLamp(ctx,166,y,m.t);
        scale(ctx);
        dot(ctx,212,y,7.7,"#ffdd70",dark,2.7);
        if(!compare)chart(ctx,rows,show&&m.t>=5.06,back,both);
      }};
  };
}
