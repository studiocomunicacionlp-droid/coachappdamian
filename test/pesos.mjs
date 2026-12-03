// Pesos y series de la alumna (rutina Cintia | Lucia): el peso recomendado se guarda al marcar,
// la semana de descarga usa la semana 1 y si ahí no hay peso usa el último anotado.
// Uso: NODE_PATH=$(npm root -g) node test/pesos.mjs
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { start } from './server.mjs';
const { chromium, devices } = createRequire(import.meta.url)('playwright');
const app = await start(8897);
const browser = await chromium.launch();
const errors = [];
const step = (t) => console.log('✓', t);
try {
  const P = await (await browser.newContext({ viewport: { width: 1200, height: 900 } })).newPage();
  P.on('pageerror', (e) => errors.push(e.message));
  await P.goto(app.url);
  await P.fill('#lf-name', 'Dami'); await P.fill('#lf-email', 'p@t.com'); await P.fill('#lf-pw', 'secreto123'); await P.click('#lf-go');
  await P.getByText('Alumnos 0').waitFor(); await P.waitForTimeout(800);
  await P.click('#new'); await P.fill('#nf-name', 'Cintia'); await P.fill('#nf-email', 'c@t.com'); await P.click('#nf-save');
  await P.getByText('Listo, ya puede entrar').waitFor();
  const code = (await P.locator('.drawer .rec-v').textContent()).trim();
  // rutina de noviembre; semana 1 martes con pesos en los 2 primeros ejercicios; semana 3 martes con peso en el 3ro
  await P.evaluate(() => {
    const s = db.students[0]; s.plan = rutinaNov(); addActivation(); pesos45();
    const mark = (wi, di, kgs) => s.plan[wi].days[di].exercises.forEach((e, i) => { s.logs[e.id] = { sets: Array(e.sets).fill(true), ...(kgs[i] != null ? { kg: kgs[i] } : {}) }; });
    for (let wi = 0; wi < 3; wi++) for (let di = 0; di < 5; di++) mark(wi, di, wi === 0 && di === 1 ? [10, 20] : wi === 2 && di === 1 ? [12, 22, 35] : []);
    save();
  });
  await P.waitForTimeout(1500);

  const A = await (await browser.newContext({ ...devices['iPhone 13'] })).newPage();
  A.on('pageerror', (e) => errors.push(e.message));
  await A.goto(app.url); await A.fill('#lf-email', 'c@t.com'); await A.fill('#lf-pw', code); await A.click('#lf-go');
  await A.getByText('Hola, Cintia').waitFor();
  await A.locator('[data-d="1"]').first().click();
  await A.getByRole('heading', { name: 'Día 2' }).waitFor();
  assert.match(await A.locator('.lbl').first().textContent(), /Semana 4/);
  const ex = (i) => A.locator('article.ex').nth(i);
  assert.equal(await ex(0).locator('.set').count(), 2); // descarga: una serie menos
  assert.equal((await ex(0).locator('.rec-v').textContent()).replace(/\s/g, ''), '10kg');
  assert.match(await ex(0).locator('.rec-s').textContent(), /semana 1/);
  assert.equal((await ex(2).locator('.rec-v').textContent()).replace(/\s/g, ''), '35kg');
  assert.match(await ex(2).locator('.rec-s').textContent(), /último peso/);
  step('semana 4 usa semana 1 y, si falta, el último peso anotado');

  // marca las series sin escribir el peso: se guarda el recomendado
  await ex(0).locator('.set').nth(0).tap(); await A.waitForTimeout(500);
  await ex(0).locator('.set').nth(1).tap();
  assert.equal(await ex(0).locator('.stepper input').inputValue(), '10');
  // escribe un peso y toca la serie sin salir del casillero
  await ex(1).locator('.stepper input').tap(); await ex(1).locator('.stepper input').fill('17,5');
  await ex(1).locator('.set').nth(0).tap();
  // doble toque rápido no desmarca
  await ex(2).locator('.set').nth(0).dblclick();
  await A.waitForTimeout(1500);
  const logs = await A.evaluate(async () => { const s = (await (await fetch('/api/data')).json()).students[0]; return s.plan[3].days[1].exercises.slice(0, 3).map((e) => s.logs[e.id]); });
  assert.equal(logs[0].kg, 10); assert.deepEqual(logs[0].sets, [true, true]);
  assert.equal(logs[1].kg, 17.5);
  assert.equal(logs[2].sets[0], true); assert.equal(logs[2].kg, 35);
  step('pesos guardados en el servidor y el doble toque no desmarca');
  assert.deepEqual(errors, []);
  console.log('\nTODO OK');
} finally { await browser.close(); await app.close(); }
