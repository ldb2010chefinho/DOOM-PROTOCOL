// Handshake de três vias do TCP como uma bancada de teste (skill anatomy).
// Uso: node build.mjs [--light]   (escreve handshake-tcp.html ou handshake-tcp-light.html ao lado)
// SKILL aponta para a pasta da skill instalada; o HTML gerado é autônomo (kit embutido).
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SKILL = process.env.ANATOMY_SKILL || "/root/.claude/plugins/synced/0ecedc74-4e32-45fc-9216-c1f5e679df06_3abf7553-92d1-4ef2-9594-5a6535868684/anatomy/skills/anatomy";
const k = await import(pathToFileURL(join(SKILL, "kit/iso-kit.mjs")).href);
const { kitScript } = await import(pathToFileURL(join(SKILL, "scripts/inline-kit.mjs")).href);
const HERE = dirname(fileURLToPath(import.meta.url));
const theme = process.argv.includes("--light") ? "light" : "dark";

const WIDTH = 640, HEIGHT = 400;
const PLATE = { x: -176, y: -52, w: 352, d: 104, r: 8 };
const PLATE_H = 12, FOOT_H = 5;
const TOWER_H = 44;
const TC = { x: -146, y: 0 }, TS = { x: 146, y: 0 };            // centros das torres (cliente, servidor)
const TOWER_C = { x: -166, y: -36, w: 40, d: 72, r: 4 };
const TOWER_S = { x: 126, y: -36, w: 40, d: 72, r: 4 };
const DRUM_R = 15, DRUM_Z = TOWER_H, DRUM_H = 7;
const CAR = { x: -18, y: -24, w: 36, d: 48, r: 3 };
const CAR_Z = 3, CAR_TOP = 8;
const TRAVEL = 96;
const BEAM = { x: -126, y: -3.5, w: 252, d: 7, r: 1 };
const BEAM_Z = 30, BEAM_H = 3;
const ROD_Z = BEAM_Z + BEAM_H, ROD_H = 4, ROD_MAX = 126;
const PAD_Y = [-9, 9], PAD_MAX = 15;

const P = k.fitProjection(
  [...k.boxCorners(PLATE, -PLATE_H - FOOT_H, 0), [TC.x, 0, TOWER_H + 12], [TS.x, 0, TOWER_H + 12]],
  WIDTH, HEIGHT, { pad: 34, azimuth: 40 });
const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const D = (pts, style) => k.dotsSvg(pts, style);
const byDepth = (pts) => [...pts].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));

function plate() {
  const out = [`<path class="iso-halo" d="${k.haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P)}"/>`];
  for (const [x, y] of byDepth(k.corners(PLATE, 22))) {
    out.push(S(k.cylinder(x, y, 7, -PLATE_H - FOOT_H, 1.6, P, 28), { tone: "lo" }));
    out.push(S(k.cylinder(x, y, 5.4, -PLATE_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 28), { tone: "mid" }));
  }
  out.push(S(k.slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.6), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(PLATE, 5), 0, P), { tone: "lo" }));
  const screws = k.corners(PLATE, 10);
  out.push(L(screws.map(([x, y]) => k.ring(x, y, 2.2, 0, P, 16)).join(""), { tone: "lo" }));
  out.push(D(screws.map(([x, y]) => at([x, y, 0])), { size: 0.5 }));
  const strip = { x: -118, y: PLATE.y + PLATE.d - 15, w: 236, d: 7, r: 1 };
  out.push(S(k.slabOf(strip, 0, 0.6, P, 3), { tone: "lo", crease: "none" }));
  const ticks = k.topTicks(strip.x + 4, strip.x + strip.w - 4, 4, 5, strip.y + 0.8, 0.6, [2, 3.6], P);
  out.push(L(ticks.minor, { tone: "lo" }), L(ticks.major, { tone: "mid" }));
  out.push(D([at([strip.x + 2, strip.y + 3.5, 0.6]), at([strip.x + strip.w - 2, strip.y + 3.5, 0.6])], { size: 0.45 }));
  const lab = { x: -34, y: -47, w: 68, d: 13, r: 2 };
  out.push(S(k.slabOf(lab, 0, 1.4, P, 3, 0.3), { tone: "lo", crease: "none" }));
  for (const y of [-43.5, -40.5, -37.5]) out.push(L(k.lineOnTop([lab.x + 6, y], [lab.x + lab.w - 6 - (y === -37.5 ? 20 : 0), y], 1.4, P), { tone: "faint", free: "both" }));
  out.push(D([at([lab.x + 3, lab.y + 3, 1.4]), at([lab.x + lab.w - 3, lab.y + 3, 1.4])], { size: 0.4 }));
  return out.join("");
}

function rails() {
  const out = [];
  for (const y of [-20, 15]) {
    out.push(S(k.slabOf({ x: -118, y, w: 236, d: 5, r: 1 }, 0, 3, P, 3, 0.4), { tone: "mid" }));
    out.push(D([-108, -50, 50, 108].map((x) => at([x, y + 2.5, 3])), { size: 0.4 }));
  }
  const bump = (x) => { // batentes
    const o = S(k.slabOf({ x, y: -23, w: 6, d: 46, r: 1.2 }, 0, 10, P, 3, 0.5), { tone: "mid" });
    return o + D([at([x + 3, -17, 10]), at([x + 3, 17, 10])], { size: 0.45 });
  };
  return out.join("") + bump(-124) + bump(118);
}

function tower(plan, c, side) {
  const out = [];
  out.push(S(k.slabOf(plan, 0, TOWER_H, P, 6, 0.8), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(plan, 3), TOWER_H, P, 6), { tone: "faint" }));
  const inner = side < 0 ? plan.x + plan.w : plan.x;           // face voltada para o trilho
  out.push(S(k.slabOf({ x: inner - (side < 0 ? 0 : 3), y: -9, w: 3, d: 18, r: 0.8 }, BEAM_Z - 2, 8, P, 2), { tone: "lo", crease: "none" }));
  out.push(D([[plan.x + 5, plan.y + 5], [plan.x + plan.w - 5, plan.y + 5], [plan.x + 5, plan.y + plan.d - 5], [plan.x + plan.w - 5, plan.y + plan.d - 5]].map(([x, y]) => at([x, y, TOWER_H])), { size: 0.45 }));
  out.push(S(k.cylinder(c.x, c.y, DRUM_R + 3, TOWER_H, 2, P, 40, 0.4), { tone: "lo" }));
  out.push(S(k.cylinder(c.x, c.y, DRUM_R, DRUM_Z + 2, DRUM_H, P, 48, 0.6), { tone: "hi", crease: "lo" }));
  out.push(L(k.knurl(c.x, c.y, DRUM_R, DRUM_Z + 6, DRUM_Z + 9, 64, P, 0.3), { tone: "lo" }));
  out.push(L(k.ring(c.x, c.y, DRUM_R - 2.2, DRUM_Z + 9, P, 48), { tone: "lo" }));
  const marks = k.radialTicks(c.x, c.y, DRUM_R - 3, 3, 1, DRUM_Z + 9, [2, 3.4], P);
  out.push(L(marks.minor, { tone: "mid" }), L(marks.major, { tone: "mid" }));
  out.push(L(k.ring(c.x, c.y, 1.6, DRUM_Z + 9, P, 16), { tone: "mid" }));
  return out.join("");
}

const TOP = DRUM_Z + 9;
const pointer = (c, turn) => {
  const a = turn * Math.PI * 2 / 3;
  return k.lineOnTop([c.x, c.y], [c.x + Math.sin(a) * (DRUM_R - 4), c.y - Math.cos(a) * (DRUM_R - 4)], TOP + 0.2, P);
};
const lampSvg = (c, on) => S(k.cylinder(c.x, c.y - 27, 3.2, TOWER_H, 3, P, 20), { tone: on ? "hi" : "lo", lit: on });

function beam() {
  const out = [S(k.slabOf(BEAM, BEAM_Z, BEAM_H, P, 3, 0.4), { tone: "mid" })];
  out.push(L(k.lineOnTop([BEAM.x + 6, 0], [BEAM.x + BEAM.w - 6, 0], BEAM_Z + BEAM_H, P), { tone: "faint" }));
  for (const x of [-60, 0, 60]) out.push(S(k.slabOf({ x: x - 3, y: -5, w: 6, d: 10, r: 1 }, BEAM_Z - 3, 3, P, 2), { tone: "lo", crease: "none" }));
  return out.join("");
}

function carriage() {
  const out = [`<path class="iso-halo" d="${k.haloOf(k.insetPlan(CAR, 3), CAR_Z, 0.1, P)}" style="filter:blur(4px)"/>`];
  out.push(S(k.slabOf(CAR, CAR_Z, CAR_TOP - CAR_Z, P, 5, 0.6), { tone: "mid" }));
  out.push(D([-13, -4, 4, 13].map((x) => at([x, CAR.y + CAR.d - 2.6, CAR_TOP])), { size: 0.4, tone: "lo" }));
  out.push(L(k.lineOnTop([CAR.x, -15.5], [CAR.x + CAR.w, -15.5], CAR_TOP, P), { tone: "faint" }));
  out.push(L(k.lineOnTop([CAR.x, 15.5], [CAR.x + CAR.w, 15.5], CAR_TOP, P), { tone: "faint" }));
  for (const y of PAD_Y) out.push(L(k.planOutline({ x: -9.2, y: y - 1.6, w: 18.4, d: 3.2, r: 0.8 }, CAR_TOP, P, 3), { tone: "lo" }));
  out.push(S(k.slabOf({ x: -8, y: -4, w: 16, d: 8, r: 1 }, CAR_TOP, 4, P, 3, 0.5), { tone: "hi", lit: true, crease: "lo" }));
  out.push(L(k.planOutline(k.insetPlan({ x: -8, y: -4, w: 16, d: 8, r: 1 }, 1.6), CAR_TOP + 4, P, 3), { tone: "faint" }));
  out.push(S(k.cylinder(-10, CAR.y + CAR.d + 2, 2.6, CAR_Z, 4, P, 18), { tone: "mid" }));
  out.push(L(k.knurl(-10, CAR.y + CAR.d + 2, 2.6, CAR_Z, CAR_Z + 4, 16, P), { tone: "lo" }));
  return out.join("");
}

const paddleSvg = (y, h) => (h < 0.4 ? "" : S(k.slabOf({ x: -8, y: y - 1.2, w: 16, d: 2.4, r: 0.6 }, CAR_TOP, h, P, 2, 0.3), { tone: "hi", crease: "lo" }));
const rodSvg = (side, len) => {
  if (len < 1) return "";
  const x = side < 0 ? -126 : 126 - len;
  return S(k.slabOf({ x, y: -2.5, w: len, d: 5, r: 1 }, ROD_Z, ROD_H, P, 2, 0.4), { tone: "hi", crease: "lo" });
};

const startX = -TRAVEL;
const svg = k.figureSvg({
  width: WIDTH, height: HEIGHT,
  label: "Uma bancada de teste do handshake de três vias do TCP. Duas torres, cliente e servidor, com um tambor de estado cada, ligadas por um trilho. Um carrinho leva o pacote de um lado a outro três vezes: SYN, depois SYN mais ACK, depois ACK. Cada tambor avança quando recebe ou envia a sua parte. Ao fim, duas hastes saem das torres e se encontram no meio: a conexão está estabelecida.",
  body: [
    plate(), rails(),
    ...byDepth([[TC.x, 0], [TS.x, 0]]).map(([x]) => (x < 0 ? tower(TOWER_C, TC, -1) : tower(TOWER_S, TS, 1))),
    beam(),
    `<g data-part="lampC">${lampSvg(TC, false)}</g><g data-part="lampS">${lampSvg(TS, false)}</g>`,
    `<g data-part="carriage" transform="${k.translateAlong(P, [startX, 0, 0])}">${carriage()}<g data-part="padSyn"></g><g data-part="padAck"></g></g>`,
    `<g data-part="rodC"></g><g data-part="rodS"></g>`,
    `<path data-part="ptrC" class="iso-line" data-tone="lit" data-free="start" d="${pointer(TC, 0)}" style="stroke-width:1.1"/>`,
    `<path data-part="ptrS" class="iso-line" data-tone="lit" data-free="start" d="${pointer(TS, 0)}" style="stroke-width:1.1"/>`,
  ],
});

const live = `
const P = ${JSON.stringify(P)};
const TC = ${JSON.stringify(TC)}, TS = ${JSON.stringify(TS)};
const TOP = ${TOP}, DRUM_R = ${DRUM_R}, TRAVEL = ${TRAVEL}, CAR_TOP = ${CAR_TOP}, PAD_MAX = ${PAD_MAX}, PAD_Y = ${JSON.stringify(PAD_Y)};
const ROD_Z = ${ROD_Z}, ROD_H = ${ROD_H}, ROD_MAX = ${ROD_MAX}, TOWER_H = ${TOWER_H};
const stage = document.querySelector(".iso-stage");
const svg = stage.querySelector("svg");
const q = (n) => svg.querySelector('[data-part="' + n + '"]');
const [carriage, padSyn, padAck, rodC, rodS, ptrC, ptrS, lampC, lampS] = ["carriage","padSyn","padAck","rodC","rodS","ptrC","ptrS","lampC","lampS"].map(q);
const readout = document.querySelector("[data-readout]");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const pointerAt = ${pointer.toString().replace(/k\.lineOnTop/g, "lineOnTop")};
const padSvg = ${paddleSvg.toString().replace(/k\./g, "")};
const rodSvg = ${rodSvg.toString().replace(/k\./g, "")};
const lampSvg = ${lampSvg.toString().replace(/k\./g, "")};
const S = (paths, style) => solidSvg(paths, style);
const NAMES = ["Em repouso", "1 · SYN", "2 · SYN + ACK", "3 · ACK"];
const PKT = [null, "SYN seq=100", "SYN+ACK seq=300 ack=101", "ACK seq=101 ack=301"];
const SHORT = [null, "SYN", "SYN+ACK", "ACK"];
const CLI = ["CLOSED", "SYN_SENT", "ESTABLISHED"], SRV = ["LISTEN", "SYN_RCVD", "ESTABLISHED"];
let p = 0, target = 0, link = 0, lamps = "", frame = 0, last = 0, clock = 0, touring = true, visible = false, idle = 0, shown = "";
const SPEED = 0.42;
const tourTarget = (t) => { const c = t % 15; return c < 1.2 ? 0 : c < 4 ? 1 : c < 5.4 ? 1 : c < 8 ? 2 : c < 9.4 ? 2 : c < 12 ? 3 : 3; };
function state() {
  const seg = Math.min(2, Math.floor(p - 1e-9)), f = clamp(p - Math.max(0, seg), 0, 1);
  const e = smooth(0, 1, f);
  const x = p <= 0 ? -TRAVEL : (seg % 2 === 0 ? -TRAVEL + 2 * TRAVEL * e : TRAVEL - 2 * TRAVEL * e);
  const up = p <= 0 ? 0 : smooth(0, 0.14, f) * (1 - smooth(0.86, 1, f));
  const syn = seg === 0 || seg === 1 ? up : 0, ack = seg === 1 || seg === 2 ? up : 0;
  const cli = smooth(0.12, 0.3, p) + smooth(2.1, 2.3, p);
  const srv = smooth(0.92, 1.0, p) + smooth(2.92, 3.0, p);
  return { x, syn, ack, cli, srv, seg: p <= 0.001 ? 0 : p >= 2.999 ? 3 : seg + 1 };
}
function draw(dt) {
  const s = state();
  carriage.setAttribute("transform", translateAlong(P, [s.x, 0, 0]));
  const a = padSyn.dataset.h, b = padAck.dataset.h;
  const hs = (s.syn * PAD_MAX).toFixed(1), ha = (s.ack * PAD_MAX).toFixed(1);
  if (a !== hs) { padSyn.dataset.h = hs; padSyn.innerHTML = padSvg(PAD_Y[0], +hs); }
  if (b !== ha) { padAck.dataset.h = ha; padAck.innerHTML = padSvg(PAD_Y[1], +ha); }
  ptrC.setAttribute("d", pointerAt(TC, s.cli)); ptrS.setAttribute("d", pointerAt(TS, s.srv));
  const want = p >= 2.999 ? 1 : 0;
  link += (want - link) * (1 - Math.exp(-dt / 0.45)); if (Math.abs(want - link) < 0.002) link = want;
  const len = (smooth(0, 1, link) * ROD_MAX).toFixed(1);
  if (rodC.dataset.l !== len) { rodC.dataset.l = len; rodC.innerHTML = rodSvg(-1, +len); rodS.innerHTML = rodSvg(1, +len); }
  const on = (s.cli > 1.95 ? "c" : "") + (s.srv > 1.95 ? "s" : "");
  if (on !== lamps) { lamps = on; lampC.innerHTML = lampSvg(TC, on.includes("c")); lampS.innerHTML = lampSvg(TS, on.includes("s")); }
  const ci = Math.round(s.cli), si = Math.round(s.srv);
  const text = (s.seg === 0 && link < 0.5 ? "repouso" : s.seg + "/3 " + SHORT[Math.max(1, s.seg)]) + " · " + CLI[ci] + " · " + SRV[si];
  if (text !== shown) { shown = text; readout.textContent = text; stage.setAttribute("aria-valuenow", String(s.seg)); stage.setAttribute("aria-valuetext", text); }
}
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60; last = now;
  const calm = still.matches;
  if (touring) { clock += dt; target = tourTarget(clock); }
  if (calm) p = target; else { const d = target - p, st = SPEED * dt; p = Math.abs(d) <= st ? target : p + Math.sign(d) * st; }
  if (touring && target === 0 && p > 0) p = Math.max(0, p - 3 * dt);   // volta ao início sem esperar
  draw(dt);
  const settled = !touring && p === target && link === (p >= 2.999 ? 1 : 0);
  frame = visible && !settled ? requestAnimationFrame(tick) : 0;
}
const run = () => { if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
const steer = (n) => { touring = false; target = clamp(n, 0, 3); clearTimeout(idle); idle = setTimeout(() => { touring = !still.matches; clock = 0; run(); }, 14000); run(); };
new IntersectionObserver((e) => { visible = e[e.length - 1].isIntersecting; if (visible) run(); }, { rootMargin: "120px 0px" }).observe(stage);
if (still.matches) touring = false;
stage.addEventListener("click", () => steer(Math.floor(p + 1e-6) >= 3 ? 0 : Math.floor(p + 1e-6) + 1));
stage.addEventListener("keydown", (e) => {
  const cur = Math.round(target);
  if (e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === " " || e.key === "Enter") { e.preventDefault(); steer(Math.min(3, cur + 1)); }
  else if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); steer(Math.max(0, cur - 1)); }
  else if (e.key === "Home") { e.preventDefault(); steer(0); } else if (e.key === "End") { e.preventDefault(); steer(3); }
});
draw(0);
`;

const body = k.plateHtml({
  fig: "Fig 1",
  title: "Handshake de três vias do TCP",
  hint: "Clique para avançar",
  readout: "repouso · CLOSED · LISTEN",
  keys: [
    { mark: "lit", label: "O pacote e os ponteiros de estado: o que muda a cada passo" },
    { mark: "raised", label: "Bandeiras SYN e ACK levantadas no carrinho" },
  ],
  caption: "No readout: passo, bandeiras, estado do cliente e do servidor. O cliente manda SYN (seq=100). O servidor responde SYN+ACK (seq=300, ack=101). O cliente fecha com ACK (seq=101, ack=301). Só então os dois tambores marcam ESTABLISHED e as hastes se encontram.",
  body: `<div class="iso-stage" tabindex="0" role="slider" aria-label="Handshake TCP: setas avançam e voltam os passos" aria-valuemin="0" aria-valuemax="3" aria-valuenow="0">${svg}</div>`,
});
const name = theme === "light" ? "handshake-tcp-light.html" : "handshake-tcp.html";
writeFileSync(join(HERE, name), k.pageHtml({ title: "Handshake de três vias do TCP", theme, body, script: kitScript() + live }));
console.log("escreveu", name);
