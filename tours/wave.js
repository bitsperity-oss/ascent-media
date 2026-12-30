// The only clock in the work is Ascent's. Walk that same clock in both languages.
import assert from "node:assert/strict";

export default async function({page,work,size,snap}) {
  const only=process.env.ONLY?.split(",");
  page.setDefaultTimeout(90000);
  await work.waitForFunction(()=>globalThis.film?.time>0,undefined,{timeout:90000});
  const variant=await work.evaluate(()=>{
    film.paused=true;
    film.sharpen(innerWidth>1600?1:Math.min(devicePixelRatio,1.65));
    return document.documentElement.lang+"-"+(matchMedia("(prefers-reduced-motion: reduce)").matches?"calm":"motion");
  });
  const steps=[
    ["stars",.24,"01-night"],["turn",.31,"02-light"],["turn",.58,"03-bend"],["cab",.41,"04-cab"],
    ["up",.54,"05-roof"],["city",.5,"06-city"],["plan",.88,"07-place"],["wave",.78,"08-wave"],
    ["first",.56,"09-proposal"],["door",.79,"10-words"],["steps",.64,"11-objection"],
    ["anchor",.59,"12-thread"],["edit",.44,"13-revision"],["edit",.86,"14-entrance"],
    ["agree",.60,"15-support"],["promise",.81,"16-still-lit"],["hands",.313,"16-shop"],["hands",.78,"17-commitments"],
    ["midnight",.067,"18-before"],["midnight",.177,"18-marquee"],["midnight",.229,"19-steps"],["midnight",.38,"20-skyline"],
    ["midnight",.55,"21-rise"],["midnight",.715,"22-coast"],["midnight",.92,"23-earth"],
    ["report",.64,"24-report"],["elsewhere",.697,"25-london"],
    ["choice",.20,"26-river"],["choice",.788,"27-street"],["back",.28,"28-return"],
    ["three",.68,"29-orion"],["again",.44,"30-up"],
  ];
  for (const [key,at,name] of steps) {
    if(only&&!only.includes(name.slice(0,2)))continue;
    const frame=await work.evaluate(async({key,at})=>{
      const reached=await film.to(()=>film.state.ready&&film.act===key&&film.time-film.state.since>=at*film.state.span);
      if(!reached)throw new Error(key+" not reached from "+film.act);
      await film.run(0);
      const {dim,shops,planet}=film.state.view;
      return {dim,shops,points:planet?.points,lights:key==="again"?film.belt():[film.cabLight()],w:innerWidth,h:innerHeight};
    },{key,at});
    if(key==="stars"||key==="again") {
      assert.equal(frame.lights.length,key==="stars"?1:3);
      for(const {x,y} of frame.lights)assert(x>0 && x<frame.w && y>0 && y<frame.h*.72,"Light outside the picture");
    }
    const code=name.slice(0,2);
    const circuits=[frame.dim,frame.shops];
    if(["15","16","17"].includes(code)||name==="18-before")assert.deepEqual(circuits,[0,0],"Backing a plan cannot switch a light");
    if(name==="18-marquee")assert.deepEqual(circuits,[1,0],"The theatre acts first");
    if(["19","24"].includes(code))assert.deepEqual(circuits,[1,1],"Both signs should be dark");
    const place=["08","09","23","24"].includes(code)?"ny":["25","26"].includes(code)?"london":code==="27"?"sydney":null;
    if(place){
      const pin=frame.points?.[place];
      assert(pin?.z>0 && pin.x>=0 && pin.x<=frame.w && pin.y>=0 && pin.y<=frame.h,place+" must be visible");
    }
    await page.waitForTimeout(315);
    await snap(variant+"-"+name);
  }
  const time=await work.evaluate(async()=>{
    if(!await film.to(()=>film.isOver))throw new Error("Missing end of film");
    await film.run(0);
    return film.time;
  });
  if(!only){
    await work.click("#together-ask");
    await page.waitForTimeout(310);
    await snap(variant+"-31-notes");
    await work.click("#together-back");
  }
  console.log(size,variant,"takes",time.toFixed(2),"seconds");
}
