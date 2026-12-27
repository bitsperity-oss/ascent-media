import assert from "node:assert/strict";

export async function tourComponents(page,path,label){
  const failed=[];
  page.on("requestfailed",req=>failed.push([req.url(),req.failure().errorText]));
  const get=selector=>page.locator(selector);
  const title=async value=>assert.equal(await get("h2").innerText(),value);
  const fits=async()=>assert.ok(await page.evaluate(()=>document.body.scrollWidth<=innerWidth+1),label);
  await page.goto(new URL("components.html",path).href);
  await page.evaluate(()=>document.fonts.ready);
  await title("material/crystal.js");
  await get("article img").first().evaluate(img=>img.decode());
  assert.equal(await get("article").count(),5);
  assert.equal(await get("article").nth(1).getAttribute("data-work"),"m13l01");
  assert.ok(await page.evaluate(()=>["Plex","Fraunces"].every(f=>document.fonts.check("17px "+f))));
  assert.match(await get(".note").first().innerText(),/Brechung/);
  await fits();
  await page.screenshot({path:".look/math/"+label+"-components.png"});
  await get("article[data-work=m13l01] a[href='#scenes/roof-journey.js']").click();
  await page.waitForURL("**/components.html#scenes/roof-journey.js",{timeout:3000});
  await page.getByRole("heading",{name:"scenes/roof-journey.js",exact:true}).waitFor({timeout:4000});
  await title("scenes/roof-journey.js");
  assert.match(await get("code").innerText(),/roofJourney/);
  await get("#query").fill("Etwas konstruieren");
  await title("tasks/handles.js");
  await get("#year").selectOption("13");
  assert.ok(await get("article").count()>=2);
  await get("#direct").check();
  assert.ok(await get("article").count()>0);
  assert.ok(await get("article").evaluateAll(nodes=>nodes.every(n=>n.dataset.work.startsWith("m13")&&n.textContent.includes("Direkt verwendet"))));
  await fits();
  await get("#reset").click();
  await get("#query").fill("m13l01");
  await get("#group").selectOption("material");
  await get("#list button").filter({hasText:"material/crystal.js"}).click();
  await title("material/crystal.js");
  assert.equal(await get("article").count(),1);
  await get("article button").click();
  assert.equal(await get("#group").inputValue(),"");
  assert.equal(await get("#query").inputValue(),"m13l01");
  await get("#query").fill("97I50");
  assert.ok(await get("article").count()>0);
  await get("#query").fill("uvwxyzxyz");
  await title("Kein Treffer");
  await get("#query").fill("tasting.js");
  await get("#results a[href='gallery.html']").waitFor({timeout:3000});
  await get("#query").fill("Jahreskarte");
  await get("#list button").filter({hasText:"scenes/catchment-map.js"}).click();
  await get(".map-demo summary").click();
  await get(".map-demo canvas").waitFor();
  await get(".map-demo output").filter({hasText:"11,25 m²"}).waitFor();
  await get(".map-demo input[type=range]").press("End");
  await get(".map-demo output").filter({hasText:"46.080 m²"}).waitFor();
  await get(".map-demo canvas").click();
  const rect=await get(".map-demo canvas").boundingBox();
  const inputs=get(".map-demo input[type=number]");
  // Pointer events are quantised to CSS pixels. At the widest extent
  // a screen pixel can represent more than half a metre on the ground.
  for(const [i,tolerance] of [288/rect.width,160/rect.height].entries()){
    assert.ok(Math.abs(Number(await inputs.nth(i).inputValue()))<=tolerance+.005);
    await inputs.nth(i).fill("0");
  }
  await get(".map-demo output").filter({hasText:"50 % von links, 50 % von oben"}).waitFor();
  await fits();
  await get(".map-demo").screenshot({path:".look/math/"+label+"-scale.png"});
  await get("#query").fill("core/numbers.js");
  await get("#detail button").filter({hasText:"Weitere Beispiele"}).click();
  assert.equal(await get("article").count(),24);
  await fits();
  assert.deepEqual(failed,[]);
}
