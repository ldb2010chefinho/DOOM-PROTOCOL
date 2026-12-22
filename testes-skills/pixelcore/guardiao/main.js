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

// Guardião original do castelo (Latveria de fã): armadura de aço, tabardo verde-escuro, viseira dourada, alabarda.
const STEEL = rampFrom([0x10161a, 0x2a363e, 0x4c5e6a, 0x7d909c, 0xb4c4cc], 6);
const GREEN = rampFrom([0x07140a, 0x0f2c16, 0x1b4a26, 0x2c6c3a, 0x4a9460], 6);
const IRON = rampFrom([0x0c0e10, 0x1c2024, 0x30363c, 0x505860], 4);
const GOLD = rampFrom([0x2a1e06, 0x6a4e10, 0xb08a1c, 0xe0c24a], 4);
const WOOD = rampFrom([0x1a1008, 0x3a2410, 0x5e3c1c, 0x84582a], 4);
const PAPER = rampFrom([0x2a3028, 0x4a5448, 0x7a8678, 0xaab4a6], 10);
registerPalette('sheet', buildPalette({ ramps: [STEEL, GREEN, IRON, GOLD, WOOD, PAPER] }));
const SKIN = STEEL, COAT = GREEN, CLOTH = IRON, HAIR = STEEL;
const ENV = withUrlEnv({ palette: 'sheet', ...sheetEnv({ key: KEY }) });

const VIEWS = 4;                                             // front, 3/4, side, back (5 adds the 3/4 back, 8 goes round)
const SHEET = createPoseSheet({ cols: VIEWS, rows: 2, view: [W, H], pad: S.px(10), label: 12 });
const C = createSheetCell(), V = { yaw: 0, label: '' };
const FIG_H = Math.max(24, Math.round((SHEET.floor - SHEET.label) * 0.82));
// no `name`: a rig's own box has ONE name, so every cell would overwrite the last; the cells report their own below
const makeRig = () => createBiped({ H: FIG_H, head: 0.26, build: 1.15, hem: 0.3, skin: STEEL, top: GREEN, legs: IRON, over: STEEL, overSpan: 0.35, sleeve: "long",
  outline: 0x05080a, belt: true, folds: 3, light: KEY, z: Z.ACTOR, eyes: false,
  parts: { helm: { ramp: STEEL, layer: 'head' }, crest: { ramp: GREEN, layer: 'head' }, visor: { ramp: GOLD, layer: 'head' },
    shaft: { ramp: WOOD, layer: 'front' }, blade: { ramp: STEEL, layer: 'front' }, buckle: { ramp: GOLD, layer: 'body' } },
  drawHead(fig, J) {
    const P = fig.part, r = J.headR;
    fig.solid(0.95);
    fig.ellipse(J.headU, J.headV, r * 0.95, r, P.helm);                       // capacete
    fig.capsule(J.headU - r * 0.2, J.headV + r * 0.9, J.headU - r * 1.1, J.headV + r * 0.5, Math.max(1, r * 0.22), 0.8, P.crest);  // penacho verde
    fig.capsule(J.headU + r * 0.1, J.headV + r * 0.05, J.headU + r * 0.85, J.headV + r * 0.05, Math.max(0.7, r * 0.12), Math.max(0.7, r * 0.12), P.visor);  // fenda da viseira
  },
  add(fig, J, layer) {
    if (layer === 'body') fig.ellipse(J.neckU + 0.5, J.neckV - FIG_H * 0.12, 1.2, 1.2, fig.part.buckle);
    if (layer !== 'front') return;
    const hu = J.handU[0], hv = J.handV[0];                                    // alabarda presa à mão, vertical
    fig.capsule(hu, hv - FIG_H * 0.5, hu, hv + FIG_H * 0.55, 0.9, 0.9, fig.part.shaft);
    fig.capsule(hu, hv + FIG_H * 0.55, hu, hv + FIG_H * 0.72, 1.6, 0.6, fig.part.blade);
    fig.capsule(hu, hv + FIG_H * 0.52, hu + 3, hv + FIG_H * 0.58, 1, 0.6, fig.part.blade);
  } });
const RIGS = Array.from({ length: SHEET.n }, makeRig);
/** each cell's label and box name, fixed once */
const CELLS = RIGS.map((_, i) => {
  sheetCell(SHEET, i, C);
  const label = C.row === 0 ? turnaroundView(C.col, VIEWS, V).label : `walk ${C.col + 1}`;
  return { label, name: `figure:${label.replace(/[^a-z0-9]+/gi, '-')}` };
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
      if (C.row === 0) { p.yaw = turnaroundView(C.col, VIEWS, V).yaw; p.legs = 'stand'; p.stride = 0; }
      else { p.yaw = NaN; p.turn = 1; p.legs = 'walk'; p.stride = C.col / SHEET.cols + cycle(r.time, T, STEPS); }   // whole strides per loop
      R.build();
      R.draw(r, C.x, C.floor);
      actorBoxFrom(CELLS[i].name, R.fig, C.x, C.floor, r.time);
    }
    r.fx.style({ on: null });
  },
  /** @param {any} ui */
  drawUi(ui) { for (let i = 0; i < SHEET.n; i++) { sheetCell(SHEET, i, C); uiText(ui, CELLS[i].label, C.lx, C.ly, theme); } },
  time() {},                                                 // nothing to replay: render reads r.time
  inspect: () => ({ warnings: [], views: VIEWS, cells: SHEET.n, figure: FIG_H, loop: T }),
  boxes: () => actorBoxes(),                                 // __px.boxes() and the lit-frame check (__px.figures())
});

const app = await createApp({ canvas: /** @type {HTMLCanvasElement} */ (document.getElementById('view')), ...FRAME, seed: 1,
  scenes: { main: scene }, initial: 'main' });
app.start();
