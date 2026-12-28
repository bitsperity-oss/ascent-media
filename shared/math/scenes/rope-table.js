import {box,group,line,dot,label,brace} from "../view/draw.js";
import {gradient,layer} from "../view/surface.js";
import {lilyPond} from "../material/jetty.js";
import {forestTable} from "../material/bark.js";
import {grain} from "../material/fibre.js";
import {hemp} from "../material/hemp.js";
import {mix} from "../core/numbers.js";

const ink="#113630",fox="#812b13",pine="#15534b",ivory="#fff5d5",teal="#12695d";
const x=78,span=604;
const sign=(ctx,s,u,v,color=ink,max=582,size=37)=>label(ctx,String(s),u,v,{color,size,max,weight:600});

// A paper drafting mat laid over three different work surfaces. The mat
// never moves, so an endpoint stays anchored while a second length slides.
function mat(kind){
  const scene=kind===0?lilyPond(81):kind===1?forestTable():null;
  const still=layer(760,400,g=>{
    if(!scene){
      box(g,0,0,760,400,"#a33f20");
      for(let i=0;i<760;i+=42)box(g,i,0,21,400,"#f9d8959b");
      for(let i=0;i<400;i+=42)box(g,0,i,760,21,"#fff9ce7a");
    }
    const wash=gradient(g.createLinearGradient(46,233,699,79),"#e0b576","#ffedbf","#fffae7","#f4d294");
    box(g,51,29,677,355,"#241c1282",17);
    box(g,44,21,672,352,wash,13,"#563819");
    box(g,53,30,654,334,null,8,"#81542f");
    box(g,58,35,644,324,null,6,"#9f6b377f");
    for(const a of [67,693])for(const b of [44,350]){
      dot(g,a,b+1.6,8.5,"#5e3a1c88");
      dot(g,a,b,7.6,gradient(g.createLinearGradient(a-3,b-7,a+2,b+7),"#fcab45","#ffefac","#946021"),"#663815");
      line(g,[[a-4.1,b+2.6],[a+4.1,b-2.6]],"#755224",2.4);
    }
    grain(g,12,511+kind,.88);
  },1.65);
  return (ctx,t)=>{scene?.(ctx,t);ctx.drawImage(still,0,0,760,400);};
}
function cord(ctx,u,y,width,band=false){
  if(width<.2)return;
  box(ctx,u-2,y-6,width+4,26,"#54250843",8);
  group(ctx,{},()=>{
    ctx.beginPath();ctx.rect(u,0,width,400);ctx.clip();
    if(band){
      box(ctx,u,y-13,width,26,gradient(ctx.createLinearGradient(u,y-13,u,y+13),"#143632",teal,"#1d8273",pine),2);
      for(const v of [-8,8])line(ctx,[[u,y+v],[u+width,y+v]],"#ffecad",1.9,[6,4]);
    }else{
      hemp(ctx,p=>[u+p*width,y],{width:24,count:Math.max(1,Math.round(width/10.5))});
      for(const a of [u,u+width-10]){
        box(ctx,a,y-14,10,28,fox,2);
        line(ctx,[[a+4,y-13],[a+4,y+12]],"#ffbc79",1.6);
      }
    }
  });
}
function notches(ctx,start,y,total,number,t,colour=ink){
  for(let i=0;i<=number;i++)group(ctx,{opacity:t(i)},()=>{
    const a=start+total*i/number;
    line(ctx,[[a,y-21],[a,y+21]],ivory,6.8);
    line(ctx,[[a,y-21],[a,y+21]],colour,3.8);
  });
}
function ticket(ctx,s,alpha){
  group(ctx,{opacity:alpha},()=>{
    box(ctx,89,292,582,54,pine,26);
    sign(ctx,s,380,318,ivory,554,38);
  });
}
function spool(ctx,p){
  group(ctx,{x:369,y:213,opacity:1-p},()=>{
    const cord=[[0,21],[70,32],[130,17],[174,17]];
    line(ctx,cord,"#582b1d45",22);
    line(ctx,cord,pine,17);
    line(ctx,cord,ivory,2.1,[7,6]);
    group(ctx,{x:-58,angle:-.13+p*.6},()=>{
      box(ctx,-63,-29,129,75,"#59230346",8);
      box(ctx,-63,-38,129,75,"#d59647",8,"#633519");
      for(const u of [-63,47]){
        const gold=gradient(ctx.createLinearGradient(0,-46,0,45),"#975323","#ffd98b","#d19048","#83441c");
        box(ctx,u,-46,20,92,gold,6,"#60371c");
        line(ctx,[[u+4,-28],[u+4,26]],"#f9d793",1.9);
      }
      box(ctx,-43,-42,90,84,gradient(ctx.createLinearGradient(0,-44,0,42),"#0d4238","#419b83","#1f776b","#0e473a"),5);
      for(let i=0;i<18;i++)line(ctx,[[i*4.8-36,-39],[i*4.8-40,39]],i%2?"#0d302976":"#fff7b587",2);
    });
    dot(ctx,152,5,33,"#fffae7",fox,3.8);
    sign(ctx,"?",152,5,fox,48,44);
  });
}
function givens(ctx,q,done){
  sign(ctx,q.a+" m",227,72,ink,248,42);
  sign(ctx,q.b+(q.idea==="part"?" davon":q.idea==="whole"?" vom Ganzen":" m"),526,72,fox,290,39);
  line(ctx,[[372,48],[372,92]],"#795132",2.4);
  if(!done)ticket(ctx,({
    part:"Wie lang ist das Teilstück?",whole:"Wie lang ist alles?",
    gap:"Wie groß ist die Lücke?",join:"Wie lang sind beide zusammen?",
    measure:"Wie oft passt das Muster?"
  })[q.idea],1);
}

export function ropeTable(kind){
  const background=mat(kind);
  return q=>{
    const {a,b,result,idea,full,tail,grid}=q;
    const measuring=idea==="measure",adding=idea==="join",gap=idea==="gap";
    const single=idea==="part"||idea==="whole";
    const partial=tail.n!==0n;
    const extent=adding||idea==="whole"?result:measuring&&partial?b.mul(full+1n):a;
    const size=l=>l.div(extent).number()*span;
    const w=size(a),v=size(b),end=x+w;
    const resultLine=result+(measuring?" Musterlängen":" m");
    const alt=single?"Eine Schnur misst "+a+" m. Daneben steht "+b+(idea==="part"?" davon.":" vom Ganzen."):
      "Zwei Längen von "+a+" m und "+b+" m mit demselben Anfang.";
    const explain={
      join:"Beide Stücke liegen lückenlos hintereinander.",
      gap:"Nur die Lücke zwischen beiden Enden ist markiert.",
      part:"Die grüne Markierung reicht über "+b.n+" von "+b.d+" gleichen Abschnitten.",
      whole:"Aus "+b.n+" bekannten Abschnitten werden "+b.d+" Abschnitte gleicher Länge.",
      measure:"Die Schnur reicht über "+full+" ganze Muster und noch "+tail+" eines Musters."
    }[idea];
    return {duration:5.7,alt,explain:explain+" Gesucht waren "+resultLine+".",
      paint({ctx,m,model}){
        background(ctx,m.t);
        const show=model.show;
        givens(ctx,q,show);
        const move=m.range(1,3.35);
        const tick=i=>show?m.range(.18+i*.052,.75+i*.052):0;
        cord(ctx,x,128,w);
        if(adding||gap){
          const u=adding?x+w*move:x,y=mix(233,adding?128:209,move);
          cord(ctx,u,y,v,true);
          notches(ctx,x,128,w,grid.counts[0],tick);
          notches(ctx,u,y,v,grid.counts[1],tick);
          const start=gap?x+v:x;
          group(ctx,{opacity:m.range(3.21,3.92)},()=>{
            for(const a of [start,x+span])line(ctx,[[a,149],[a,239]],fox,2.7,[5,6]);
            brace(ctx,start,x+span,242,22,fox,4.2);
          });
        }else if(measuring){
          const y=mix(233,207,move);
          cord(ctx,x,y,v,true);
          notches(ctx,x,128,w,grid.counts[0],tick);
          notches(ctx,x,y,v,grid.counts[1],tick);
          for(let j=1;j<=Number(full);j++){
            const copy=m.range(.92+j*.84,2.05+j*.84);
            if(!copy)continue;
            const u=x+j*v*copy,last=j===Number(full)&&partial;
            const stop=last?size(q.rest):v;
            group(ctx,{y:32*Math.sin(Math.PI*copy),opacity:copy},()=>{
              cord(ctx,u,y,stop,true);
              notches(ctx,u,y,stop,last?grid.counts[0]%grid.counts[1]:grid.counts[1],tick);
              if(last)box(ctx,u+stop,y-13,v-stop,26,"#efe3c9",1,"#73573d");
            });
          }
          group(ctx,{opacity:m.range(3.6,4.32)},()=>{
            line(ctx,[[end,150],[end,236]],fox,3.2,[4,5]);
            sign(ctx,"Rest "+q.rest+" m  =  "+tail+" Muster",380,259,fox);
          });
        }else{
          const length=size(q.piece);
          const unit=Number(b.n),amount=Number(b.d);
          const n=idea==="part"?amount:unit;
          notches(ctx,x,128,w,n,tick);
          if(show){
            for(let i=0;i<(idea==="part"?unit:amount);i++){
              const s=m.range(.84+i*.47,1.77+i*.47);
              if(!s)continue;
              const from=x+(i%n)*length,u=mix(from,x+i*length,s),y=mix(128,197,s);
              group(ctx,{opacity:s},()=>cord(ctx,u,y,length,true));
            }
            group(ctx,{opacity:m.range(3.7,4.22)},()=>{
              notches(ctx,x,197,size(result),idea==="part"?unit:amount,()=>1);
              sign(ctx,"Ein Abschnitt misst "+q.piece+" m",380,255,fox);
            });
          }
          spool(ctx,show?m.range(0,.68):0);
        }
        if(show)ticket(ctx,resultLine,m.range(4.23,4.86));
      }};
  };
}
