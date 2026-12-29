import {schoolPress,print,rust,ink} from "../../shared/math/material/school-press.js";
import {schoolYard,dark,cream,honey,mint,words} from "../../shared/math/scenes/school-yard.js";
import {group,line,box} from "../../shared/math/view/draw.js";
import {token} from "../../shared/math/material/coin.js";
import {labelFade} from "../../shared/math/view/label-fade.js";
import {euros} from "../../shared/math/models/balance.js";
import {spots,checkStamp,places,saved,low,high} from "./office.js";

const press=schoolPress(175),{ground,chair,bench}=schoolYard(453);
const reveal=(ctx,t,f)=>group(ctx,{opacity:t},f);
function table(ctx,m){
  ground(ctx,m);
  box(ctx,73,28,615,350,dark,22,"#edcb85");
  box(ctx,84,38,593,330,null,18,"#fbf8dc6c");
}

export function printRow({ctx,m,model}){
  table(ctx,m);
  if(!model.show){
    words(ctx,"Deine Schablone",380,68,cream,34);
    for(const s of spots){
      const on=(model.values.pins??[]).includes(s.id);
      chair(ctx,...s.point,on,{size:101});
    }
    words(ctx,"Ein Blatt steht für Schatten.",380,337,mint,29);
    return;
  }
  const picked=checkStamp(model.values)?["1","2","3"]:model.values.pins;
  for(let j=0;j<5;j++)reveal(ctx,m.stagger(j,.41,.13,.54),()=>{
    for(let i=0;i<8;i++)chair(ctx,146+i*47,86+j*57,picked.includes(String(i+1)));
    words(ctx,"3",568,86+j*57,mint);
  });
  reveal(ctx,m.range(2.82,3.54),()=>{
    line(ctx,[[599,62],[613,62],[613,331],[599,331]],honey,3.4);
    words(ctx,"15",644,195,honey,33,49);
  });
}
export function edit({ctx,m,model}){
  const t=model.show?m.range(.74,1.56):0;
  press(ctx,()=>{
    print(ctx,"40 Plätze, davon 15 im Schatten",380,152,ink,34,558);
    print(ctx,"Vorjahr   ·   48 Plätze, 12 im Schatten",380,211,ink,31,564);
    labelFade(ctx,1-t,()=>print(ctx,"Beides um 50 % gewachsen?",380,339,rust,33));
    labelFade(ctx,t,()=>{
      print(ctx,"Anzahl   +25 %",380,264,rust,33);
      print(ctx,"Anteil   +50 %",380,338,ink,33);
    });
  });
}
export function newSeats({ctx,m,model}){
  const q=places(model);
  table(ctx,m);
  words(ctx,"3 von 8 im Schatten",380,79,mint,36);
  if(!model.show){
    bench(ctx,181,173,3,{gap:57,width:55});
    words(ctx,"Höchstens 12 Schattenplätze",380,256,cream,34,524);
    words(ctx,q?q.all+" Plätze insgesamt":"Wie viele Reihen?",380,322,honey,30);
    return;
  }
  for(let j=0;j<q.all/8;j++)reveal(ctx,m.stagger(j,.52,.2,.65),()=>bench(ctx,180,131+50*j,3,{gap:57,width:50}));
  reveal(ctx,m.range(2.53,3.22),()=>words(ctx,q.marked+" von "+q.all+" Plätzen",380,330,honey,35));
}

export function earned({ctx,m,model}){
  press(ctx,()=>{
    print(ctx,"400 €   ·   ein volles Jahr",380,147,ink,37);
    // Each token represents the interest on one hundred euros.
    for(let i=0;i<4;i++){
      const x=181+133*i,t=model.show?m.stagger(i,.52,.31,.52):0;
      labelFade(ctx,1-t,()=>print(ctx,"100 €",x,227,ink,32,115));
      labelFade(ctx,t,()=>token(ctx,x,227,39,{text:"2 €"}));
    }
    const t=model.show?m.range(2.72,3.5):0;
    labelFade(ctx,1-t,()=>print(ctx,"2 % Zinsen",380,336,rust,38));
    labelFade(ctx,t,()=>print(ctx,"4 · 2 €  =  "+low.interest+" € Zinsen",380,336,rust,35));
  },{angle:0});
}
export function quotes({ctx,m,model}){
  table(ctx,m);
  words(ctx,"Je 400 € für ein Jahr",380,79,cream,37);
  for(const [i,row] of [low,high].entries()){
    const y=164+i*94;
    words(ctx,i?"3 %":"2 %",163,y,i?mint:honey,34);
    for(let j=0;j<4;j++){
      const t=model.show?m.stagger(j,.34,.15+i*.9,.51):0;
      const x=263+72*j;
      const cost=(i?3:2)+" €";
      token(ctx,x,y,32,{text:t>.5?cost:"?",silver:!!i});
    }
    if(model.show)reveal(ctx,m.range(1.9+i,2.4+i),()=>words(ctx,row.interest+" €",575,y,i?mint:honey,39));
  }
  if(model.show)reveal(ctx,m.range(3.71,4.35),()=>words(ctx,"4 € mehr Zinsen",380,329,cream,34));
}
export function proposal({ctx,m,model}){
  const q=saved(model);
  press(ctx,()=>{
    print(ctx,"Bisher   ·   2 % von 400 € = 8 €",380,154,ink,36);
    print(ctx,q?"3 % von "+q.start+" €":"3 % von welchem Betrag?",380,217,rust,37);
    if(!model.show){
      print(ctx,"Weniger als 8 € Zinsen",380,339,ink,35);
      return;
    }
    reveal(ctx,m.range(.81,1.79),()=>print(ctx,euros(q.interest)+" Zinsen",380,267,ink,31));
    reveal(ctx,m.range(2.15,3.1),()=>print(ctx,"Am Ende  "+euros(q.value),380,339,rust,34));
  });
}
