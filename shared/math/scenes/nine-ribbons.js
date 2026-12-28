import {lanternGarden} from "../material/lantern.js";
import {group,box,line,label} from "../view/draw.js";
import {gradient} from "../view/surface.js";
import {mix} from "../core/numbers.js";

export const ink="#0c2530",light="#fff2cd",cyan="#a0ffe9",gold="#ffd073";
export const words=(ctx,s,x,y,color=light,size=37,max=630)=>
  label(ctx,String(s),x,y,{color,size,max,weight:600});

// One bar above one digit, even with a nonrepeating prefix.
// Reconstruct the inscription from the same data used by the exercise.
export function oneBar(ctx,q,x,y,size=54){
  const prefix=String(q.whole)+","+q.prefix;
  let u=x-size*.31*(prefix.length-1)-size*.48;
  for(const digit of prefix){
    words(ctx,digit,u,y,light,size);
    u+=size*(digit===","?.42:.62);
  }
  words(ctx,q.digit,u,y,gold,size);
  line(ctx,[[u-size*.27,y-.57*size],[u+size*.27,y-.57*size]],gold,4);
  words(ctx,"m",u+size*.9,y,light,size*.8);
}

export function lanterns(){
  const garden=lanternGarden();
  return (ctx,m,show)=>{
    garden(ctx,m,i=>show?.53+.47*m.stagger(i,.18,.18,.48):1);
    box(ctx,23,139,714,237,"#04151b88",24);
    box(ctx,22,134,714,236,gradient(ctx.createLinearGradient(64,156,372,361),
      "#20404a",ink,"#132f3b"),21,"#efbe73");
    box(ctx,31,143,696,218,null,15,"#efbe7344");
  };
}

// A row represents ten equal measures. The tenth piece in each row
// cannot supply all nine lanterns. It moves to the next unit together
// with all the other leftover pieces.
export function tenths(ctx,count,{split=0,share=0,carry=0}={}){
  const y=j=>206+31*j;
  const fabric=gradient(ctx.createLinearGradient(57,196,689,298),"#ffda78","#ffc863","#ffdd94");
  for(let j=0;j<count;j++){
    for(let i=0;i<10;i++){
      const edge=i===9;
      const w=mix(64,58,split),x=92+i*64;
      const u=mix(x,edge?673:x-5,share),v=y(j);
      const a=edge?carry:0;
      const px=mix(u,380+(j-(count-1)/2)*64,a);
      const py=mix(v,270,a);
      group(ctx,{opacity:edge?1:1-carry},()=>{
        const tone=edge&&share>.54?cyan:fabric;
        box(ctx,px-w/2,py-10,w+.2,21,tone,3*split);
        for(const z of [-6,6])
          line(ctx,[[px-w/2+2,py+z],[px+w/2-2,py+z]],"#754223a1",1.36,[6,3]);
      });
    }
  }
  group(ctx,{opacity:share*(1-carry)},()=>{
    for(let i=0;i<10;i++)box(ctx,55+i*64+(i===9?10:0),y(0)-15,64,
      (count-1)*31+30,null,7,i===9?cyan:gold+"88");
  });
}
