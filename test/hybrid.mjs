// Prueba de punta a punta de Hybrid Training (inscripción, plan, WOD con cronómetro y resultado).
// Uso: NODE_PATH=$(npm root -g) node test/hybrid.mjs   (SHOTS=carpeta para guardar capturas)
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { start } from './server.mjs';
import { buildPlan, cleanConfig } from '../netlify/lib/hybrid.mjs';
const { chromium, devices } = createRequire(import.meta.url)('playwright');

const SHOTS = process.env.SHOTS || '';
const step = (t) => console.log('✓', t);

// ---- reglas del programa (sin navegador) ----
let n = 0;
const uid = () => 'x' + n++;
for (const days of [3, 4, 5]) for (const level of ['beg', 'inter']) {
  const plan = buildPlan(cleanConfig({ days, goal: 'fuerza', level, start: '2026-12-07' }), uid);
  assert.equal(plan.length, 12);
  plan.forEach((w) => {
    assert.equal(w.days.length, days);
    const wods = w.days.flatMap((d) => d.exercises.filter((e) => /^WOD [AB]/.test(e.name)).map((e) => e.name.slice(0, 5)));
    assert.deepEqual(wods.sort(), ['WOD A', 'WOD B'], `semana ${w.week}: un WOD A y un WOD B`);
    w.days.forEach((d) => d.exercises.forEach((e) => assert.ok(e.sets >= 1 && (e.wod || e.reps), `${e.name} completo`)));
  });
  const w1 = plan[0].days.flatMap((d) => d.exercises), w5 = plan[4].days.flatMap((d) => d.exercises);
  const princ = (ex) => ex.filter((e) => /^Principal/.test(e.notes));
  if (level === 'inter') {
    assert.ok(princ(w1).every((e) => e.sets === 3 && e.reps === '8'), 'semana 1: principales 3×8');
    assert.ok(princ(w5).every((e) => e.sets === 4 && e.reps === '6'), 'semana 5: principales 4×6');
  } else {
    assert.ok(princ(w1).every((e) => e.sets === 2), 'inicial: 2 series al principio');
    assert.ok(princ(w5).every((e) => e.sets === 3), 'inicial: hasta 3 desde la semana 5');
    assert.ok(!w1.some((e) => e.name === 'Sentadilla con barra'), 'inicial: sentadilla goblet');
  }
  // descargas sin WOD intensos
  [3, 7].forEach((i) => plan[i].days.forEach((d) => d.exercises.filter((e) => e.wod).forEach((e) => assert.ok(['z2', 'rec'].includes(e.fmt), `descarga: ${e.name}`))));
}
const h5 = buildPlan({ days: 5, goal: 'rend', level: 'inter', start: '2026-12-07' }, uid);
assert.ok(h5[0].days[0].exercises.every((e) => !e.wod) && h5[0].days[1].exercises.every((e) => !e.wod), 'Hybrid 5: días 1 y 2 sin WOD');
assert.ok(h5[0].days[2].exercises[0].name.startsWith('WOD A') && h5[0].days[4].exercises.at(-1).name.startsWith('WOD B'));
assert.equal(h5[11].days[2].exercises[0].fmt, 'test');
step('los 3 programas: 12 semanas, WOD A y B por semana, progresión y nivel inicial');

const app = await start(8897);
const browser = await chromium.launch();
const errors = [];
const watch = (p, who) => { p.on('pageerror', (e) => errors.push(who + ': ' + e.message)); p.on('console', (m) => m.type() === 'error' && !/Failed to load resource|fonts/.test(m.text()) && errors.push(who + ' console: ' + m.text())); };
const shot = async (p, name) => SHOTS && p.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: true });
const api = (p, path, body, method) => p.evaluate(async ([path, body, method]) => {
  const r = await fetch('/api/' + path, { method: method || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  return { status: r.status, body: await r.json().catch(() => ({})) };
}, [path, body, method]);

try {
  const pc = await browser.newContext({ viewport: { width: 1200, height: 900 } });
  const P = await pc.newPage(); watch(P, 'profe');
  await P.goto(app.url);
  await P.getByText('Crear cuenta del profe').waitFor();
  await P.fill('#lf-name', 'Dami'); await P.fill('#lf-email', 'profe@test.com'); await P.fill('#lf-pw', 'secreto123');
  await P.click('#lf-go');
  await P.getByText('Alumnos 0').waitFor();

  // cerrada por defecto: nadie se anota hasta que la abran
  const ac = await browser.newContext({ ...devices['iPhone 13'] });
  const A = await ac.newPage(); watch(A, 'inscripto');
  await A.goto(app.url);
  await A.getByText('Entrar', { exact: true }).first().waitFor();
  assert.equal(await A.locator('#lf-hybrid').count(), 0);
  assert.equal((await api(A, 'summer/register', { name: 'X', email: 'x@x.com', password: '123456', prog: 'hybrid' })).status, 403);
  step('Hybrid arranca con la inscripción cerrada');

  await P.click('[data-tt="hybrid"]');
  await P.getByRole('heading', { name: /Inscriptos/ }).waitFor();
  assert.equal(await P.locator('#g-food_recomp').count(), 0, 'sin guías de Summer');
  await P.locator('#sum-open').check();
  await P.waitForTimeout(900);
  await shot(P, 'h1-panel-hybrid');
  step('el profe abre la inscripción desde la pestaña Hybrid');

  await A.reload();
  await A.locator('#lf-hybrid').click();
  await A.getByText('Inscribite').waitFor();
  await A.getByRole('heading', { name: /Hybrid/ }).waitFor();
  await shot(A, 'h2-registro');
  await A.fill('#rf-name', 'Juan Pérez'); await A.fill('#rf-email', 'juan@mail.com'); await A.fill('#rf-pw', 'clave123');
  await A.click('#rf-go');
  await A.getByText('Esperando confirmación').waitFor();
  await A.getByText('Hybrid Training').first().waitFor();
  step('se inscribe a Hybrid y queda pendiente');

  await P.reload();
  await P.click('[data-tt="summer"]');
  await P.getByText('No hay inscripciones pendientes.').waitFor();
  await P.click('[data-tt="hybrid"]');
  await P.getByText('Juan Pérez').waitFor();
  await P.click('[data-dec="accept"]');
  await P.getByText(/Aceptado por Dami/).waitFor();
  step('aparece solo en la pestaña Hybrid y el profe lo acepta');

  await A.click('#sum-check');
  await A.getByText('Armá tu plan').waitFor();
  await A.click('[data-c="days"][data-v="5"]');
  await A.click('[data-c="goal"][data-v="rend"]');
  await A.click('[data-c="level"][data-v="inter"]');
  await shot(A, 'h3-armar-plan');
  await A.click('#s-go');
  await A.getByText('Hola, Juan Pérez').waitFor();
  await shot(A, 'h4-home');
  const me = (await api(A, 'data')).body.students[0];
  assert.equal(me.summer.prog, 'hybrid');
  assert.match(me.goal, /Hybrid 5/);
  assert.equal(me.plan[0].days.length, 5);
  // Hybrid no tiene los premios de Summer: Comida no está bloqueada
  await A.click('[data-sec="comida"]');
  assert.equal(await A.getByText(/se desbloquea con/).count(), 0);
  await A.click('[data-sec="rutina"]');
  step('arma su plan (5 días, intermedio) y no tiene los bloqueos de Summer');

  // día 1: fuerza, sin WOD
  await A.locator('.dayrow[data-d="0"]').click();
  await A.getByText('Objetivo:').waitFor();
  await A.getByText(/Calentamiento 5 min/).waitFor();
  assert.equal(await A.locator('.wodex').count(), 0);
  assert.equal(await A.locator('.ex:not(.wodex):not(.runex) .vid').count(), await A.locator('.ex:not(.wodex):not(.runex)').count(), 'cada ejercicio tiene su video');
  await shot(A, 'h5-dia1-fuerza');
  await A.click('#back');

  // día 3: WOD A + circuito de core, con cronómetro y resultado
  await A.locator('.dayrow[data-d="2"]').click();
  await A.getByText('WOD A · EMOM 8 min').waitFor();
  assert.equal(await A.locator('.wmoves a[href*="watch?v="]').count() >= 2, true, 'el WOD trae videos de sus movimientos');
  const wod = A.locator('.wodex').first();
  await wod.locator('[data-wt]').click();
  await A.locator('#wt.show').waitFor();
  await A.getByText(/Minuto 1 de 8/).waitFor();
  await A.waitForTimeout(1200);
  await shot(A, 'h6-wod-cronometro');
  await A.click('#wt-p');
  await A.getByText(/En pausa/).waitFor();
  await A.reload();
  await A.locator('#wt.show').waitFor();
  await A.getByText(/En pausa/).waitFor();
  await A.click('#wt-x');
  await A.waitForTimeout(400);
  assert.equal(await A.locator('#wt.show').count(), 0);
  step('cronómetro EMOM: arranca, se pausa, sigue después de recargar y se cierra');

  await A.fill('.wodex [data-res]', '8 de 8 minutos');
  await A.locator('.wodex [data-res]').first().press('Tab');
  await A.getByText('Resultado guardado').waitFor();
  await wod.locator('.set').click();
  await A.locator('.wodex').nth(1).locator('.set').click();
  await A.getByText('Día 3 completo').waitFor();
  await shot(A, 'h7-wod-hecho');
  await A.waitForTimeout(1200);
  const logs = (await api(A, 'data')).body.students[0];
  const wid = logs.plan[0].days[2].exercises[0].id;
  assert.equal(logs.logs[wid].res, '8 de 8 minutos');
  step('anota el resultado del WOD y completa el día');

  // el profe ve el resultado y los programas
  await P.reload();
  await P.click('[data-tt="hybrid"]');
  await P.click('[data-sum]');
  await P.click('.tab[data-t="plan"]');
  await P.locator('#tb [data-d="2"]').first().click();
  await P.getByText('resultado: 8 de 8 minutos').waitFor();
  await shot(P, 'h7b-profe-resultado');
  await P.evaluate(() => { location.hash = 'hybrid'; });
  await P.click('[data-sv="prog"]');
  await P.getByText('Día 1 · Lower Strength').waitFor();
  await P.click('[data-pc="days"][data-v="3"]');
  await P.getByText('Día 1 · Lower Strength + Push').waitFor();
  await P.click('[data-pc="level"][data-v="beg"]');
  await P.getByText('Sentadilla goblet').first().waitFor();
  await P.click('[data-pw="2"]');
  await P.getByText('WOD B · For Time').waitFor();
  await shot(P, 'h8-programas');
  assert.equal((await api(A, 'summer/preview?prog=hybrid&days=3&goal=fuerza&level=beg')).status, 403);
  step('el profe ve los 3 programas por días y nivel, semana por semana');

  if (errors.length) throw new Error('Errores en consola:\n' + errors.join('\n'));
  console.log('\nTodo OK, sin errores en consola');
} catch (e) {
  console.error(e);
  if (errors.length) console.error(errors.join('\n'));
  process.exitCode = 1;
} finally {
  await browser.close();
  await app.close();
}
