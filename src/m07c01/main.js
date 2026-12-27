import { observe } from "../../shared/math/stage/observe.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { lake,ice,unit,signed,coordinate } from "../../shared/math/scenes/lake.js";

observe({lead:"Schiebe die orange Nullmarke durch den See. Beobachte den hellen Punkt am Stein.",
  widget:pointer({key:"depth",max:5,label:"Tiefe der Nullmarke in Metern",vertical:true,paper:"night",
    pick:(x,y)=>(y-ice)/unit,
    describe:d=>d===0?"Null an der Eisfläche":d===5?"Null am Grund":"Null "+d+" m unter dem Eis",
    paint:f=>lake({...f,model:{depth:f.model.pos,measure:true}}),
    alt:"Der Stein liegt drei Meter unter dem Eis. Der See ist fünf Meter tief. Die Skala zählt nach oben positiv."}),
  comment:({depth=0})=>{
    const z=coordinate(depth);
    const at=z<0?"unterhalb":z>0?"oberhalb":"genau auf der Nulllinie";
    return (z===0?"Der Punkt liegt "+at+".":signed(z)+" m. Der Punkt liegt "+Math.abs(z)+" m "+at+" der Nullmarke.")+
     " Sein Abstand zum Eis bleibt 3 m.";
  }});
