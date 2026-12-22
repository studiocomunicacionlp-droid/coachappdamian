// Rutina de Isabella (vóley): queda como plantilla y se asigna sola a la alumna con ISA_MAIL.
// Uso: NODE_PATH=$(npm root -g) node test/isa.mjs
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { start } from './server.mjs';
const { chromium, devices } = createRequire(import.meta.url)('playwright');
const app = await start(8898);
const browser = await chromium.launch();
const errors = [];
const step = (t) => console.log('✓', t);
try {
  const P = await (await browser.newContext({ viewport: { width: 1200, height: 900 } })).newPage();
  P.on('pageerror', (e) => errors.push(e.message));
  await P.goto(app.url);
  await P.fill('#lf-name', 'Dami'); await P.fill('#lf-email', 'p@t.com'); await P.fill('#lf-pw', 'secreto123'); await P.click('#lf-go');
  await P.getByText('Alumnos 0').waitFor(); await P.waitForTimeout(800);
  const mail = await P.evaluate(() => ISA_MAIL);
  assert.ok(await P.evaluate(() => db.templates.some((t) => t.name === 'Isabella · vóley adaptación')));
  step('plantilla de Isabella creada');
  await P.click('#new'); await P.fill('#nf-name', 'Isabella'); await P.fill('#nf-email', mail.toUpperCase()); await P.click('#nf-save');
  await P.getByText('Listo, ya puede entrar').waitFor();
  const code = (await P.locator('.drawer .rec-v').textContent()).trim();
  await P.waitForTimeout(1500);
  await P.goto(app.url + '#alumnos'); await P.reload(); await P.waitForTimeout(3500);
  const plan = await P.evaluate(async () => (await (await fetch('/api/data')).json()).students[0].plan);
  assert.equal(plan.length, 3); assert.equal(plan[0].days.length, 3);
  assert.equal(plan[0].days[0].exercises.length, 16);
  assert.equal(plan[2].days[2].exercises[8].name, 'Prensa de piernas (recorrido cómodo)');
  step('rutina asignada a la alumna con ese mail (3 semanas × 3 días)');

  const A = await (await browser.newContext({ ...devices['iPhone 13'] })).newPage();
  A.on('pageerror', (e) => errors.push(e.message));
  await A.goto(app.url); await A.fill('#lf-email', mail); await A.fill('#lf-pw', code); await A.click('#lf-go');
  await A.getByText('Hola, Isabella').waitFor();
  await A.screenshot({ path: '/tmp/isa-home.png' });
  await A.locator('[data-d="0"]').first().click();
  await A.getByText('Movilidad de tobillos').first().waitFor();
  await A.screenshot({ path: '/tmp/isa-dia1.png', fullPage: false });
  step('la alumna ve su rutina');
  assert.deepEqual(errors, []);
  console.log('\nTODO OK');
} finally { await browser.close(); await app.close(); }
