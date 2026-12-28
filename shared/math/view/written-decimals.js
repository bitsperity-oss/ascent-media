import { box,line,group,label } from "./draw.js";
import { mix } from "../core/numbers.js";

// Long division after the decimal separator. One row of the working
// stays in the CURRENT unit. A remainder of 2 tenths and one of 2
// hundredths play identical roles but represent different quantities.
export function writtenDecimals(ctx,p,q,{whole=0,zeros=0,rows=[],bar=0,note}={}){
  const k=q.integer.answer;
  if(q.n>999||q.d>99||k>9||zeros>3||rows.length>3)
    throw RangeError("Blatt auf drei Nachkommastellen ausgelegt");
  const dx=40,x=i=>137+i*dx,Y=44,X=i=>487+i*dx;
  const row=i=>99+91*i;
  const write=(value,u,y,color=p.ink,size=38)=>label(ctx,String(value),u,y,{size,color,weight:570});
  const align=(v,i,y,ink=p.ink,size=35)=>{
    const text=String(v);
    for(const [a,d] of [...text].entries())write(d,x(i+a-text.length+1),y,ink,size);
  };
  const comma=u=>line(ctx,[[u+19,Y+11],[u+15,Y+22]],p.ink,5);
  box(ctx,14,9,732,381,"#fffae8",13,p.grid);
  for(let i=0;i<8;i++)line(ctx,[[30,76+i*39],[729,76+i*39]],"#9fbba43b",1.3);
  align(q.n,0,Y,p.ink,40);
  if(zeros>0){
    comma(x(0));
    for(let i=1;i<=zeros;i++)write("0",x(i),Y,p.other);
  }
  write(":",315,Y);write(q.d,365,Y);write("=",429,Y);
  group(ctx,{opacity:whole},()=>{
    write(k,X(0),Y,p.mark,40);
    comma(X(0));
    align(q.integer.rest,0,row(0),p.other);
  });
  const digits=rows.filter(s=>s.take>0).length;
  if(whole===0)write("?",X(0),Y,p.mark);
  else if(!bar&&(q.period||digits<q.steps.length))write("…",X(digits+1),Y,p.mark);
  const decimal=(i,d)=>write(d,X(i+1),Y,p.mark,40);
  for(const [i,s] of rows.entries()){
    const step=q.at(i);
    if(!step)break;
    const {available,digit,taken,rest}=step;
    const y=row(i),u=x(i+1);
    group(ctx,{opacity:s.down},()=>{
      write(0,u,mix(Y,y,s.down),p.mark,35);
    });
    group(ctx,{opacity:s.take},()=>{
      if(!bar||i<q.begin+q.period.length)decimal(i,digit);
      align(taken,i+1,y+43);
      const left=x(i+1-available.length);
      write("−",left,y+43);
      line(ctx,[[left-17,y+65],[u+20,y+65]],p.ink,2.4);
    });
    group(ctx,{opacity:s.leave},()=>{
      align(rest,i+1,row(i+1),p.other);
      box(ctx,358,y-7,355,69,rest===0?"#dceccc":p.soft,10,p.grid);
      label(ctx,available+" = "+digit+" · "+q.d+" + "+rest,535,y+28,
        {color:p.ink,size:33,weight:600,max:337});
    });
  }
  if(bar){
    const from=X(q.begin+1)-13,to=X(q.begin+q.period.length)+13;
    line(ctx,[[from,19],[mix(from,to,bar),19]],p.mark,4);
  }
  if(note)label(ctx,note,536,365,{size:31,max:351,color:p.mark,weight:600});
}
