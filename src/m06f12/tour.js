import {variationsTour} from "../../tools/math/variations-tour.js";

const r=(place,span)=>({place,span});
const sheets=[
  [r("0,75","1½"),r("5/4","up"),r("−2,25","225"),r("-1/2",1),r(0,4)],
  [r("1/4","15/4"),r("0","9/5"),r("−0,9","down"),r("-1/10","0.1"),r("+1,75",175)],
  [r("−6/5",120),r(0,"1,6"),r(-2,5),r("0,45","down"),{place:"−5/4",span:3,clear:"1¾"}]
];

export default context=>variationsTour(context,{
  sheets,key:"place",wrong:r("2,25","2,25"),correction:sheets[0][0],edit:"-3/4",
  other:8,second:sheets[1][3],expected:{0:/225 cm/,1:/−\s*\(−2,5 m\)/,4:/0 m/,6:/Nullmarke/,14:/1,75 m über dem See/}
});
