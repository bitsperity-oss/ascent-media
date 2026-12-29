import {page} from "./layout.js";
import {gauge} from "./gauge.js";
import {bindery} from "./bindery.js";
import {news} from "./news.js";
import {inlet} from "./inlet.js";
import {lanterns} from "./lanterns.js";
import {cups} from "./cups.js";
import {catchment} from "./catchment.js";
import {mosaic} from "./mosaic.js";

// Each investigation has two learner sheets and one separate adult page.
// Derive the link, the year and both page references from the same entry.
export const extras=[mosaic,gauge,bindery,news,inlet,lanterns,cups,catchment];
export function info({works,label,edition,first}){
  const topic=works[0].slice(2,4).toUpperCase();
  if(!works.every(w=>w.slice(2,4).toUpperCase()===topic))throw Error("Feldheft · Thema prüfen");
  const start=first.id;
  return {works,topic,label,edition,start,guide:"feld-"+start};
}
export function extraKeys(offset){
  return extras.map((trip,i)=>{
    const sheet=offset+2*i+1;
    const source=trip.works.map(id=>id.slice(2).toUpperCase()).join(" und ");
    return page(info(trip).guide,source+" · Zum Feldheft · Seiten "+sheet+" und "+(sheet+1),trip.title,trip.key);
  });
}
