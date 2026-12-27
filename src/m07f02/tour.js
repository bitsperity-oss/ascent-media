export default async function({frame,assert,snap,jump}){
  await jump(39);
  assert.equal(await frame.locator(".symbol").textContent(),"5 + 5 + 5");
  await frame.locator(".script summary").click();
  await frame.locator(".script button").last().click();
  await frame.locator('[data-cue="19"]').waitFor();
  await frame.locator(".script summary").click();
  await jump(129);
  await snap("beweis");
  await frame.locator("select").selectOption("1.5");
  await frame.locator('.film-nav button[aria-label="Start"]').click();
  await frame.locator('.film-nav button[aria-label="Pause"]').click();
  assert.equal(await frame.locator("main").getAttribute("data-playing"),"false");
}
