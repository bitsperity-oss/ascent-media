import {rainDivider,plantUnit} from "../../shared/math/models/rain-divider.js";

export const harvest={bowls:4,seeds:24};
const from=b=>b*harvest.seeds/harvest.bowls/2;
export const before={left:from(3),right:from(1)};
export const after={left:before.left-1,right:before.right-1};
export const water=(beds,at,depth="1.2")=>rainDivider({...beds,at,depth});
export const early=water(before,75),late=water(after,75);
export const wall=late.required.number(),changed=water(after,wall);
const unit=plantUnit(60);
export const small={left:Number(unit.left),right:Number(unit.right)};
export const large={left:2*small.left,right:2*small.right};
export const one=water(small,60),two=water(large,60);

export function checkWall({divider=75}){
  if(!Number.isSafeInteger(divider)||divider<=0||divider>=100)return "Wähle die Breite im Kasten.";
  const next=water(after,divider);
  if(next.equal)return;
  if(divider===75)return "Du hast die alte Stellung beibehalten. Wie viele Pflanzen teilen sich das Wasser jetzt links und rechts?";
  if(divider===50)return "Zwei gleich breite Fächer liefern gleich viel je Beet. Wie viele Pflanzen stehen in jedem Beet?";
  if(divider===20)return "Die Skala zählt von links. Zu welcher Seite des Kastens gehören die acht Pflanzen?";
  return next.a.each.sub(next.b.each).n<0n?"Links bekommt jede Pflanze noch zu wenig. Welcher Teil aller Pflanzen steht links?":
    "Rechts bleibt für jede Pflanze zu wenig Wasser. Wie viel Breite braucht die rechte Gruppe?";
}
