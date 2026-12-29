import { test } from "node:test";
import assert from "node:assert/strict";
import { load } from "../../../vision/mathematik/plan.mjs";
import { paper } from "../../../tools/math/paper.js";
import { books } from "../../../tools/math/heft/books.js";
import { text,documentOf } from "../../../tools/math/heft/layout.js";
import { pairs } from "../../../tools/math/heft/figures.js";
import { localSheets,materials,printCatalogue } from "../../../tools/math/heft/serve.js";

const plan=load(),six=plan.years.find(y=>y.grade===6),docs=books(plan);
const pages=name=>docs.get(name).pages;
const workbook=pages("Werkheft-6"),answers=pages("Loesungswege-6");
const cards=pages("Karten-6").map(p=>p.body).join("");
const endpoints=localSheets(plan);

test("Every grade six prompt is on the numbered sheet cited in the separate answer key",()=>{
  const learner=["Erste-Runde","Werkheft-6","Karten-6"].map(n=>documentOf(docs.get(n))).join("");
  assert.ok(!learner.includes('class="answer"'));
  let count=0;
  for(const t of six.topics){
    const sheet=paper(plan,t);
    for(const [i,q] of sheet.tasks.entries()){
      const id=t.id+"-"+(i+1);
      const n=workbook.findIndex(p=>p.body.includes('id="a-'+id+'"'));
      assert.ok(n>0,id);
      assert.ok(workbook[n].body.includes(text(q.task)),id);
      const key=answers.find(p=>p.body.includes('id="w-'+id+'"'));
      assert.ok(key?.body.includes(text(q.check)),id);
      const item=key.body.split('id="w-'+id+'"')[1].split("</section>")[0];
      assert.ok(item.includes("Werkheft S. "+(n+1)+" · "),id);
      assert.ok(!learner.includes(text(q.check)),id+" reveals answer");
      count++;
    }
    const {task,hint,solution}=sheet.recall;
    assert.ok(cards.includes(text(task)),t.id);
    for(const s of [hint,solution]){
      assert.ok(!cards.includes(text(s)),t.id+" reveals prompt");
      assert.ok(answers.some(p=>p.body.includes(text(s))),t.id);
    }
  }
  assert.equal(learner.match(/\bid="a-6[A-L]-\d+"/g).length,count);
  assert.equal(cards.match(/class="card"/g).length,six.topics.length);
  assert.ok(workbook.find(p=>p.id==="Ziel").body.includes(text(six.proof)));
});

test("The guide points to the first actual page in each book and the separate card answers",()=>{
  const opening=answers.find(p=>p.id==="weg").body;
  const rows=Array.from(opening.matchAll(/<tr><th scope="row">([^<]+)<\/th><td>(\d+)<\/td><td>(\d+)<\/td><td>(\d+)<\/td><\/tr>/g),r=>r.slice(1));
  assert.deepEqual(rows,six.topics.map(t=>[
    text(t.id+" · "+t.title),
    String(1+workbook.findIndex(p=>p.body.includes('id="a-'+t.id+'-1"'))),
    String(1+answers.findIndex(p=>p.body.includes('id="w-'+t.id+'-1"'))),
    String(paper(plan,t).tasks.length)
  ]));
  const cardPages=answers.flatMap((p,i)=>p.body.includes('id="k-6')?[i+1]:[]);
  assert.equal(cardPages.length,pages("Karten-6").length);
  assert.ok(opening.includes("S. "+cardPages[0]+"–"+cardPages.at(-1)+"."));
});

test("The last cutting pattern starts on a new sheet even when printing the workbook double-sided",()=>{
  assert.equal(workbook.at(-1).id,"Bau");
  assert.equal(workbook.length%2,1);
  assert.ok(workbook.at(-1).body.includes('viewBox="0 0 122 92"'));
  assert.ok(workbook.at(-1).body.includes('viewBox="0 0 162 82"'));
  const first=pages("Erste-Runde")[0].body;
  assert.equal(first.match(/<g transform="translate\([^"]+\) rotate\(/g).length,37);
  assert.deepEqual(pairs.map(s=>s.slice(-1)).sort(),["1","2","3","4","5","6"]);
  for(const s of pairs)assert.ok(answers.some(p=>p.body.includes(text(s))),s);
});

test("Topic extracts keep their original folios, ids, images, and local navigation without loading any other chapter",()=>{
  const set=printCatalogue(plan);
  for(const t of six.topics){
    const part=set.get(t.id);
    const html=documentOf(part);
    assert.ok(part.pages.length>0&&part.pages.length<workbook.length);
    assert.ok(part.pages.every(page=>page.folio.includes(" · "+(1+workbook.findIndex(p=>p.id===page.id))+" / ")));
    assert.ok(!html.includes('class="answer"'));
    assert.equal(html.match(/\bid="a-6[A-L]-\d+"/g).length,paper(plan,t).tasks.length,t.id);
  }
  for(const book of set.values()){
    const doc=documentOf(book);
    const ids=[...doc.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(new Set(ids).size,ids.length);
    for(const [,id] of doc.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(id),id);
    for(const [start] of doc.matchAll(/<svg [^>]+>/g))assert.match(start,/aria-label="[^"]+"|aria-hidden="true"/);
    assert.doesNotMatch(doc,/NaN|undefined|<script|\b(?:src|href)="https?:/);
  }
});
test("The short onscreen and print views supply the missing map, triangle, solids and numerical data",()=>{
  for(const [id,n,word,count] of [["6H",4,/Wegeplan/,1],["6I",6,/stumpfwinkligen/,1],["6J",8,/Schrägbildern/,2],["6K",6,/Wetterbericht/,0],["6K",7,/Schulwegzeiten/,0]]){
    const {tasks}=paper(plan,six.topics.find(t=>t.id===id));
    materials(id,tasks);
    const q=tasks[n-1];
    assert.match(q.task,word);
    if(id==="6J")for(const item of pairs)assert.ok(q.check.includes(item),item);
    if(!count)assert.ok(q.sample.length>40);
    else assert.equal(q.figures.length,count);
    for(const {src,alt} of q.figures??[]){
      const [type,art]=endpoints(src);
      assert.ok(alt.length>40);
      assert.equal(type,"image/svg+xml");
      assert.match(art,/^<svg /);
      assert.ok(setHasDiagram(id,art));
    }
  }
  assert.equal(endpoints("/heft/6/../package.json"),undefined);
  assert.equal(endpoints("/heft/6/6A/extra"),undefined);
  assert.equal(endpoints("/heft/6/toString"),undefined);
});
function setHasDiagram(id,art){
  return workbook.some(p=>p.id.startsWith(id)&&p.body.includes(art));
}
