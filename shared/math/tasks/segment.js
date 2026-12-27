import { handles } from "./handles.js";
import { choice } from "./answer.js";
import { interval } from "../models/interval.js";
import { baseline } from "../view/walk.js";
import { span } from "../view/interval.js";
import { line,label } from "../view/draw.js";
import { decimal } from "../view/plot.js";

// Both bounds, both inclusion choices and the context belong to the answer.
// Moving a handle previews a proposal without making a correctness judgement.
export function segment({min,max,from,to,expected,unit="",step=1,y=289,labelLeft="Beginn",labelRight="Ende",
  paper="tide",paint,alt,leftHint,rightHint,wrongLeft,wrongRight}){
  if(!expected.lo||!expected.hi||expected.empty)throw Error("Begrenztes Intervall erwartet");
  const format=n=>decimal(n)+(unit?" "+unit:"");
  const pick=x=>min+(x-64)*(max-min)/632,at=n=>64+(n-min)*632/(max-min);
  const fields=["left","right"].map((id,i)=>choice(id,(i?labelRight:labelLeft)+" einschließen?",
    {yes:"Ja, der Rand gehört dazu.",no:"Nein, der Rand bleibt offen."},expected[id]?"yes":"no",{wrong:i?rightHint:leftHint}));
  const widget=handles({paper,axes:"x",alt,
    controls:[{key:"a",label:labelLeft,min,max,start:from,format},{key:"b",label:labelRight,min,max,start:to,format}],
    describe:({a,b})=>labelLeft+" bei "+format(a)+", "+labelRight+" bei "+format(b)+".",
    points:({a,b})=>[{at:[at(a),y],pick:x=>({a:pick(x)})},{at:[at(b),y],pick:x=>({b:pick(x)})}],
    paint(frame){
      const {ctx,p,model}=frame;
      const {a,b}=model.positions,{left,right}=model.values;
      paint?.(frame);
      baseline(ctx,p,{from:min,to:max,y,step,size:23});
      const range=interval(a,b,{left:left==="yes",right:right==="yes"});
      if(a<=b)span(ctx,p,range,{at,y,min,max,color:p.other,empty:!!(left&&right)});
      for(const [i,n] of [a,b].entries()){
        const x=at(n),known=i?right:left;
        if(!known||a>b)line(ctx,[[x,y-13],[x,y+13]],p.mark,5);
        label(ctx,i?"B":"A",x+(a===b?(i?18:-18):0),y-37,{size:26,color:p.mark});
      }
      const text=a>b?"A liegt rechts von B":left&&right?
        (range.empty?"Leeres Intervall":(range.left?"[":"(")+decimal(a)+" ; "+decimal(b)+(range.right?"]":")")+" "+unit):
        "A und B markieren die Grenzen";
      label(ctx,text,380,368,{color:p.ink,size:27});
    }});
  return {fields,widget,validate:({a=from,b=to})=>{
    if(a>b)return "Setze A links von B oder auf denselben Wert.";
    if(!expected.lo.equals(a))return wrongLeft;
    if(!expected.hi.equals(b))return wrongRight;
  }};
}
