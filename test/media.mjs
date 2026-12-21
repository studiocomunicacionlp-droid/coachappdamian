// Prueba de foto y video por ejercicio: el profe los carga una vez y valen en toda la app.
// Uso: NODE_PATH=$(npm root -g) node test/media.mjs   (SHOTS=carpeta para guardar capturas)
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { start } from './server.mjs';
const { chromium, devices } = createRequire(import.meta.url)('playwright');

const SHOTS = process.env.SHOTS || '';
const app = await start(8897);
const browser = await chromium.launch();
const errors = [];
const watch = (p, who) => { p.on('pageerror', (e) => errors.push(who + ': ' + e.message)); p.on('console', (m) => m.type() === 'error' && !/Failed to load resource|fonts/.test(m.text()) && errors.push(who + ' console: ' + m.text())); };
const shot = async (p, name) => SHOTS && p.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: false });
const step = (t) => console.log('✓', t);
const VID = 'https://youtu.be/AbCdEfGhIjK';

try {
  const pc = await browser.newContext({ viewport: { width: 1200, height: 900 } });
  const P = await pc.newPage(); watch(P, 'profe');
  await P.goto(app.url);
  await P.fill('#lf-name', 'Dami');
  await P.fill('#lf-email', 'profe@test.com');
  await P.fill('#lf-pw', 'secreto123');
  await P.click('#lf-go');
  await P.getByText('Alumnos 0').waitFor();
  await P.waitForTimeout(800);
  await P.click('#new');
  await P.fill('#nf-name', 'Cintia');
  await P.fill('#nf-email', 'cintia@test.com');
  await P.click('#nf-save');
  await P.getByText('Listo, ya puede entrar').waitFor();
  const code = (await P.locator('.drawer .rec-v').textContent()).trim();

  // 1) foto y video desde el plan: se guarda por nombre
  const name = (await P.locator('.edrow [data-f="name"]').first().inputValue()).trim();
  await P.locator('.edrow .kpic').first().click();
  await P.getByText('Foto y video de ' + name).waitFor();
  await P.fill('[data-murl]', 'https://google.com/x');
  await P.click('[data-msave]');
  await P.getByText('Ese link no es de un video de YouTube').waitFor();
  await P.fill('[data-murl]', VID);
  await P.click('[data-msave]');
  await P.getByText('✓ El alumno ve tu video.').waitFor();
  await P.click('[data-mpick="squatbb"]');
  await P.waitForTimeout(300);
  assert.match(await P.locator('.edrow .kpic img').first().getAttribute('src'), /squatbb/);
  await shot(P, 'm1-panel-plan');
  // vale también en la semana 2 (otro ejercicio con el mismo nombre)
  await P.locator('.wk').nth(1).click();
  await P.waitForTimeout(200);
  assert.match(await P.locator('.edrow .kpic img').first().getAttribute('src'), /squatbb/);
  step('profe carga foto y video de "' + name + '" y vale en todas las semanas');

  // 2) ejercicio nuevo sin video: se abre el panel para pegar el link
  await P.click('#addEx');
  const inp = P.locator('.edrow [data-f="name"]').last();
  await inp.fill('Sentadilla zercher rara');
  await inp.press('Tab');
  await P.getByText('Foto y video de Sentadilla zercher rara').waitFor();
  await P.getByText('⚠ Falta el video').waitFor();
  assert.equal(await P.locator('.edrow .kpic i.nov').count() >= 1, true, 'marca de falta video');
  await P.fill('[data-murl]', 'https://www.youtube.com/watch?v=ZzZzZzZzZz1');
  await P.press('[data-murl]', 'Enter');
  await P.getByText('✓ El alumno ve tu video.').waitFor();
  step('ejercicio nuevo pide el link de YouTube');

  // 3) pestaña Ejercicios: lista todo, incluso Summer y Hybrid
  await P.click('#back');
  await P.click('[data-tt="ejercicios"]');
  await P.getByText('Peso muerto con trap bar').waitFor();
  await P.getByText('Lanzamiento de balón medicinal').waitFor();
  const row = P.locator('.librow', { hasText: 'Sentadilla zercher rara' });
  assert.equal(await row.locator('.libchip').textContent(), 'Tu video');
  await P.fill('#exq', 'balon');
  assert.equal(await P.locator('#exlist .librow:visible').count(), 1);
  await P.fill('#exq', '');
  await P.locator('.librow', { hasText: 'Lanzamiento de balón medicinal' }).locator('[data-lk]').click();
  await P.fill('[data-murl]', 'https://www.youtube.com/shorts/QqQqQqQqQq2');
  await P.click('[data-msave]');
  await P.getByText('Video guardado en toda la app').waitFor();
  await shot(P, 'm2-ejercicios');
  step('pestaña Ejercicios con los de Summer y Hybrid');
  await P.waitForTimeout(1200);

  // 4) alumna: "Ver cómo se hace" abre el video del profe dentro de la app
  const ac = await browser.newContext({ ...devices['iPhone 13'] });
  const A = await ac.newPage(); watch(A, 'alumna');
  await A.goto(app.url);
  await A.fill('#lf-email', 'cintia@test.com');
  await A.fill('#lf-pw', code);
  await A.click('#lf-go');
  await A.getByText('Hola, Cintia').waitFor();
  await A.locator('.dayrow[data-d="0"]').click();
  const first = A.locator('article.ex').first();
  assert.match(await first.locator('.th img').getAttribute('src'), /squatbb/);
  await first.locator('.vid').click();
  const src = await first.locator('.yt iframe').getAttribute('src');
  assert.match(src, /embed\/AbCdEfGhIjK/);
  await shot(A, 'm3-alumna-video');
  await first.locator('.vid').click();
  assert.equal(await first.locator('.yt iframe').count(), 0);
  // la alumna no puede cambiar la biblioteca
  const r = await A.evaluate(async () => (await fetch('/api/ops', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ops: [{ k: 'c', id: 'main', op: 'set', p: ['exlib', 'x'], v: { video: 'x' } }] }) })).status);
  assert.equal(r, 403);
  step('alumna ve la foto y el video del profe; no puede cambiarlos');

  assert.deepEqual(errors, []);
  console.log('\nTODO OK');
} catch (e) {
  console.error(e); console.error(errors); process.exitCode = 1;
} finally {
  await browser.close(); await app.close();
}
