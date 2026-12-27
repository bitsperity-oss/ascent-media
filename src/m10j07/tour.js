import { nextCase } from "../../tools/math/next-case.js";
import { argument } from "../../tools/math/argument.js";
export default nextCase(ctx=>argument(ctx,{
  bad:"same",reason:/letzte alte/,order:["base","assume","corner","sum","square","all"],
  free:"1=1². Angenommen die Summe bis 2n-1 ist n² für beliebiges festes positives ganzes n. 2(n+1)-1=2n+1 kommt dazu. Dann n²+2n+1=(n+1)² nach der binomischen Formel. Damit gilt der Satz durch vollständige Induktion."
}),{mistake:{base:1,plus:"2n",result:"n(n+1)",why:"long"},answer:{base:2,plus:"2n+2",result:"n(n+1)+2(n+1)",why:"all"}});
