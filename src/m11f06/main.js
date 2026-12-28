import { shortTest } from "../../shared/math/tasks/short-test.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { radical } from "../../shared/math/tasks/radical.js";
import { difference,squared,translate,float3 } from "../../shared/math/models/triple.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { planeGrid,axes3,spot3,vector3 } from "../../shared/math/view/space.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { line,group } from "../../shared/math/view/draw.js";
import { col,arrayMath } from "../../shared/math/view/array-math.js";

const A=[1,2,3],B=[3,5,9],shift=[2,-2,0],v=difference(B,A);
const c=spaceFrame({box:[[0,6],[0,6],[0,10]],pitch:.37,yaw:2.95,view:[21,48,337,298]});
const C=[-1,4,0],D=[1,2,-1],w=difference(C,D);
const back=spaceFrame({box:[[-2,2],[0,5],[-2,1]],pitch:.42,yaw:2.75,view:[24,44,360,310]});
const returning=reveal({paper:"tide",duration:3,alt:"Zwei Orte C und D. Ein gestrichelter Pfeil zeigt den Hinflug von C nach D.",
  explain:({done})=>done?"Derselbe Weg, umgekehrte Richtung. Jede Komponente hat das andere Vorzeichen.":"Gestrichelt ist der Hinflug. Gesucht ist der Pfeil von D nach C.",
  paint({ctx,p,m,model}){
    planeGrid(ctx,p,back,2);
    axes3(ctx,p,back,{originName:"",labels:false});
    vector3(ctx,p,back,C,D,{ink:p.other,dash:[8,7]});
    if(model.done)vector3(ctx,p,back,D,C,{t:m.range(.2,2)});
    for(const [q,n,o] of [[C,"C",[0,-27]],[D,"D",[4,30]]])spot3(ctx,p,back,q,{name:n,ink:p.ink,offset:o});
    arrayMath(ctx,p,[col(C),"−",col(D),"=",model.done?col(float3(w)):"?"],570,190,{size:35,width:327});
  }});
shortTest({decoration:false,
  lead:"Im rechtwinkligen Raum mit Metern als Einheit geht ein Flug von A(1 | 2 | 3) nach B(3 | 5 | 9).",
  steps:[{title:"Ziel minus Start",question:"Gib die Verschiebung von A nach B und ihre Länge an. Welche Wirkung hat es, wenn beide Punkte um (2 | −2 | 0) verschoben werden?",
    widget:reveal({paper:"linen",duration:3.4,alt:"Flugpfeil von A nach B. Seine Länge ist im Schrägbild verkürzt.",
      explain:"Eine parallel verschobene Kopie verbindet die neuen Orte. Beim Subtrahieren heben sich gleiche Verschiebungen auf.",
      paint({ctx,p,m,model}){
        planeGrid(ctx,p,c,2);
        axes3(ctx,p,c,{originName:"",labels:true,numberEvery:2,shifts:[null,null,[1,0]]});
        vector3(ctx,p,c,A,B,{ink:p.other});
        for(const [q,n] of [[A,"A"],[B,"B"]])spot3(ctx,p,c,q,{name:n,ink:p.other,offset:n==="A"?[-9,28]:[2,-25]});
        arrayMath(ctx,p,[col(B),"−",col(A),"=",model.show?col(float3(v)):"?"],566,157,{size:35,width:327});
        if(!model.show)return;
        const t=m.range(0,3);
        const [U,V]=[A,B].map(q=>float3(translate(q,shift)).map((x,i)=>q[i]+(x-q[i])*t));
        for(const [q,r] of [[U,A],[V,B]])line(ctx,[c.project(q),c.project(r)],p.ink,1.9,[5,6]);
        vector3(ctx,p,c,U,V);
        group(ctx,{opacity:t},()=>arrayMath(ctx,p,["(B + s) − (A + s)","= B − A"],562,302,{size:26,width:356}));
      }}),
    fields:[tripleField("v","Verschiebung A nach B",v,{wrong:(_,i)=>"Prüfe die "+"xyz"[i]+"-Komponente. Ziehe die Startkoordinate von der Zielkoordinate ab."}),
      radical("d","Länge",1,squared(v),{unit:"m",simplify:false,wrong:"Quadriere die drei Änderungen, addiere die Quadrate und ziehe die nichtnegative Wurzel."}),
      choice("move","Gemeinsame Verschiebung",{long:"Der Flug wird um die Länge des Zusatzschrittes länger.",same:"Die Änderungen und damit die Länge bleiben gleich.",turn:"Die Länge bleibt gleich, aber der Flug dreht sich um."},"same",{wrong:"Setze bei Ziel minus Start an beiden Stellen dasselbe zusätzliche s ein."})],
    hint:"Die Änderungen sind 3 − 1, 5 − 2 und 9 − 3. In der Differenz (B + s) − (A + s) kommt s mit beiden Vorzeichen vor.",
    solution:"Der Flugvektor ist (2 | 3 | 6). Sein Betrag ist √(4 + 9 + 36) = 7 m. Die neuen Punkte sind (3 | 0 | 3) und (5 | 3 | 9). Ihre Differenz ist dieselbe. Allgemein gilt (B + s) − (A + s) = B − A."}]},
  {title:"Der Rückflug",widget:returning,question:"Ein anderer Flug ging von C(−1 | 4 | 0) nach D(1 | 2 | −1) in Metern. Gesucht sind jetzt Verschiebung und Länge des Rückflugs von D nach C. Wie hängt sein Vektor mit dem Hinflug zusammen?",
    fields:[tripleField("back","Von D nach C",w,{wrong:"Beim Rückflug ist C das Ziel. Ziehe also D von C ab."}),
      radical("length","Länge des Rückflugs",1,squared(w),{simplify:false,unit:"m",wrong:"Auch eine negative Komponente trägt ihr positives Quadrat zur Summe bei."}),
      choice("action","Umkehr",{same:"Alle Komponenten bleiben gleich.",one:"Nur die letzte Komponente wechselt das Vorzeichen.",all:"Der gesamte Vektor wird mit −1 multipliziert."},"all",{wrong:"Bei vertauschter Reihenfolge wird jede Differenz zu ihrer Gegenzahl."})],
    hint:"Ziel minus Start. Das Vertauschen der beiden Punkte verändert mehr als nur die Höhe.",
    solution:"C − D = (−2 | 2 | 1). Die Länge ist √(4 + 4 + 1) = 3 m. Es gilt C − D = −(D − C). Die Umkehr ändert die Richtung und erhält die Länge."});
