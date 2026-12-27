import "./board.css";
import { el,button } from "../stage/dom.js";
import { sketch,sideNames } from "../models/sketch.js";
import { picture } from "../view/picture.js";
import { group,dot,line,polygon } from "../view/draw.js";
import { straight,vertex,sweep } from "../view/construction.js";
import { rightMark } from "../view/angles.js";
import { distance } from "../models/plane.js";
import { minus,times,unit as direction } from "../models/geometry.js";

const tools={
  radius:["Zirkel mit Maß","Einstich","Radius"],
  circle:["Kreis durch Punkt","Mittelpunkt","Durch"],
  segment:["Strecke","Von","Nach"],
  line:["Gerade","Erster Punkt","Zweiter Punkt"],
  mid:["Mittelsenkrechte","Strecke"],
  angle:["Winkelhalbierende","Scheitel"],
  median:["Seitenhalbierende","Ecke"],
  cross:["Schneiden","Erste Linie","Zweite Linie"],
  foot:["Lot","Von","Auf"]
};

export function board({base,operations,unit=1,radii=[],paper="linen",alt,underlay,overlay,offsets={},key="steps"}){
  const vertices=Object.keys(base),sides=sideNames(base);
  return ({container,record,update,ui})=>{
    const canvas=el("canvas",{role:"img","aria-label":alt});
    const tool=el("select",{"aria-label":"Werkzeug"},...operations.map(op=>el("option",{value:op},tools[op][0])));
    const args=el("div",{class:"board-input"}),status=el("div",{role:"status",class:"board-status"});
    const history=el("ol",{});
    const go=button("Zeichnen",draw,"plus","primary"),undo=button("Schritt zurück",()=>back(-1),"undo","round"),
      redo=button("Wiederherstellen",()=>back(1),"redo","round");
    const row=el("div",{class:"board-tools"},tool,undo,redo);
    container.append(canvas,el("div",{class:"board"},row,args,status,
      el("details",{},el("summary",{},"Konstruktionsprotokoll"),history)));
    let actions=record.values[key]??[],data=sketch(base,actions,unit),at=-Infinity;
    const future=[];
    function paint(frame){
      const {ctx,p,m}=frame;
      if(underlay)underlay({...frame,data});
      if(vertices.length>2)polygon(ctx,Object.values(base),p.soft+"55",p.ink,3);
      else line(ctx,Object.values(base),p.ink,3);
      for(const [i,item] of data.items.entries()){
        const {op,a,b,radius,y}=item;
        const t=i===actions.length-1?m.range(0,.84):1;
        const ink=data.curves.indexOf(item)%2?p.other:p.mark;
        if(radius)sweep(ctx,p,a,radius,t,{color:ink});
        else if(op==="segment")line(ctx,[a,b],p.ink,4);
        else if(op==="foot"){
          line(ctx,[a,b],p.mark,3);
          const target=distance(data.points[y[0]],b)>18?y[0]:y[1];
          rightMark(ctx,p,a,b,data.points[target],{size:15});
        }else if(op!=="cross"){
          straight(ctx,a,b,ink,{t,width:2.6,dash:op==="line"?[]:[9,6]});
          if(op==="mid"||op==="median")dot(ctx,...(op==="mid"?a:b),4,ink);
        }
      }
      if(overlay)overlay({...frame,data,record});
      const placed=[];
      for(const [name,q] of Object.entries(data.points)){
        const candidates=offsets[name]?[offsets[name]]:[[0,-28],[-26,0],[26,0],[0,28],[-21,22],[22,22]];
        const normal=data.items.find(it=>it.op==="foot"&&it.end===name);
        if(normal&&!offsets[name])candidates.unshift(times(direction(minus(q,normal.a)),31));
        const offset=candidates.find(([u,v])=>{
          const pt=[q[0]+u,q[1]+v];
          return pt[0]>13&&pt[0]<747&&pt[1]>15&&pt[1]<385&&
            placed.every(p=>distance(pt,p)>28)&&Object.values(data.points).every(p=>distance(pt,p)>18);
        })??candidates[0];
        placed.push([q[0]+offset[0],q[1]+offset[1]]);
        group(ctx,{opacity:.93},()=>dot(ctx,...placed.at(-1),17,p.paper));
        vertex(ctx,p,q,name,{offset,r:6});
      }
    }
    const view=picture(canvas,time=>{
      const t=ui.calm.matches?1:Math.min(1,(time-at)/1000);
      return {paint,t,playing:t<1,paper};
    });
    let first,second,active;
    function control(name,entries,selected){
      const input=el("select",{"aria-label":name});
      for(const it of entries){
        const [value,text]=Array.isArray(it)?it:[it,it];
        input.append(el("option",{value},String(text)));
      }
      if(selected!=null&&entries.length)input.value=String(selected);
      if(input.selectedIndex===-1&&entries.length)input.selectedIndex=0;
      args.append(el("label",{},name,input));
      return input;
    }
    function select(){
      const op=tool.value,labels=tools[op],names=Object.keys(data.points);
      const curves=data.curves.map(({text},i)=>[i,(i+1)+" · "+text]);
      const points=op==="mid"?sides:op==="angle"||op==="median"?vertices:names;
      args.replaceChildren();
      first=control(labels[1],op==="cross"?curves:points);
      second=labels[2]?control(labels[2],op==="cross"?curves:op==="radius"?radii.map(r=>[r,r+" cm"]):
        op==="foot"?sides:names,op==="cross"?1:op==="radius"||op==="foot"?null:"B"):null;
      active=first;
      const blocked=op==="cross"&&curves.length<2;
      if(blocked)status.textContent="Zum Schneiden brauchst du zuerst zwei Geraden oder Kreise.";
      go.disabled=blocked;
      go.textContent=op==="cross"?"Schneiden":"Zeichnen";
      args.append(go);
      for(const input of [first,second].filter(Boolean)){
        input.onfocus=()=>{active=input;};
        input.onchange=()=>{active=input===first&&second?second:first;};
      }
    }
    tool.onchange=()=>{status.replaceChildren();select();};
    canvas.onclick=e=>{
      if(["angle","median","line","segment","radius","circle","foot"].includes(tool.value)){
        const {left,top,width,height}=canvas.getBoundingClientRect();
        const q=[(e.clientX-left)*760/width,(e.clientY-top)*400/height];
        const names=Object.keys(data.points).sort((a,b)=>distance(data.points[a],q)-distance(data.points[b],q));
        const name=names[0];
        if(distance(data.points[name],q)>45)return;
        if(["radius","foot"].includes(tool.value))active=first;
        if(![...active.options].some(o=>o.value===name))return;
        active.value=name;
        active=active===first&&second?second:first;
      }
    };
    function sync(message){
      history.replaceChildren(...data.items.map(item=>el("li",{},item.text)));
      status.textContent=message;
      undo.disabled=!actions.length;
      redo.disabled=!future.length;
      canvas.setAttribute("aria-label",alt+" "+data.items.map(it=>it.text).join(". "));
      select();
      view.request();
    }
    function change(next,backwards=false){
      let nextData;
      try{nextData=sketch(base,next,unit);}
      catch(error){status.textContent=error.message;return false;}
      data=nextData;
      actions=next;
      at=backwards?-Infinity:performance.now();
      update(key,actions);
      sync(backwards?"Schritt zurückgenommen.":data.items.at(-1).text);
      return true;
    }
    function draw(){
      if(actions.length>=24){status.textContent="Das Brett ist voll. Nimm einen Schritt zurück.";return;}
      const op=tool.value;
      if(change([...actions,[op,first.value,second?.value]])){
        future.length=0;redo.disabled=true;
        if(op==="radius"){
          first.selectedIndex=actions.filter(([kind])=>kind===op).length%first.options.length;
        }
      }
    }
    function back(dir){
      if(dir<0&&actions.length){
        future.push(actions.at(-1));change(actions.slice(0,-1),true);
      }else if(dir>0&&future.length)change([...actions,future.pop()]);
    }
    sync(data.items.at(-1)?.text??"Wähle ein Werkzeug und die Angaben.");
    return view;
  };
}
