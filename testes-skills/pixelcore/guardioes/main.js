// @ts-check
// A character or model sheet: the views on the top row, a walk strip on the bottom row, on plain paper under one even
// light. `new-project --kind character` copies this file as main.js. There is no plan.json and no blockout here.
//   the paper     ONE baked layer: a backdrop at Z.WALL with occ 0 (at occ 255 it would put every figure in shade;
//                 with no layer at all the sheet light's dark sky shows) and, under each row, a floor one step darker
//   the light     sheetEnv(): ambient and one soft key, no fog, no lamps, no cast shadows. No layerStack, no keyLight
//   the boxes     one per cell, named figure:<view>, each from its OWN rig, so the lit-frame check reads that cell's
//                 silhouette: `round.mjs --box figure:front`, `shot.mjs index.html --box figure:side --scale 4`
// REPLACE the body (the table of characters.md §0 names the plan: createBiped, createQuadruped, createPlan), its ramps
// and parts. A view must read as DRAWN from that side: both eyes, both legs and the feet from the front, no face from
// behind. A figure stands 80 px or more where the cells allow, never under 40.
import { createApp, setFrame, withUrlEnv, bakeScene, Z, rampFrom, buildPalette, registerPalette, cycle,
  createBiped, createPoseSheet, createSheetCell, sheetCell, turnaroundView, sheetEnv, actorBoxFrom, actorBoxes,
  createUiTheme, uiText } from './engine/pixelcore.js';

const FRAME = { width: 192, height: 160 };                   // px:size  (new-project --size rewrites this line)
const S = setFrame(FRAME.width, FRAME.height), W = FRAME.width, H = FRAME.height;
const T = 4, STEPS = 2;                                      // the walk strip's loop, seconds, and the strides in it
const KEY = /** @type {[number, number]} */ ([-0.55, -0.83]);   // the direction TO the key: the sheet's and every figure's

// Trupe original de guardiões da Latveria de fã (sem personagens da Marvel):
//   autômato de máscara de aço (ideia: sentinelas mecânicas), bruxa de capuz verde com cajado (ideia: feiticeiras locais).
const STEEL = rampFrom([0x10161a, 0x2a363e, 0x4c5e6a, 0x7d909c, 0xb4c4cc], 6);
const GREEN = rampFrom([0x07140a, 0x0f2c16, 0x1b4a26, 0x2c6c3a, 0x4a9460], 6);
const IRON = rampFrom([0x0c0e10, 0x1c2024, 0x30363c, 0x505860], 4);
const GOLD = rampFrom([0x2a1e06, 0x6a4e10, 0xb08a1c, 0xe0c24a], 4);
const GLOW = rampFrom([0x1a4a1a, 0x3a9a3a, 0x8be08b, 0xd8ffd8], 4);
const WOOD = rampFrom([0x1a1008, 0x3a2410, 0x5e3c1c, 0x84582a], 4);
const MASK = rampFrom([0x3a4650, 0x5e6e7a, 0x8296a2, 0xa4b4be], 5);
const SHADE = rampFrom([0x020604, 0x08140c, 0x10241a], 3);
const PAPER = rampFrom([0x2a3028, 0x4a5448, 0x7a8678, 0xaab4a6], 10);
registerPalette('sheet', buildPalette({ ramps: [STEEL, GREEN, IRON, GOLD, GLOW, WOOD, SHADE, MASK, PAPER] }));
const ENV = withUrlEnv({ palette: 'sheet', ...sheetEnv({ key: KEY }) });

const ANIM = new URLSearchParams(location.search).get('anim') === '1';   // ?anim=1: só as duas figuras caminhando, grandes
const VIEWS = 4;
const SHEET = createPoseSheet({ cols: ANIM ? 2 : VIEWS, rows: ANIM ? 1 : 2, view: [W, H], pad: S.px(10), label: 12 });
const C = createSheetCell(), V = { yaw: 0, label: '' };
const FIG_H = Math.max(24, Math.round((SHEET.floor - SHEET.label) * 0.82));
const UNIT = FIG_H;

/** autômato: cúpula de aço com rebites, duas lentes verdes, antena, ombros largos, sem saia */
const makeAutomaton = () => createBiped({ H: FIG_H, head: 0.25, build: 1.2, hem: 0.34, skin: STEEL, top: STEEL, legs: IRON, over: GREEN, overSpan: 0.3, sleeve: "long",
  outline: 0x05080a, belt: true, folds: 2, light: KEY, z: Z.ACTOR, eyes: false,
  parts: { dome: { ramp: STEEL, layer: 'head' }, lens: { ramp: GLOW, layer: 'head' }, grille: { ramp: IRON, layer: 'head' }, mast: { ramp: IRON, layer: 'head' },
    plate: { ramp: STEEL, layer: 'body' }, bolt: { ramp: GOLD, layer: 'body' } },
  drawHead(fig, J) {
    const P = fig.part, r = J.headR, f = fig.front, k = Math.max(0, Math.min(1, f));
    fig.solid(0.95);
    fig.ellipse(J.headU, J.headV, r * 1.0, r * 1.02, P.dome);
    fig.capsule(J.headU, J.headV + r * 0.9, J.headU - 0.5, J.headV + r * 1.7, 0.6, 0.6, P.mast);          // antena
    if (f > -0.2) {
      const cu = J.headU + r * 0.45 * (1 - k);
      for (const zz of [-0.42, 0.42]) { fig.z(zz * r * k * 1.6); fig.ellipse(cu, J.headV + r * 0.15, Math.max(0.9, r * 0.2), Math.max(0.9, r * 0.2), P.lens); }
      fig.z(0);
      fig.capsule(cu, J.headV - r * 0.35, cu, J.headV - r * 0.8, 0.8, 0.8, P.grille);                      // grade da boca
    } else fig.capsule(J.headU, J.headV - r * 0.6, J.headU, J.headV + r * 0.6, 0.9, 0.9, P.grille);
  },
  add(fig, J, layer) {
    if (layer !== 'body') return;
    for (const i of [0, 1]) fig.ellipse(J.shU[i], J.shV[i], 3.6, 3, fig.part.plate);                      // ombros de placa
    fig.ellipse(J.chestU + 0.5, J.chestV, 1.4, 1.4, fig.part.bolt);                                       // rebite dourado
  } });

/** bruxa: capuz cônico verde, máscara cinza de aço com olhos dourados, manto longo, cajado com argola dourada */
const makeWitch = () => createBiped({ H: FIG_H, head: 0.26, build: 0.95, hem: 0.04, skin: MASK, face: true, brow: 0x020604, top: GREEN, legs: GREEN, over: SHADE, overSpan: 0.2,
  outline: 0x03080a, belt: false, folds: 4, light: KEY, z: Z.ACTOR, eyes: false,
  parts: { hood: { ramp: GREEN, layer: 'head' }, face: { ramp: MASK, layer: 'head' }, slit: { ramp: SHADE, layer: 'head' }, eye: { ramp: GOLD, layer: 'head' },
    staff: { ramp: WOOD, layer: 'front' }, ring: { ramp: GOLD, layer: 'front' }, trim: { ramp: GOLD, layer: 'body' } },
  drawHead(fig, J) {
    const P = fig.part, r = J.headR, f = fig.front, k = Math.max(0, Math.min(1, f));
    fig.solid(0.95);
    fig.ellipse(J.headU, J.headV, r * 1.05, r * 1.05, P.hood);
    fig.capsule(J.headU - r * 0.2, J.headV + r * 0.5, J.headU - r * 0.9, J.headV + r * 1.9, r * 0.75, 0.5, P.hood);   // ponta do capuz, caída para trás
    if (f > -0.2) {
      const cu = J.headU + r * 0.45 * (1 - k);
      fig.ellipse(cu, J.headV - r * 0.05, Math.max(1.8, r * 0.7), r * 0.7, P.face);                          // máscara cinza de aço
      for (const zz of [-0.32, 0.32]) { fig.z(zz * r * k * 1.5); fig.ellipse(cu + 0.4, J.headV + r * 0.05, 1.7, 1.7, P.slit); }   // órbitas escuras
      fig.z(0);
      for (const zz of [-0.32, 0.32]) { fig.z(zz * r * k * 1.5); fig.ellipse(cu + 0.4, J.headV + r * 0.05, 1.3, 1.3, P.eye); }
      fig.z(0);
    }
  },
  add(fig, J, layer) {
    if (layer === 'body') fig.capsule(J.neckU, J.neckV - 1, J.neckU + 0.5, J.neckV - FIG_H * 0.4, 0.7, 0.7, fig.part.trim);   // debrum dourado do manto
    if (layer !== 'front') return;
    const hu = J.handU[0] + 2, hv = J.handV[0];
    fig.solid(0.9); fig.z(J.sz);
    fig.capsule(hu, hv - FIG_H * 0.45, hu, hv + FIG_H * 0.6, 0.9, 0.9, fig.part.staff);
    fig.capsule(hu, hv + FIG_H * 0.6, hu + 2.6, hv + FIG_H * 0.72, 1, 1, fig.part.ring);                    // argola em meia-lua
    fig.capsule(hu + 2.6, hv + FIG_H * 0.72, hu, hv + FIG_H * 0.82, 1, 1, fig.part.ring);
    fig.z(0);
  } });

const RIGS = Array.from({ length: SHEET.n }, (_, i) => (ANIM ? i : sheetCell(SHEET, i, C).row) === 0 ? makeAutomaton() : makeWitch());
/** each cell's label and box name, fixed once */
const CELLS = RIGS.map((_, i) => {
  sheetCell(SHEET, i, C);
  const who = RIGS[i].fig === undefined ? '' : '';
  const kind = (ANIM ? C.col : C.row) === 0 ? 'automato' : 'bruxa';
  const label = ANIM ? kind : turnaroundView(C.col, VIEWS, V).label;
  return { label: label, name: `figure:${kind}-${label.replace(/[^a-z0-9]+/gi, '-')}` };
});
const theme = createUiTheme({ text: PAPER[0], ink: PAPER[9] });
const FLOOR_BAND = [Z.SURFACE - 0.02, Z.SURFACE + 0.03];     // where a contact shadow may land: the floor, never the backdrop

/** @param {any} app */
const scene = (app) => ({
  camera: { x: 0, y: 0 },
  enter() {
    const baked = bakeScene({ seed: 1, view: [W, H], size: [W, H], layers: [{ name: 'surface', z: Z.SURFACE, parallax: 1 }],
      stages: [{ name: 'paper', paint(ctx) {
        const P = ctx.layers.surface;
        P.brush({ z: Z.WALL, occ: 0 }); P.rect(0, 0, W, H, PAPER[6]);
        P.brush({ z: Z.SURFACE, occ: 0 });                    // the floor: from each row's foot line to the row's end
        for (let row = 0; row < SHEET.rows; row++) { sheetCell(SHEET, row * SHEET.cols, C); P.rect(0, C.floor, W, C.y0 + C.h - C.floor, PAPER[4]); }
      } }] });
    app.renderer.setEnvironment(ENV);
    app.renderer.preloadPalette('sheet');
    app.setLayers(baked);
  },
  /** @param {any} r */
  render(r) {
    r.fx.style({ on: FLOOR_BAND });
    for (let i = 0; i < SHEET.n; i++) {
      sheetCell(SHEET, i, C);
      const R = RIGS[i], p = R.pose;
      if (ANIM) { p.yaw = NaN; p.turn = 1; p.legs = 'walk'; p.stride = C.col * 0.5 + cycle(r.time, T, STEPS); p.breath = 0; }   // as duas caminham, defasadas
      else { p.yaw = turnaroundView(C.col, VIEWS, V).yaw; p.legs = 'stand'; p.stride = 0; }
      R.build();
      R.draw(r, C.x, C.floor);
      actorBoxFrom(CELLS[i].name, R.fig, C.x, C.floor, r.time);
    }
    r.fx.style({ on: null });
  },
  /** @param {any} ui */
  drawUi(ui) { if (ANIM) return; for (let i = 0; i < SHEET.n; i++) { sheetCell(SHEET, i, C); uiText(ui, CELLS[i].label, C.lx, C.ly, theme); } },
  time() {},                                                 // nothing to replay: render reads r.time
  inspect: () => ({ warnings: [], views: VIEWS, cells: SHEET.n, figure: FIG_H, loop: T }),
  boxes: () => actorBoxes(),                                 // __px.boxes() and the lit-frame check (__px.figures())
});

const app = await createApp({ canvas: /** @type {HTMLCanvasElement} */ (document.getElementById('view')), ...FRAME, seed: 1,
  scenes: { main: scene }, initial: 'main' });
app.start();
