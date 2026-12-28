import {forestTable} from "../material/bark.js";
import {group,box,dot,line,label} from "../view/draw.js";
import {gradient,layer} from "../view/surface.js";
import {grain} from "../material/fibre.js";

export const ink="#0c282d",white="#fff8d8",pine="#a5efdb",gold="#ffce72",brick="#ffb394";
export const text=(ctx,s,x,y,color=white,size=38,max=623)=>
  label(ctx,String(s),x,y,{color,size,max,weight:600});

export function brassDesk(){
  const table=forestTable();
  const back=layer(760,400,g=>{
    table(g);
    box(g,37,29,704,362,"#0d1412aa",24);
    box(g,27,17,706,362,gradient(g.createLinearGradient(36,24,687,368),
      "#fff1bd","#ac6934","#ffd77a","#a75b19"),21,ink);
    box(g,31,21,698,354,gradient(g.createRadialGradient(398,136,18,372,205,490),
      "#20484b","#12333d","#0b202e"),17);
    box(g,41,31,678,334,null,12,"#fbd08d63");
    for(const x of [49,711])for(const y of [42,354]){
      dot(g,x,y,7.3,"#dfb15d",ink,2.4);
      line(g,[[x-3,y+3],[x+3,y-3]],"#633914",2.4);
    }
    grain(g,8,144);
  },1.57);
  return ctx=>ctx.drawImage(back,0,0,760,400);
}
function face(ctx,x,y,r,n,fill,edge){
  if(n===2)dot(ctx,x,y,r,fill,edge,2.4);
  else box(ctx,x-r,y-r,2*r,2*r,fill,9,edge);
}

// Round twos and square fives. Other prime factors use a red rim.
// A missing partner is an empty socket until its factor is supplied.
export function key(ctx,n,x,y,{r=30,focus=false,empty=false}={}){
  const c=n===2?pine:n===5?gold:n===1?white:brick;
  face(ctx,x,y+3,r,n,"#06161b","#141a17");
  if(focus)face(ctx,x,y,r+5,n,null,white);
  if(empty){
    face(ctx,x,y,r,n,ink,c);
    text(ctx,"?",x,y+1,c,1.31*r);
    return;
  }
  face(ctx,x,y,r,n,c,ink);
  text(ctx,n,x,y+1,ink,1.35*r,1.74*r);
}
export function times(ctx,x,y){
  dot(ctx,x,y,4.7,white);
}
export function around(x,i,n,pitch){return x+(i-(n-1)/2)*pitch;}
export function lot(ctx,parts,x,y,{pitch=88,r=30,focus=[],empty=[]}={}){
  for(const [i,p] of parts.entries()){
    const u=around(x,i,parts.length,pitch);
    key(ctx,p,u,y,{r,focus:focus.includes(i),empty:empty.includes(i)});
    if(i>0)times(ctx,u-pitch/2,y);
  }
}

// Each row in the model becomes one pair on screen. The order of
// factors is irrelevant. Empty slots always represent multiplication.
export function twins(ctx,series,{x=380,y=187,spacing=205,
    appear=()=>1,fill=()=>0,totals=0,highlight=false,limit=series.length}={}){
  for(const [i,row] of series.entries()){
    if(i>=limit)break;
    const u=around(x,i,series.length,spacing);
    group(ctx,{opacity:appear(i)},()=>{
      if(i)times(ctx,u-spacing/2,y);
      box(ctx,u-84,y-46,168,92,ink,18,"#cfb37a");
      times(ctx,u,y);
      for(const [n,held,dx] of [[2,row.two,-40],[5,row.five,40]]){
        const v=held?1:fill(i,n);
        if(!held&&v<1)group(ctx,{opacity:1-v},()=>key(ctx,n,u+dx,y,{empty:true}));
        if(v>0)group(ctx,{opacity:v},()=>key(ctx,n,u+dx,y-(1-v)*42,{focus:!held&&highlight}));
      }
      group(ctx,{opacity:totals},()=>{
        line(ctx,[[u-51,y+51],[u-51,y+62],[u+51,y+62],[u+51,y+51]],"#f9d38a",2.6);
        text(ctx,"10",u,y+87,white,33);
      });
    });
  }
}
