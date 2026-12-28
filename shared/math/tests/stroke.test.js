import test from "node:test";
import assert from "node:assert/strict";
import { figurePoint,withStroke,setTick } from "../stage/stroke.js";
import { gridLine } from "../core/grid-line.js";

test("pointer coordinates invert a letterboxed picture for a scrolled canvas at any aspect",()=>{
  for(const [w,h] of [[760,400],[760,580],[330,720]]){
    for(const [width,height] of [[352,155],[740.4,511.25],[1280,302],[255,515]]){
      const scale=Math.min(width/w,height/h);
      const rect={left:35.5,top:-17.3,width,height};
      for(let x=-30;x<w+35;x+=21)for(let y=-20;y<h+40;y+=17){
        const clientX=rect.left+width/2+(x-w/2)*scale;
        const clientY=rect.top+height/2+(y-h/2)*scale;
        const [u,v]=figurePoint(rect,{clientX,clientY},w,h);
        assert.ok(Math.hypot(u-x,v-y)<1e-10);
      }
    }
  }
  assert.equal(figurePoint({width:0,height:100},{}),undefined);
});

test("press selects a writer once, release commits, cancellation never invents a point",()=>{
  const canvas=new EventTarget();
  const stage={style:{justifyContent:"center",paddingTop:"1rem"},
    getBoundingClientRect:()=>({top:-11}),querySelector:()=>({getBoundingClientRect:()=>({top:82.25})})};
  const pane={closest:()=>stage,style:{minHeight:"12rem"},getBoundingClientRect:()=>({height:461})};
  let capture,chosen=0,stopped=0;
  Object.assign(canvas,{closest:()=>pane,setPointerCapture:id=>{capture=id;},
    hasPointerCapture:id=>capture===id,getBoundingClientRect:()=>({left:0,top:0,width:760,height:400})});
  const data=[];
  const view=withStroke(canvas,{destroy(){stopped++;}},x=>{
    chosen++;
    if(x<0)return;
    const hand=x<300?"a":"b";
    return (u,v)=>data.push([hand,u,v]);
  });
  const send=(type,x,id=1,other={})=>canvas.dispatchEvent(Object.assign(new Event("pointer"+type),
    {clientX:x,clientY:106,pointerId:id,isPrimary:true,button:0,...other}));
  send("down",20,2,{isPrimary:false});send("down",20,1,{button:2});
  assert.equal(chosen,0);
  send("down",100);
  assert.equal(pane.style.minHeight,"461px");
  assert.deepEqual(stage.style,{justifyContent:"flex-start",paddingTop:"93.25px"});
  send("down",660,2);send("up",500,2);
  assert.equal(chosen,1);
  capture=undefined;
  send("move",230);
  send("up",675);
  assert.equal(pane.style.minHeight,"12rem");
  send("up",590);
  send("down",500);send("move",300);send("cancel",0);send("up",0);
  assert.deepEqual(data,[["a",100,106],["a",675,106],["b",500,106],["b",300,106]]);
  assert.equal(pane.style.minHeight,"12rem");
  send("down",240);
  canvas.dispatchEvent(Object.assign(new Event("lostpointercapture"),{pointerId:1}));
  assert.equal(pane.style.minHeight,"12rem");
  send("down",100);view.destroy();send("move",400);send("up",400);send("down",210);
  assert.equal(pane.style.minHeight,"12rem");
  assert.equal(stopped,1);
  assert.equal(data.length,6);
  assert.equal(chosen,4);
  assert.deepEqual(stage.style,{justifyContent:"center",paddingTop:"1rem"});
});

test("a slider dispatches one input only for a new tick",()=>{
  const input=new EventTarget();input.value="2";
  const values=[];input.addEventListener("input",e=>values.push([e.bubbles,input.value]));
  for(const n of [NaN,Infinity,1.9,2.4,2.5,3.01,-3.6])setTick(input,n);
  assert.deepEqual(values,[[true,"3"],[true,"-4"]]);
});

test("a quick stroke and its reverse light the same connected cells on every 12 by 12 route",()=>{
  const cells=Array.from({length:144},(_,i)=>[i%12,Math.floor(i/12)]);
  for(const a of cells)for(const b of cells){
    const path=gridLine(a,b);
    assert.deepEqual(path,gridLine(b,a).reverse());
    assert.deepEqual(path[0],a);assert.deepEqual(path.at(-1),b);
    assert.equal(path.length,Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))+1);
    for(let i=1;i<path.length;i++){
      const [x,y]=path[i],[u,v]=path[i-1];
      assert.equal(Math.max(Math.abs(x-u),Math.abs(y-v)),1);
      assert.ok(x>=0&&y>=0&&x<12&&y<12);
    }
  }
});
