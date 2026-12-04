import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const U = 0, F = 1, E = 2;
let WORK = 0;
let LIM = 0;
const ML = 80, MK = 40;
const fwd = new Uint8Array((MK + 1) * (ML + 1));
const bwd = new Uint8Array((MK + 1) * (ML + 2));
const preE = new Int16Array(ML + 1);
const preF = new Int16Array(ML + 1);
const canE = new Uint8Array(ML);
const dif = new Int16Array(ML + 1);
const a = new Int8Array(ML), b = new Int8Array(ML);
const c = new Int8Array(ML), d = new Int8Array(ML);
function L(line, n, clue, out) {
const k = clue.length, W1 = n + 1, W2 = n + 2;
preE[0] = 0; preF[0] = 0;
for (let i = 0; i < n; i++) {
preE[i + 1] = preE[i] + (line[i] === E ? 1 : 0);
preF[i + 1] = preF[i] + (line[i] === F ? 1 : 0);
}
for (let i = 0; i <= n; i++) fwd[i] = preF[i] === 0 ? 1 : 0;
for (let j = 1; j <= k; j++) {
const len = clue[j - 1], base = j * W1, prev = (j - 1) * W1;
fwd[base] = 0;
for (let i = 1; i <= n; i++) {
let ok = 0;
if (fwd[base + i - 1] === 1 && line[i - 1] !== F) ok = 1;
else {
const s = i - len;
if (s >= 0 && preE[i] - preE[s] === 0) {
if (j === 1) ok = fwd[s] === 1 ? 1 : 0;
else if (s >= 1 && line[s - 1] !== F && fwd[prev + s - 1] === 1) ok = 1;
}
}
fwd[base + i] = ok;
}
}
if (fwd[k * W1 + n] !== 1) return false;
for (let i = 0; i <= n; i++) bwd[k * W2 + i] = preF[n] - preF[i] === 0 ? 1 : 0;
for (let j = k - 1; j >= 0; j--) {
const len = clue[j], base = j * W2, next = (j + 1) * W2;
bwd[base + n] = 0;
for (let i = n - 1; i >= 0; i--) {
let ok = 0;
if (line[i] !== F && bwd[base + i + 1] === 1) ok = 1;
else {
const e = i + len;
if (e <= n && preE[e] - preE[i] === 0) {
if (j === k - 1) ok = bwd[k * W2 + e] === 1 ? 1 : 0;
else if (e < n && line[e] !== F && bwd[next + e + 1] === 1) ok = 1;
}
}
bwd[base + i] = ok;
}
}
for (let c = 0; c < n; c++) canE[c] = 0;
for (let i = 0; i <= n; i++) dif[i] = 0;
for (let c = 0; c < n; c++) {
if (line[c] === F) continue;
for (let j = 0; j <= k; j++) {
if (fwd[j * W1 + c] === 1 && bwd[j * W2 + c + 1] === 1) { canE[c] = 1; break; }
}
}
for (let j = 0; j < k; j++) {
const len = clue[j];
for (let s = 0; s + len <= n; s++) {
if (preE[s + len] - preE[s] !== 0) continue;
let left;
if (j === 0) left = fwd[s] === 1;
else left = s >= 1 && line[s - 1] !== F && fwd[j * W1 + s - 1] === 1;
if (!left) continue;
const e = s + len;
let right;
if (j === k - 1) right = bwd[k * W2 + e] === 1;
else right = e < n && line[e] !== F && bwd[(j + 1) * W2 + e + 1] === 1;
if (!right) continue;
dif[s]++; dif[e]--;
}
}
let run = 0;
for (let c = 0; c < n; c++) {
run += dif[c];
const f = run > 0, e = canE[c] === 1;
if (!f && !e) return false;
out[c] = f && e ? U : f ? F : E;
}
return true;
}
function K(g, start, step, n, clue) {
let bi = 0, run = 0;
for (let i = 0; i < n; i++) {
if (g[start + i * step] === F) run++;
else if (run > 0) {
if (bi >= clue.length || clue[bi] !== run) return false;
bi++; run = 0;
}
}
if (run > 0) {
if (bi >= clue.length || clue[bi] !== run) return false;
bi++;
}
return bi === clue.length;
}
function V(q, g) {
const { W, H, rows, cols } = q;
for (let y = 0; y < H; y++) if (!K(g, y * W, 1, W, rows[y])) return false;
for (let x = 0; x < W; x++) if (!K(g, x, W, H, cols[x])) return false;
return true;
}
function G(g, q, dr, dc) {
const { W, H, rows, cols } = q;
const rD = dr || new Uint8Array(H).fill(1);
const cD = dc || new Uint8Array(W).fill(1);
for (;;) {
let changed = false;
for (let y = 0; y < H; y++) {
if (!rD[y]) continue;
rD[y] = 0;
let unk = 0;
for (let x = 0; x < W; x++) { const v = g[y * W + x]; a[x] = v; if (v === U) unk++; }
if (!unk) continue;
if (++WORK > LIM) return 0;
if (!L(a, W, rows[y], b)) return 2;
for (let x = 0; x < W; x++) {
if (b[x] !== a[x]) { g[y * W + x] = b[x]; cD[x] = 1; changed = true; }
}
}
for (let x = 0; x < W; x++) {
if (!cD[x]) continue;
cD[x] = 0;
let unk = 0;
for (let y = 0; y < H; y++) { const v = g[y * W + x]; c[y] = v; if (v === U) unk++; }
if (!unk) continue;
if (++WORK > LIM) return 0;
if (!L(c, H, cols[x], d)) return 2;
for (let y = 0; y < H; y++) {
if (d[y] !== c[y]) { g[y * W + x] = d[y]; rD[y] = 1; changed = true; }
}
}
if (!changed) break;
}
for (let i = 0; i < g.length; i++) if (g[i] === U) return 0;
return V(q, g) ? 1 : 2;
}
function T(g, q, cell, v) {
const h = g.slice();
h[cell] = v;
const dr = new Uint8Array(q.H), dc = new Uint8Array(q.W);
dr[(cell / q.W) | 0] = 1;
dc[cell % q.W] = 1;
return { g: h, st: G(h, q, dr, dc) };
}
function P(g, q) {
let st = G(g, q);
if (st !== 0) return st;
for (let moved = true; moved;) {
moved = false;
for (let cell = 0; cell < g.length; cell++) {
if (g[cell] !== U) continue;
const a = T(g, q, cell, F);
if (a.st === 1) { g.set(a.g); return 1; }
const b = T(g, q, cell, E);
if (b.st === 1) { g.set(b.g); return 1; }
if (WORK > LIM) return 0;
if (a.st === 2 && b.st === 2) return 2;
let changed = false;
if (a.st === 2) { g.set(b.g); changed = true; }
else if (b.st === 2) { g.set(a.g); changed = true; }
else {
for (let i = 0; i < g.length; i++) {
if (g[i] === U && a.g[i] !== U && a.g[i] === b.g[i]) { g[i] = a.g[i]; changed = true; }
}
if (changed) {
const s2 = G(g, q);
if (s2 !== 0) return s2;
}
}
if (changed) moved = true;
}
}
return 0;
}
function C(g, q) {
const { W, H } = q;
let best = -1, bn = 1e9;
for (let y = 0; y < H; y++) {
let n = 0, first = -1;
for (let x = 0; x < W; x++) {
if (g[y * W + x] === U) { n++; if (first < 0) first = y * W + x; }
}
if (n > 0 && n < bn) { bn = n; best = first; }
}
for (let x = 0; x < W; x++) {
let n = 0, first = -1;
for (let y = 0; y < H; y++) {
if (g[y * W + x] === U) { n++; if (first < 0) first = y * W + x; }
}
if (n > 0 && n < bn) { bn = n; best = first; }
}
return best;
}
function S(g, q, probing, depth) {
if (WORK > LIM) return null;
const st = probing && depth > 0 ? P(g, q) : G(g, q);
if (st === 1) return g;
if (st !== 0 || WORK > LIM || depth > 1000) return null;
const cell = C(g, q);
if (cell < 0) return null;
for (const v of [F, E]) {
const h = g.slice();
h[cell] = v;
const s = S(h, q, probing, depth + 1);
if (s) return s;
if (WORK > LIM) return null;
}
return null;
}
const A = 900000;
const B = 200000;
const D = 50000;
function O(q) {
const g = new Int8Array(q.W * q.H);
const big = q.W * q.H > 2500;
LIM = Math.min(A, WORK + (big ? D : B));
if (LIM <= WORK) return g;
const st = P(g, q);
if (st === 1) return g;
const s = S(g, q, !big, 0);
return s || g;
}
const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OD = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const Z = [];
for (const id of readdirSync(I).sort()) {
const lines = readFileSync(join(I, id, 'puzzle.txt'), 'utf8').split('\n');
const [W, H] = lines[0].trim().split(/\s+/).map(Number);
const rows = [], cols = [];
for (let y = 0; y < H; y++) {
const t = lines[1 + y].trim();
rows.push(t === '0' ? [] : t.split(/\s+/).map(Number));
}
for (let x = 0; x < W; x++) {
const t = lines[1 + H + x].trim();
cols.push(t === '0' ? [] : t.split(/\s+/).map(Number));
}
Z.push({ id, W, H, rows, cols });
}
Z.sort((a, b) => a.W * a.H - b.W * b.H || (a.id < b.id ? -1 : 1));
for (const q of Z) {
const g = O(q);
const out = [];
for (let y = 0; y < q.H; y++) {
let s = '';
for (let x = 0; x < q.W; x++) s += g[y * q.W + x] === F ? '#' : '.';
out.push(s);
}
mkdirSync(join(OD, q.id), { recursive: true });
writeFileSync(join(OD, q.id, 'solution.txt'), out.join('\n') + '\n');
}
