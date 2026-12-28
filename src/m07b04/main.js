import { sequence } from "../../shared/math/stage/sequence.js";
import { beaker,strip } from "../../shared/math/view/amount.js";
import { fraction } from "../../shared/math/view/algebra.js";
import { line,arrow,label,group,brace,box,dot } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";

const face={face:"Fraunces",size:35};
function cups({ctx,p,m}){
  const u=245,y=346,a=1/5,pour=2*a,step=u*pour;
  const settled=[8,18,27],show=i=>m.range(settled[i],settled[i]+2);
  beaker(ctx,p,{x:184,y,w:118,unit:u,capacity:1.28,volume:6*a,parts:5,markers:[0,1]});
  const x=mix(564,372,m.range(3,settled[0]));
  const bottom=y-step*(m.range(14,settled[1])+m.range(23,settled[2]));
  for(let i=0;i<3;i++){
    group(ctx,{opacity:show(i)},()=>{
      const v=y-step*(i+1);
      box(ctx,312,v,120,step,p.soft,5,p.other);
      line(ctx,[[243,v],[484,v]],p.other,2,[7,5]);
    });
  }
  group(ctx,{opacity:1-m.range(28,30)},()=>{
    beaker(ctx,p,{x,y:bottom,w:118,unit:u,capacity:pour,volume:pour,parts:5,markers:[],fill:"#c37a32"});
    label(ctx,"⅖ l",x+123,bottom-45,{...face,color:p.mark});
  });
  // Number the stationary portions above the moving amber cup.
  for(let i=0;i<3;i++)group(ctx,{opacity:show(i)},()=>{
    const v=y-step*(i+.5);
    dot(ctx,372,v,24,p.paper,p.other,1.8);
    label(ctx,i+1,372,v,{...face,size:32,color:p.other});
  });
  group(ctx,{opacity:m.range(30,34)},()=>{
    label(ctx,"3 Becher",590,180,{...face,color:p.mark});
    label(ctx,"6/5 l",590,238,{...face,color:p.ink});
  });
}
function measure({ctx,p,m}){
  const x=70,w=96;
  const pos=strip(ctx,p,{x,y:74,unit:w*5,wholes:1,amount:1,parts:5,height:74});
  box(ctx,pos(1),74,w,74,p.other,1,p.ink);
  for(let i=0;i<6;i++)label(ctx,"⅕",x+(i+.5)*w,111,{size:31,color:p.paper});
  // Keep the six equal pieces and their pairing in place. The number above
  // a piece is its place in the count. Its share of a litre never changes.
  const vanish=1-m.range(17,18.3);
  for(let i=0;i<3;i++){
    const t=m.range(2+4*i,4+4*i),u=x+i*2*w;
    group(ctx,{opacity:t},()=>brace(ctx,u,u+2*w,159,29,p.mark,3));
    group(ctx,{opacity:t*vanish},()=>{
      box(ctx,u+1,207,2*w-2,72,p.glow,7,p.ink);
      label(ctx,"⅖",u+w,243,{size:35,color:p.ink});
      label(ctx,i+1,u+w,321,{size:30,color:p.mark});
    });
  }
  for(let i=0;i<6;i++)group(ctx,{opacity:m.stagger(i,.36,17.1,.64)},()=>{
    const u=x+(i+.5)*w;
    label(ctx,i+1,u,34,{...face,color:p.ink});
    line(ctx,[[u,55],[u,66]],p.mark,2.4);
  });
  group(ctx,{opacity:m.range(19.2,20.8)},()=>{
    label(ctx,"6 ÷ 2 = 3",380,263,{...face,size:51,color:p.ink});
    label(ctx,"drei Gruppen zu je zwei Fünfteln",380,337,{...face,size:29,color:p.mark});
  });
}
function divide({ctx,p,m}){
  const change=m.range(6,10), f=m.range(19,23);
  const x=76;
  for(let i=0;i<3;i++){
    const parts=[6,2,3], y=80+i*105;
    if(i===2&&m.t<14)continue;
    const alpha=i<2?1:m.range(14,16);
    group(ctx,{opacity:alpha},()=>{
      if(i<2){
        label(ctx,i?"ein Becher":"Vorrat",x,y,{color:p.ink,align:"left",size:28});
        fraction(ctx,parts[i],5,287,y,p,31);
        label(ctx,"l",331,y,{...face,color:p.ink});
        group(ctx,{opacity:change},()=>{
          arrow(ctx,[381,y],[508,y],p.mark,3);
          label(ctx,"· 5",444,y-24,{size:23,color:p.mark});
          label(ctx,parts[i]+" l",599,y,{...face,color:p.ink});
        });
      }else{
        line(ctx,[[74,239],[680,239]],p.grid,2);
        label(ctx,"Becher",x,y,{size:28,align:"left",color:p.ink});
        label(ctx,3,308,y,{...face,color:p.ink});
        label(ctx,3,599,y,{...face,color:p.ink});
      }
    });
  }
  group(ctx,{opacity:f},()=>{
    label(ctx,"Gleiches Verhältnis",380,363,{...face,color:p.mark});
  });
}
function left({ctx,p,m}){
  const w=104,x=120;
  const u=m.range(1,6),v=m.range(10,15),half=m.range(21,25);
  strip(ctx,p,{x,y:69,unit:520,parts:5,amount:1,height:71});
  for(let j=0;j<5;j++)label(ctx,"⅕",x+(j+.5)*w,104,{color:p.paper,size:33});
  for(let i=0;i<2;i++){
    group(ctx,{opacity:i?v:u},()=>{
      const q=x+w*2*i;
      brace(ctx,q,q+2*w,151,27,p.mark,3);
      box(ctx,q+2,200,2*w-4,69,p.glow,5,p.ink);
      label(ctx,"⅖",q+w,234,{color:p.ink,size:33});
    });
  }
  group(ctx,{opacity:v},()=>{
    const q=x+4*w;
    brace(ctx,q,q+w,151,27,p.mark,3);
    box(ctx,q+2,200,w-4,69,p.glow,5,p.ink);
    box(ctx,q+w,200,w-4,69,p.soft,5,p.ink);
    label(ctx,"⅕",q+w/2,234,{color:p.ink,size:31});
    label(ctx,"leer",q+w*1.5,234,{color:p.ink,size:24});
    label(ctx,half===1?"2 + ½ Becher":"2 volle Becher + ⅕ l Rest",380,334,{...face,color:p.mark});
  });
}
sequence([
  {paint:cups,paper:"tide",lines:[
    [0,"Im großen Gefäß stehen sechs Fünftelliter Wasser. Ein kleiner Messbecher fasst genau zwei Fünftelliter."],
    [6,"Die Gefäße haben dieselbe Grundfläche. Darum können wir mit der Höhe des kleinen Bechers direkt an der großen Skala messen."],
    [13,"Setze beim ersten Strich wieder an. Lass weder Lücke noch Überlappung.","2/5 l + 2/5 l"],
    [18,"Zwei Becher reichen bis vier Fünftel.","2/5 l + 2/5 l = 4/5 l"],
    [22,"Wird der dritte Schritt genau bis zur Wasserlinie reichen?","4/5 l + 2/5 l"],
    [27,"Die Kante trifft die Wasserlinie.","4/5 l + 2/5 l = 6/5 l"],
    [30,"Drei Becher passen hinein. Die Frage lautete, wie oft eine gegebene Menge in einer anderen steckt. Das ist eine Bedeutung der Division.","6/5 l ÷ (2/5 l) = 3"]
  ]},
  {paint:measure,paper:"linen",lines:[
    [40,"Lege den Vorrat als sechs Fünftel nebeneinander. Der Becher wird zu einem Paar solcher Teile."],
    [48,"Ein Paar, noch ein Paar und das letzte. Aus sechs Teilen werden drei Gruppen mit je zwei Teilen."],
    [57,"Weil jedes Stück genau gleich groß ist, können wir nur mit den Anzahlen rechnen. Sechs geteilt durch zwei.","(6/5) ÷ (2/5) = 6 ÷ 2"],
    [66,"Das Ergebnis zählt Becherfüllungen. Es ist eine Anzahl. Liter geteilt durch Liter ergibt keine Literzahl.","3 · (2/5 l) = 6/5 l"]
  ]},
  {paint:divide,paper:"meadow",lines:[
    [75,"Was passiert, wenn der Vorrat fünfmal so groß wird und zugleich jeder Becher fünfmal so viel fasst?"],
    [83,"Aus sechs Fünftellitern werden sechs Liter. Aus zwei Fünftellitern werden zwei Liter. Die Zahl der Becher bleibt gleich."],
    [91,"Hätten wir nur den Vorrat vergrößert, brauchten wir fünfmal so viele Becher. Der größere Becher gleicht das aus.","(6/5 · 5) ÷ (2/5 · 5) = 6 ÷ 2"],
    [100,"Um durch zwei Fünftel zu teilen, kannst du also erst mit fünf multiplizieren und dann durch zwei teilen. Zusammen entspricht das dem Faktor fünf Halbe.","(6/5) ÷ (2/5) = (6/5) · (5/2)"]
  ]},
  {paint:left,paper:"tide",lines:[
    [111,"Ein letzter Versuch. Nur noch ein ganzer Liter ist da. Der Messbecher fasst weiter zwei Fünftelliter.","1 l = 5/5 l"],
    [120,"Für zwei volle Becher reichen vier Fünftelliter. Ein Fünftelliter bleibt übrig. Ist die Antwort jetzt zwei oder mehr?"],
    [129,"Es kommt auf die Frage an. Zwei Becher kannst du ganz füllen. Für einen dritten reicht der Rest nicht."],
    [137,"Der Rest von einem Fünftelliter ist genau ein halber Messbecher. Zählst du auch Teilfüllungen, sind es zweieinhalb.","1 ÷ (2/5) = 5/2 = 2,5"],
    [146,"Die Gegenrechnung zeigt, dass kein Wasser verschwunden ist. Zweieinhalb Becher ergeben wieder einen Liter.","(5/2) · (2/5 l) = 1 l"]
  ]}
],{cover:36});
