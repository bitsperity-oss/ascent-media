// Use the slider's public keyboard interface. A physical measurement can be
// represented by a finer integer scale, so pass the actual slider index.
export async function dial(frame,name,target){
  const input=frame.getByRole("slider",{name,exact:true});
  const read=async()=>Number(await input.inputValue());
  const min=Number(await input.getAttribute("min")),max=Number(await input.getAttribute("max"));
  if(!Number.isSafeInteger(target)||target<min||target>max)throw new RangeError(name+" außerhalb der Skala");
  if(target-min<Math.abs(target-await read()))await input.press("Home");
  if(max-target<Math.abs(target-await read()))await input.press("End");
  for(let i=0;i<35;i++){
    const current=await read(),delta=target-current;
    if(!delta)return;
    const jump=Math.max(2,Math.ceil((max-min)/10));
    await input.press(Math.abs(delta)>=jump?(delta>0?"PageUp":"PageDown"):(delta>0?"ArrowRight":"ArrowLeft"));
  }
  throw new Error(name+" konnte nicht eingestellt werden");
}
