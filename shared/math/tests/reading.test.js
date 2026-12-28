import test from "node:test";
import assert from "node:assert/strict";
import { readingFor,readRegion,readTogether } from "../view/reading.js";
import { label } from "../view/draw.js";
import { detailWindow } from "../models/detail-window.js";

test("the reading window follows the first readable term, including nested groups",()=>{
  let transform={a:1,b:0,c:0,d:1,e:0,f:0};
  const ctx={globalAlpha:1,getTransform:()=>({...transform,inverse:()=>({multiply:m=>m})})};
  const original=readingFor(ctx,()=>{
    readRegion(ctx,40,20,600,115);
    ctx.globalAlpha=.4;
    readRegion(ctx,120,304,472,72);
  });
  assert.deepEqual(original,[40,20,600,115]);
  const portrait=detailWindow([950,500],[380,660]);
  assert.deepEqual(portrait.read(original,[760,400]),[40/760+.2-14/950,.5]);
  assert.deepEqual(portrait.read([264,164,80,40],[760,400]),[.4,.5]);
  assert.deepEqual(portrait.read([620,215,120,85],[760,400]),[.8,.5]);
  const wide=detailWindow([1450,700],[760,180]);
  const top=wide.read(original,[760,400]);
  assert.ok(Math.abs((top[1]-20/400)*700-80)<1e-10);
  assert.deepEqual(detailWindow([740,380],[960,580]).read(original,[760,400]),[.5,.5]);

  ctx.globalAlpha=1;
  const region=readingFor(ctx,()=>{
    readRegion(ctx,72,16,600,115);
    transform={a:0,b:-2,c:-2,d:0,e:500,f:200};
    readRegion(ctx,10,20,60,70);
  });
  assert.deepEqual(region,[320,60,140,120]);
  assert.deepEqual(readingFor(ctx,()=>readRegion(ctx,10,20,60,70,25)),[320,60,140,120,50]);
});

test("a measured line retains its true size after fitting and alignment",()=>{
  const matrix={a:1,b:0,c:0,d:1,e:0,f:0};
  const ctx={globalAlpha:1,getTransform:()=>({...matrix,inverse:()=>({multiply:m=>m})}),
    save(){},restore(){},fillText(){},measureText:()=>({width:200})};
  for(const [align,left] of [["left",400],["right",300],["center",350]]){
    const draw=()=>label(ctx,"Eine Zeile",400,110,{align,read:true,size:40,max:100});
    assert.deepEqual(readingFor(ctx,draw),[left,97,100,26,20]);
  }
});

test("a conclusion and its remainder share a crop, including translated groups",()=>{
  let shift=0;
  const ctx={globalAlpha:1,getTransform:()=>({a:1,b:0,c:0,d:1,e:shift,f:0,inverse:()=>({multiply:m=>m})})};
  const paint=()=>readTogether(ctx,()=>{
    readRegion(ctx,100,310,320,45,34);
    shift=400;
    readTogether(ctx,()=>readRegion(ctx,60,21,100,36,28));
    shift=0;
    return "drawn";
  });
  assert.equal(paint(),"drawn");
  assert.deepEqual(readingFor(ctx,paint),[100,21,460,334,28]);
  assert.deepEqual(readingFor(ctx,()=>{
    readRegion(ctx,7,9,23,41);
    assert.throws(()=>readTogether(ctx,()=>{
      readRegion(ctx,4,0,20,20);
      throw new Error("cancel");
    }),/cancel/);
  }),[7,9,23,41]);
});

test("future or hidden labels never leak across frames or canvas contexts",()=>{
  const matrix={a:1,b:0,c:0,d:1,e:0,f:0};
  const ctx={globalAlpha:1,getTransform:()=>({...matrix,inverse:()=>({multiply:m=>m})})};
  const secondary={...ctx};
  assert.deepEqual(readingFor(ctx,()=>{
    readRegion(ctx,10,20,70,80);
    readRegion(secondary,20,30,40,50);
    assert.deepEqual(readingFor(ctx,()=>readRegion(ctx,1,1,50,45)),[1,1,50,45]);
  }),[10,20,70,80]);
  assert.throws(()=>readingFor(ctx,()=>readRegion(ctx,0,0,30,NaN)),RangeError);
  readRegion(ctx,0,0,30,NaN);
  assert.equal(readingFor(ctx,()=>{}),undefined);
});
