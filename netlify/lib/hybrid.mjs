// Hybrid Training: 3 programas (3, 4 y 5 días) de 12 semanas que combinan fuerza, hipertrofia y conditioning (WOD).
// Datos tomados de los documentos "HYBRID TRAINING 1" (documento maestro) y "HYBRID TRAINING 2" (anexo, manda sobre el 1),
// más la lista de ejercicios principales que pasó Damián. buildPlan() arma el plan en el mismo formato que usa la app.

// Tipos de ejercicio: P = principal (sigue la tabla de principales), A = accesorio (tabla de accesorios),
// W = potencia (saltos y lanzamientos: siempre las mismas reps, nunca al fallo).
// Opciones: hr = reps propias del movimiento (ej. elevaciones 15) fuera de las descargas,
// u = texto para unilaterales ("por pierna"), ss = superserie con el siguiente, beg = versión para nivel inicial.
const SQ = { n: 'Sentadilla con barra', k: 'P', beg: 'Sentadilla goblet' };

export const P = {
  3: { t: 'Full Body Hybrid', days: [
    { n: 'Lower Strength + Push', o: 'Fuerza de tren inferior, empuje de tren superior y trabajo metabólico.',
      warm: '1 min de bicicleta · 10 sentadillas sin carga · 10 bisagras de cadera · 10 movilidad de hombros · 8 flexiones inclinadas',
      ex: [SQ, { n: 'Press banca', k: 'P' }, { n: 'Peso muerto rumano con mancuernas', k: 'A' }, { n: 'Elevaciones laterales', k: 'A', hr: '12–15' }], c: 'A' },
    { n: 'Pull + Posterior Chain', o: 'Cadena posterior, espalda y fuerza de tracción.',
      warm: '2 min de remo suave · movilidad de cadera · movilidad torácica · activación escapular',
      ex: [{ n: 'Peso muerto con trap bar', k: 'P', beg: 'Peso muerto con kettlebell' }, { n: 'Remo con barra o con apoyo de pecho', k: 'P' }, { n: 'Jalón al pecho', k: 'A' }, { n: 'Curl de bíceps', k: 'A' }], c: 'Z2' },
    { n: 'Full Body Performance', o: 'Potencia, fuerza global y capacidad de trabajo.',
      warm: 'Bicicleta suave · movilidad dinámica · activación de core',
      ex: [{ n: 'Lanzamiento de balón medicinal', k: 'W', r: '5' }, { n: 'Press militar', k: 'P' }, { n: 'Prensa', k: 'A' }, { n: 'Remo en polea', k: 'A' }], c: 'B' },
  ] },
  4: { t: 'Upper / Lower Hybrid', days: [
    { n: 'Lower Strength', o: 'Fuerza de tren inferior.',
      warm: 'Bicicleta · movilidad de tobillos y caderas · sentadillas sin carga',
      ex: [SQ, { n: 'Peso muerto rumano', k: 'P' }, { n: 'Prensa', k: 'A' }, { n: 'Curl femoral', k: 'A' }], c: 'BIKE' },
    { n: 'Upper Strength', o: 'Fuerza de torso. Sin conditioning intenso.',
      warm: 'Movilidad escapular · hombros · activación de torso',
      ex: [{ n: 'Press banca', k: 'P' }, { n: 'Dominadas asistidas o jalón', k: 'P', beg: 'Jalón al pecho' }, { n: 'Press militar', k: 'P' }, { n: 'Remo en polea', k: 'A' }, { n: 'Curl de bíceps', k: 'A', ss: 1 }, { n: 'Tríceps en polea', k: 'A' }] },
    { n: 'Lower Hypertrophy + Conditioning', o: 'Hipertrofia de tren inferior y WOD.',
      warm: 'Bicicleta suave · movilidad de cadera · sentadillas sin carga',
      ex: [{ n: 'Hip thrust', k: 'P' }, { n: 'Sentadilla goblet', k: 'A' }, { n: 'Zancadas caminando', k: 'A', u: 'por pierna' }, { n: 'Extensión de cuádriceps', k: 'A', hr: '12–15' }, { n: 'Curl femoral', k: 'A' }], c: 'A' },
    { n: 'Upper Hypertrophy + Performance', o: 'Hipertrofia de torso y WOD.',
      warm: 'Movilidad escapular · hombros · activación de torso',
      ex: [{ n: 'Press inclinado con mancuernas', k: 'A' }, { n: 'Remo con mancuerna', k: 'A', u: 'por brazo' }, { n: 'Elevaciones laterales', k: 'A', hr: '15' }, { n: 'Face pull', k: 'A', hr: '15' }, { n: 'Curl de bíceps', k: 'A', ss: 1 }, { n: 'Extensión de tríceps', k: 'A' }], c: 'B' },
  ] },
  5: { t: 'Hybrid Performance', days: [
    { n: 'Lower Strength', o: 'Fuerza de tren inferior. Sin WOD.',
      warm: 'Bicicleta · movilidad de tobillos y caderas · sentadillas sin carga',
      ex: [SQ, { n: 'Peso muerto rumano', k: 'P' }, { n: 'Sentadilla búlgara', k: 'A', u: 'por pierna' }, { n: 'Gemelos', k: 'A', hr: '15' }, { n: 'Plancha', k: 'A', t: '40 seg' }] },
    { n: 'Upper Strength', o: 'Fuerza de torso. Sin WOD.',
      warm: 'Movilidad escapular · hombros · activación de torso',
      ex: [{ n: 'Press banca', k: 'P' }, { n: 'Remo con barra', k: 'P' }, { n: 'Press militar', k: 'P' }, { n: 'Jalón al pecho', k: 'A' }, { n: 'Face pull', k: 'A', hr: '15' }] },
    { n: 'Conditioning + Core', o: 'Resistencia cardiovascular, capacidad aeróbica y control del core. No es una prueba máxima.',
      warm: 'Bicicleta o remo suave · movilidad dinámica · activación de core',
      ex: [], c: 'A', core: 1 },
    { n: 'Lower Hypertrophy + Power', o: 'Potencia e hipertrofia de tren inferior. Saltos con poco volumen y bien descansado.',
      warm: 'Bicicleta · movilidad de tobillos y caderas · sentadillas sin carga',
      ex: [{ n: 'Saltos al cajón', k: 'W', r: '4', beg: 'Step-up explosivo (sin salto)' }, { n: 'Hip thrust', k: 'A' }, { n: 'Prensa', k: 'A' }, { n: 'Curl femoral', k: 'A' }, { n: 'Extensión de cuádriceps', k: 'A', hr: '12–15' }], c: 'SOFT' },
    { n: 'Upper Hypertrophy + Hybrid WOD', o: 'Hipertrofia de torso y, al final, el WOD.',
      warm: 'Movilidad escapular · hombros · activación de torso',
      ex: [{ n: 'Press inclinado con mancuernas', k: 'A' }, { n: 'Remo sentado', k: 'A' }, { n: 'Elevaciones laterales', k: 'A', hr: '15' }, { n: 'Face pull', k: 'A', hr: '15' }, { n: 'Curl de bíceps', k: 'A', ss: 1 }, { n: 'Extensión de tríceps', k: 'A' }], c: 'B' },
  ] },
};

// Progresión exacta (anexo, punto A). Accesorios "2–3 × 10" de la semana 10: 3 para intermedio, 2 para inicial.
export const W = {
  1: { n: 'Adaptación', k: 'prog', p: [3, '8'], a: [2, '12'], rir: '3', i: ['Aprendé los movimientos y elegí cargas cómodas.', 'Anotá el peso que usás: es tu punto de partida.', 'Conditioning a ritmo moderado: aprendé a mantener un ritmo constante.'] },
  2: { n: 'Más repeticiones', k: 'prog', p: [3, '8'], a: [2, '12–15'], rir: '2–3', i: ['Mismo peso que la semana 1: intentá sumar repeticiones dentro del rango.', 'Mantené la técnica.'] },
  3: { n: 'Sobrecarga', k: 'prog', p: [3, '6–8'], a: [2, '12–15'], rir: '2', i: ['Si completaste todas las repeticiones con buena técnica, subí un poco el peso (2 a 5%).', 'El WOD se pone un poco más exigente.'] },
  4: { n: 'Descarga', k: 'dl', p: [2, '6'], a: [1, '12'], rir: '4–5', i: ['Hacés casi la mitad de las series para recuperarte.', 'Pesos cómodos, nada al fallo.', 'Sin WOD intensos: aeróbico suave y movilidad.'] },
  5: { n: 'Fuerza y capacidad', k: 'prog', p: [4, '6'], a: [2, '10–12'], rir: '3', i: ['Empieza el bloque Strength & Capacity: menos repeticiones y más peso en los principales.', 'Usá los pesos de la semana 3 como referencia.'] },
  6: { n: 'Fuerza y capacidad', k: 'prog', p: [4, '6'], a: [3, '10–12'], rir: '2', i: ['Subí peso o repeticiones si la semana pasada completaste todo.'], ev: 'Evaluación intermedia: compará tus pesos con la semana 1 y, si querés, cargá tus medidas en “Medidas”.' },
  7: { n: 'Sobrecarga', k: 'int', p: [4, '5'], a: [3, '8–12'], rir: '1–2', i: ['La semana más exigente del bloque, sin perder la técnica.', 'WOD más denso, pero con técnica controlada.'] },
  8: { n: 'Descarga', k: 'dl', p: [2, '6'], a: [1, '10'], rir: '4–5', i: ['Menos series para bajar la fatiga.', 'Sin técnicas intensivas, sin buscar récords.', 'Sin WOD intensos: aeróbico suave y recuperación.'] },
  9: { n: 'Rendimiento híbrido', k: 'prog', p: [3, '6'], a: [2, '10–12'], rir: '2–3', i: ['Último bloque: integrás fuerza, hipertrofia y conditioning.', 'Volvé a tus pesos de trabajo (referencia: semana 6).'] },
  10: { n: 'Progresión', k: 'prog', p: [3, '5–6'], a: [3, '10'], rir: '2', i: ['Progresá en peso o repeticiones.', 'Intentá mejorar tiempos o rondas en los WOD.'] },
  11: { n: 'Máxima exigencia', k: 'int', p: [3, '4–6'], a: [2, '8–12'], rir: '1–2', i: ['La semana de mayor estímulo, sin perder técnica.', 'Conditioning exigente pero controlado.'] },
  12: { n: 'Evaluación', k: 'ev', p: [2, '5'], a: [1, '10'], rir: '4–5', i: ['Menos volumen y sin WOD máximos: terminás recuperado.', 'WOD A es el test aeróbico de 6 minutos: anotá distancia, máquina y esfuerzo.'], ev: 'Evaluación final: compará tus pesos con la semana 1 y, si querés, cargá tus medidas en “Medidas”.' },
};
const DL = (w) => w === 4 || w === 8 || w === 12;

// 24 WOD (anexo, punto B). f: emom | amrap | ft (for time) | int (intervalos) | z2 | rec | test
export const WOD = {
  1: { A: { t: 'EMOM 8 min', f: 'emom', min: 8, l: ['Minuto 1: 10 kettlebell deadlifts', 'Minuto 2: 8 step-ups totales', 'Repetir 4 ciclos'] },
    B: { t: 'AMRAP 8 min', f: 'amrap', min: 8, l: ['8 goblet squats', '8 push-ups (con apoyo elevado o convencionales)', '100 m de remo'], g: 'Aprender a mantener un ritmo constante.' } },
  2: { A: { t: 'Intervalos 8 min', f: 'int', work: 20, rest: 40, n: 8, l: ['Bicicleta', '20 s de trabajo moderado-alto', '40 s de recuperación suave', '8 intervalos'] },
    B: { t: 'AMRAP 8 min', f: 'amrap', min: 8, l: ['Farmer carry: 20 m', 'Dead bug: 8 por lado', 'Step-ups: 10 totales'] } },
  3: { A: { t: 'EMOM 10 min', f: 'emom', min: 10, l: ['Minutos impares: 8 dumbbell thrusters', 'Minutos pares: 8 calorías de remo o 40 s de trabajo'] },
    B: { t: 'For Time', f: 'ft', cap: 8, l: ['3 rondas:', '10 kettlebell deadlifts', '10 zancadas inversas totales', '20 m farmer carry', 'Límite: 8 minutos'] } },
  4: { A: { t: 'Zona 2', f: 'z2', min: 8, l: ['Bicicleta o remo', '8 minutos continuos', 'Intensidad suave: tenés que poder hablar'] },
    B: { t: 'Movilidad y recuperación', f: 'rec', l: ['8 sentadillas sin carga', '8 bisagras de cadera', '8 bird dogs totales', '30 s de movilidad de cadera', '2 rondas sin buscar velocidad'] } },
  5: { A: { t: 'AMRAP 10 min', f: 'amrap', min: 10, l: ['8 kettlebell swings', '8 step-back burpees', '10 step-ups totales'] },
    B: { t: 'Intervalos de remo', f: 'int', work: 30, rest: 30, n: 8, l: ['30 s moderados', '30 s suaves', '8 intervalos'] } },
  6: { A: { t: 'For Time', f: 'ft', cap: 9, l: ['3 rondas:', '8 dumbbell romanian deadlifts', '8 push-ups', '20 m farmer carry', 'Límite: 9 minutos'] },
    B: { t: 'EMOM 10 min', f: 'emom', min: 10, l: ['Minutos impares: 10 calorías de bicicleta o 40 s de trabajo', 'Minutos pares: 8 goblet squats + 6 dead bugs totales'] } },
  7: { A: { t: 'AMRAP 10 min', f: 'amrap', min: 10, l: ['6 dumbbell thrusters', '8 zancadas inversas alternadas', '8 push-ups'] },
    B: { t: 'Intervalos', f: 'int', work: 20, rest: 40, n: 10, l: ['Bicicleta o remo', '20 s de intensidad moderada-alta', '40 s suaves', '10 intervalos'] } },
  8: { A: { t: 'Zona 2', f: 'z2', min: 8, l: ['Bicicleta o remo', '8 minutos suaves'] },
    B: { t: 'Recuperación activa', f: 'rec', l: ['10 sentadillas sin carga', '10 bird dogs totales', '20 m farmer carry liviano', '30 s de movilidad torácica', '2 rondas'] } },
  9: { A: { t: 'EMOM 10 min', f: 'emom', min: 10, l: ['Minutos impares: 10 kettlebell swings', 'Minutos pares: 8 step-ups + 6 push-ups'] },
    B: { t: 'AMRAP 10 min', f: 'amrap', min: 10, l: ['8 dumbbell snatches alternados (4 por brazo)', '10 goblet squats', '20 m farmer carry'] } },
  10: { A: { t: 'For Time', f: 'ft', cap: 10, l: ['3 rondas:', '8 step-ups', '10 dumbbell push presses', '20 m farmer carry', 'Límite: 10 minutos'] },
    B: { t: 'Intervalos', f: 'int', work: 30, rest: 30, n: 10, l: ['Bicicleta', '30 s de trabajo moderado-alto', '30 s suaves', '10 intervalos'] } },
  11: { A: { t: 'AMRAP 10 min', f: 'amrap', min: 10, l: ['8 kettlebell swings', '8 dumbbell thrusters', '8 step-back burpees'] },
    B: { t: 'EMOM 10 min', f: 'emom', min: 10, l: ['Minutos impares: 10 calorías de remo o 40 s', 'Minutos pares: 8 zancadas inversas totales + 8 push-ups'] } },
  12: { A: { t: 'Test aeróbico 6 min', f: 'test', min: 6, l: ['Elegí bicicleta o remo', 'Trabajá durante 6 minutos', 'Anotá distancia total, máquina y esfuerzo (1 a 10)', 'No lo hagas si tenés fatiga, dolor o alguna contraindicación'] },
    B: { t: 'Recuperación activa 8 min', f: 'z2', min: 8, l: ['30 s de bicicleta suave', '8 bird dogs totales', '8 sentadillas sin carga', '20 m de farmer carry liviano', 'Repetir tranquilo durante 8 minutos'] } },
};

// Trabajo aeróbico fijo de algunos días (correcciones del anexo, punto E). En descargas, todo suave.
const FIXED = {
  Z2: { t: 'Aeróbico suave 6–8 min', f: 'z2', min: 8, l: ['Bicicleta, remo o caminata en cinta', '6 a 8 minutos en zona aeróbica suave (podés hablar)', 'No es un WOD: el WOD B de la semana es el día 3'] },
  BIKE: { t: 'Bicicleta 6 min', f: 'int', work: 30, rest: 30, n: 6, l: ['6 rondas de 30 s moderados + 30 s suaves', 'Trabajo aeróbico breve, no es un WOD exigente'] },
  BIKE_DL: { t: 'Bicicleta suave 6 min', f: 'z2', min: 6, l: ['6 minutos a ritmo suave', 'Semana de descarga: nada intenso'] },
  SOFT: { t: 'Bicicleta suave 4 min', f: 'z2', min: 4, l: ['4 minutos en zona aeróbica moderada'] },
  CORE: { t: 'Circuito de core 8 min', f: 'amrap', min: 8, l: ['10 abdominales', '10 bird dogs alternados', '20 m farmer walk', '8 step-ups', 'Ritmo controlado: no es un segundo WOD'] },
  CORE_DL: { t: 'Circuito de core suave', f: 'rec', l: ['10 abdominales', '10 bird dogs alternados', '20 m farmer walk liviano', '8 step-ups', '2 rondas tranquilas (semana de descarga)'] },
};

// Escalado de WOD (anexo, punto C): versión inicial de cada movimiento.
const SCALE = [
  [/swing/i, 'Kettlebell swing → kettlebell deadlift'],
  [/burpee/i, 'Burpee → step-back burpee'],
  [/push-up/i, 'Push-up → con apoyo elevado'],
  [/thruster/i, 'Thruster → sentadilla + press ligero'],
  [/step-up/i, 'Step-up → cajón bajo'],
  [/snatch/i, 'Snatch → dumbbell deadlift + high pull ligero'],
  [/farmer/i, 'Farmer carry → carga ligera'],
  [/zancada/i, 'Zancadas → rango reducido, con apoyo si hace falta'],
];
const RESULT = {
  amrap: 'Anotá rondas completas + repeticiones extra (ej: 4 + 6)',
  emom: 'Anotá cuántos minutos completaste',
  ft: 'Anotá tu tiempo. Si no terminaste en el límite, anotá rondas + repeticiones',
  int: 'Anotá intervalos completados y, si la máquina lo muestra, distancia o calorías',
  test: 'Anotá distancia total, máquina (bici o remo) y esfuerzo del 1 al 10',
};

export const GOALS = { fuerza: 'Fuerza', hiper: 'Desarrollo muscular', recomp: 'Recomposición corporal', rend: 'Rendimiento físico general' };
const GOAL_TXT = {
  fuerza: 'Tu objetivo es fuerza: fijate en mejorar el peso de los ejercicios principales, manteniendo técnica y RIR.',
  hiper: 'Tu objetivo es desarrollo muscular: completá todas las series y mejorá repeticiones y pesos.',
  recomp: 'Tu objetivo es recomposición corporal: lo más importante es cumplir las sesiones y los WOD, semana a semana.',
  rend: 'Tu objetivo es rendimiento: intentá mejorar tiempos y rondas en los WOD y la distancia del test aeróbico.',
};
export const LEVELS = { beg: 'Inicial', inter: 'Intermedio' };
export const DAYS = { 3: 'Full Body Hybrid', 4: 'Upper / Lower Hybrid', 5: 'Hybrid Performance' };

export function cleanConfig(c) {
  if (!c || typeof c !== 'object') return null;
  const days = [3, 4, 5].includes(+c.days) ? +c.days : null;
  const goal = GOALS[c.goal] ? c.goal : null;
  const level = LEVELS[c.level] ? c.level : null;
  const start = /^\d{4}-\d{2}-\d{2}$/.test(c.start || '') ? c.start : null;
  if (!days || !goal || !level || !start) return null;
  return { days, goal, level, start };
}

const REST = { P: '2–3 min', A: '60–90 s', W: '90–120 s' };

function wodItem(slot, w, beg) {
  const x = slot.length === 1 ? WOD[w][slot] : FIXED[slot];
  const name = slot.length === 1 ? `WOD ${slot} · ${x.t}` : x.t;
  const notes = [];
  if (x.g) notes.push('Objetivo: ' + x.g);
  if (RESULT[x.f]) notes.push(RESULT[x.f] + '.');
  if (beg && ['amrap', 'emom', 'ft', 'int'].includes(x.f)) {
    const sc = SCALE.filter(([r]) => x.l.some((t) => r.test(t))).map(([, t]) => t);
    notes.push('Nivel inicial: mantené el tiempo, bajá 20–30% las repeticiones si hace falta y priorizá la técnica.' + (sc.length ? ' Versión inicial: ' + sc.join(' · ') + '.' : ''));
  }
  if (['amrap', 'emom', 'ft'].includes(x.f) && slot.length === 1) notes.push('Kettlebell y mancuernas: elegí un peso que te deje hacer todo con buena técnica.');
  return {
    name, wod: true, fmt: x.f, min: x.min || 0, cap: x.cap || 0, work: x.work || 0, rest: x.rest || 0, rounds: x.n || 0,
    text: x.l.join('\n'), sets: 1, reps: '', weight: '', notes: notes.join(' '),
  };
}

function buildDay(c, week, di) {
  const day = P[c.days].days[di], wk = W[week], beg = c.level === 'beg', dl = DL(week);
  const ex = day.ex.map((e, i) => {
    let sets, reps;
    const extra = [];
    if (e.k === 'W') {
      sets = dl ? 2 : 3; reps = e.r;
      extra.push('Explosivo y bien descansado. Nunca al fallo.');
    } else if (e.k === 'P') {
      [sets, reps] = wk.p;
      if (beg) {
        const cap = week <= 4 ? 2 : 3;
        if (sets > cap) { sets = cap; if (week >= 5 && !dl) extra.push('Si te cuesta recuperarte, hacé 2 series.'); }
      }
    } else {
      [sets, reps] = wk.a;
      if (beg) sets = Math.min(sets, 2);
      if (e.hr && !dl) reps = e.hr;
      if (e.t) reps = e.t;
    }
    let name = e.n;
    if (beg && e.beg) { name = e.beg; extra.push(`Versión inicial de ${e.n.toLowerCase()}.`); }
    if (e.u) reps = `${reps} ${e.u}`;
    let meth = null;
    if (e.ss && day.ex[i + 1]) meth = `Superserie con ${day.ex[i + 1].n.toLowerCase()}: hacé los dos seguidos, sin descanso. Descansá al terminar los dos.`;
    else if (i > 0 && day.ex[i - 1].ss) meth = `Superserie con ${day.ex[i - 1].n.toLowerCase()}: va pegado al otro ejercicio, sin descanso entre los dos.`;
    const tag = e.k === 'P' ? 'Principal.' : e.k === 'W' ? 'Potencia.' : '';
    return { name, sets, reps, weight: '', notes: [tag, meth, ...extra, `Descanso: ${REST[e.k]}.`].filter(Boolean).join(' ') };
  });
  // conditioning del día: el WOD de la semana reemplaza al circuito del documento maestro
  if (day.c === 'A' || day.c === 'B') ex.push(wodItem(day.c, week, beg));
  else if (day.c === 'BIKE') ex.push(wodItem(dl ? 'BIKE_DL' : 'BIKE', week, beg));
  else if (day.c) ex.push(wodItem(day.c, week, beg));
  if (day.core) ex.push(wodItem(dl ? 'CORE_DL' : 'CORE', week, beg));
  return { name: day.n, goal: day.o, warm: 'Calentamiento 5 min: ' + day.warm, cool: 'Vuelta a la calma: 2 min de movilidad suave.', exercises: ex };
}

// Plan de 12 semanas. `keep` (plan anterior) permite conservar los registros si se cambia nivel, objetivo o días.
export function buildPlan(c, uid, keep) {
  const beg = c.level === 'beg';
  return Array.from({ length: 12 }, (_, i) => {
    const week = i + 1, wk = W[week];
    const rir = beg && wk.k !== 'dl' && wk.k !== 'ev' ? '3–4' : wk.rir;
    const tips = [...wk.i];
    if (beg && week === 5) tips.push('Nivel inicial: desde esta semana podés hacer una 3ª serie en los principales si te sentís bien.');
    if (beg && week === 1) tips.push('Nivel inicial: 2 series en los principales y sin técnicas intensivas.');
    if (wk.ev) tips.push(wk.ev);
    tips.push('Si sentís dolor, frená ese ejercicio y contale al profe desde el ejercicio.');
    const days = P[c.days].days.map((_, di) => {
      const d = buildDay(c, week, di);
      const old = keep?.[i]?.days?.[di]?.exercises || [];
      d.exercises.forEach((e, k) => { e.id = old[k] && old[k].name === e.name ? old[k].id : uid(); });
      return d;
    });
    const w = { week, phase: wk.n, kind: wk.k, rir, tips, days };
    if (week === 4) w.from = 1;
    if (week === 5) w.from = 3;
    if (week === 8) w.from = 5;
    if (week === 9) w.from = 6;
    return w;
  });
}

export function planLabel(c) {
  return `Hybrid ${c.days} · ${DAYS[c.days]} · ${GOALS[c.goal]} · ${LEVELS[c.level]}`;
}
export function goalText(c) { return GOAL_TXT[c.goal]; }
