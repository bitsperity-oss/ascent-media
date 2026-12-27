import { sowingBowl } from "../material/sowing-bowl.js";
import { forestTable } from "../material/bark.js";
import { grain } from "../material/fibre.js";
import { gradient,layer } from "../view/surface.js";
import { box,line,group,label } from "../view/draw.js";

// A specimen and its log entry. Counts shown on the note can be
// synchronized to the actual emergence of individual plants.
export function bowlNote(bits,{seed=508}={}){
  const n=bits.length,bowl=sowingBowl(n,seed),table=forestTable();
  const sheet=layer(318,277,ctx=>{
    box(ctx,8,7,310,270,"#29130666",7);
    box(ctx,1,1,308,268,gradient(ctx.createLinearGradient(0,0,220,267),
      "#fff1bd","#fffbe7","#f5e1b5"),6,"#825124");
    box(ctx,11,11,288,248,null,3,"#b49a6a");
    line(ctx,[[20,72],[290,72]],"#9c80548b",1.9);
    for(const y of [116,169,221])line(ctx,[[25,y],[284,y]],"#9c80543a",1.4);
    grain(ctx,13,seed,1);
  },1.6);
  return function(ctx,{growth=()=>1,title="Aussaat",result,detail}={}){
    table(ctx);
    const stages=bits.map((b,i)=>growth(i));
    const k=bits.reduce((s,b,i)=>s+Number(b&&stages[i]>=1),0);
    bowl(ctx,212,201,181,bits,{growth:i=>stages[i]});
    group(ctx,{x:562,y:197,angle:.061},()=>{
      ctx.drawImage(sheet,-155,-135,318,277);
      label(ctx,title,0,-94,{size:31,max:258,color:"#1a594a",weight:600,face:"Fraunces"});
      label(ctx,n+" Samen",0,-36,{size:27,color:"#44301d"});
      label(ctx,result??k+" gekeimt",0,16,{size:29,color:"#1a594a",max:253,weight:600});
      if(detail)label(ctx,detail,0,69,{size:28,color:"#994119",weight:600,max:259});
    });
  };
}
