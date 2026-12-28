import {variationsTour} from "../../tools/math/variations-tour.js";

const pair=(value,extra)=>({value,extra});
const sheets=[
  [pair(6,12),pair(14,19),pair(120,4),pair(300,"in"),pair(3,4)],
  [pair(250,"left"),pair(90,9),pair("7½",15),pair("13/2",0),pair(18,24)],
  [pair(160,16),pair("12,8","14 2/5"),pair(160,"right"),pair("12/5",8),pair(3,"4/5")]
];

export default context=>variationsTour(context,{
  sheets,key:"value",wrong:pair(12,7),correction:sheets[0][0],edit:"7",
  other:7,second:sheets[1][2],expected:{0:/12 m²/,1:/19 m/,4:/18 m − 14 m[\s\S]*1 m übrig/,5:/links neben/,8:/0 m sparen/,10:/4 · 4/,12:/rechts neben/,14:/9,2 m/}
});
