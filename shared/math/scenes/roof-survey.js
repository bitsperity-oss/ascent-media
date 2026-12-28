import { catchmentMap } from "./catchment-map.js";

// Horizontal projection in metres. The square is a measuring overlay.
// The greenhouse below it has a ridge and two sloping glass surfaces.
export function roofSurvey(){
  const paint=catchmentMap();
  return (ctx,frame)=>{
    paint(ctx,frame);
    if(frame.width>2.25)return;
    const px=frame.meters;
    ctx.save();
    ctx.fillStyle="#113d335e";
    ctx.fillRect(-.5,-.5,1,1);
    ctx.strokeStyle="#fffbe4ac";
    ctx.lineWidth=Math.max(.0027,px*1.1);
    ctx.beginPath();
    for(let i=1;i<10;i++){
      const d=(i-5)/10;
      ctx.moveTo(-.5,d);ctx.lineTo(.5,d);
      ctx.moveTo(d,-.5);ctx.lineTo(d,.5);
    }
    ctx.stroke();
    ctx.fillStyle="#ffc454a6";
    ctx.fillRect(-.5,-.5,.1,.1);
    ctx.lineJoin="miter";
    ctx.strokeStyle="#1d321dd9";
    ctx.lineWidth=.024;
    ctx.strokeRect(-.5,-.5,1,1);
    ctx.strokeStyle="#ffda88";
    ctx.lineWidth=.012;
    ctx.strokeRect(-.5,-.5,1,1);
    ctx.restore();
  };
}
