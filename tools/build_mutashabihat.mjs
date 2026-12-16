// Builds mutashabihat.json: every pair of ayat that share a long phrase, where each one is (surah, ayah, page),
// how they differ (word-level diff of the plain text) and a category for the differentiation aid.
//   node tools/build_mutashabihat.mjs            (run from the project folder; reads mushaf.json)
// Matching, from each ayah's side: a shared run of at least 5 words, or of 60% of the ayah (never fewer than 3 words),
// or at least 6 words and 60% of the longer ayah in the same order with gaps (reordered or interleaved wording, e.g.
// al-Baqarah 58 and al-A'raf 161). Up to 8 counterparts are kept per ayah, best first.
import { readFileSync, writeFileSync } from "node:fs";

const j = JSON.parse(readFileSync("mushaf.json", "utf8"));
// rebuild per-ayah text and first page exactly as the app's loadQ does
const start = []; let g = 0; j.ac.forEach((n, i) => { start[i] = g; g += n; });
const Q = j.ac.map(n => [...Array(n)].map(() => ["", 0]));
let s = 0;
j.pages.forEach((ls, p) => ls.forEach(l => {
  if (typeof l === "string") return;
  for (const r of l) {
    while (s < 113 && start[s + 1] <= r[0]) s++;
    while (s > 0 && start[s] > r[0]) s--;
    const e = Q[s][r[0] - start[s]];
    e[0] = e[0] ? e[0] + " " + r[1] : r[1];
    if (!e[1]) e[1] = p;
  }
}));

// same normalization as the app's bare(): harakat and pause marks out, alef and ya forms unified
const bare = t => t.normalize("NFC").replace(/[ࡰ-ࢇٱآأإ]/g, "ا").replace(/\p{M}|ـ/gu, "")
  .replace(/ى/g, "ي").replace(/[^ء-ي\s]/g, "").split(/\s+/).filter(Boolean);

const B = [], wid = new Map(), post = [], ofs = [];
Q.forEach((su, i) => { ofs[i] = B.length; su.forEach((v, k) => {
  const w = bare(v[0]), id = w.map(x => { let d = wid.get(x); if (d === undefined) { d = wid.size; wid.set(x, d); post[d] = []; } return d; });
  const me = B.length; for (const d of new Set(id)) post[d].push(me);
  B.push({ n: i + 1, a: k + 1, p: v[1], w, id });
}); });

const CNT = new Uint16Array(B.length);
// longest common subsequence of words (order kept, gaps allowed): catches pairs whose shared words are reordered or interleaved
function lcsLen(a, b) { let prev = new Uint16Array(b.length + 1), cur = new Uint16Array(b.length + 1);
  for (let i = 1; i <= a.length; i++) { for (let k = 1; k <= b.length; k++) cur[k] = a[i - 1] === b[k - 1] ? prev[k - 1] + 1 : Math.max(prev[k], cur[k - 1]); [prev, cur] = [cur, prev]; }
  return prev[b.length]; }
// does this ayah count the other as its mutashabih? (from this ayah's side: a long shared phrase, or most of its words in order)
const qualifies = (L, M, run, lcs) => run >= 5 || run >= L * .6 || (lcs >= 6 && lcs >= Math.max(L, M) * .6);
function similar(mi) {
  const me = B[mi], ML = me.id.length, min = Math.max(3, Math.min(4, ML)), out = [];
  const touched = [], seen = new Set();
  for (const d of me.id) { if (seen.has(d)) continue; seen.add(d); for (const k of post[d]) if (CNT[k]++ === 0) touched.push(k); }
  const need = Math.min(2, seen.size);
  for (const k of touched) {
    const c = CNT[k]; CNT[k] = 0; if (k === mi || c < need || ML < min) continue;
    const ow = B[k].id, M = ow.length, R = new Uint16Array(M + 1); let best = 0;
    for (let i = 1; i <= ML; i++) { const x = me.id[i - 1]; for (let q = M; q >= 1; q--) { if (ow[q - 1] === x) { const v = R[q - 1] + 1; R[q] = v; if (v > best) best = v; } else R[q] = 0; } }
    // the subsequence test only for ayat that share at least half their distinct words
    const lcs = c >= 6 && c >= Math.max(ML, M) * .5 ? lcsLen(me.id, ow) : best;
    if (best < min && !(lcs >= 6)) continue;
    if (!qualifies(ML, M, best, lcs)) continue;
    out.push({ k, run: best, lcs, score: Math.max(best, lcs * .9) + Math.max(best, lcs) / Math.max(ML, M) });
  }
  return out.sort((x, y) => y.score - x.score).slice(0, 8);
}

// word-level LCS → hunks [aStart, aLen, bStart, bLen] of words that are not shared
function hunks(aw, bw) {
  const m = aw.length, n = bw.length, T = [...Array(m + 1)].map(() => new Uint16Array(n + 1));
  for (let i = m - 1; i >= 0; i--) for (let k = n - 1; k >= 0; k--) T[i][k] = aw[i] === bw[k] ? T[i + 1][k + 1] + 1 : Math.max(T[i + 1][k], T[i][k + 1]);
  const out = []; let i = 0, k = 0, cur = null;
  const flush = () => { if (cur) { out.push([cur[0], i - cur[0], cur[1], k - cur[1]]); cur = null; } };
  while (i < m || k < n) {
    if (i < m && k < n && aw[i] === bw[k]) { flush(); i++; k++; continue; }
    if (!cur) cur = [i, k];
    if (k >= n || (i < m && T[i + 1][k] >= T[i][k + 1])) i++; else k++;
  }
  flush(); return out;
}

const PRE = /^[وفبلك]/;
const prefixOnly = (x, y) => x !== y && (x.replace(PRE, "") === y || y.replace(PRE, "") === x || (PRE.test(x) && PRE.test(y) && x.slice(1) === y.slice(1)));
const sameBag = (a, b) => a.length === b.length && [...a].sort().join(" ") === [...b].sort().join(" ");

// kind of difference → category: c = السياق والمعنى (context & meaning), r = قاعدة ضبط (a rule to memorize),
// e = بداية ونهاية (opening & ending)
function classify(A, Bw) {
  const h = hunks(A.w, Bw.w);
  if (!h.length) return { kind: "same", cat: "c", h };
  if (sameBag(A.w, Bw.w)) return { kind: "order", cat: "r", h };
  if (h.every(([as, al, bs, bl]) => al === 1 && bl === 1 && prefixOnly(A.w[as], Bw.w[bs]))) return { kind: "prefix", cat: "r", h };
  const atEdge = ([as, al, bs, bl]) => (as === 0 && bs === 0) || (as + al === A.w.length && bs + bl === Bw.w.length);
  const shared = A.w.length - h.reduce((t, x) => t + x[1], 0);
  if (h.every(atEdge) && shared >= Math.min(A.w.length, Bw.w.length) * .5) return { kind: "edge", cat: "e", h };
  const oneSided = h.every(([, al, , bl]) => !al || !bl), big = Math.max(...h.map(x => Math.max(x[1], x[3])));
  // one or two small edits (or up to three single words) are what a memorizer turns into a rule
  if ((h.length <= 2 && big <= 3) || (h.length <= 3 && big <= 2)) return { kind: oneSided ? "extra" : "swap", cat: "r", h };
  return { kind: oneSided ? "extra" : "mixed", cat: "c", h };
}

const keep = new Map(); // "lo|hi" → pair; marks: 1 = ayah 1 counts it, 2 = ayah 2 counts it
for (let mi = 0; mi < B.length; mi++) {
  for (const o of similar(mi)) {
    const lo = Math.min(mi, o.k), hi = Math.max(mi, o.k), key = lo + "|" + hi, bit = mi === lo ? 1 : 2;
    const have = keep.get(key); if (have) { have[10] |= bit; continue; }
    const A = B[lo], Bo = B[hi], c = classify(A, Bo);
    keep.set(key, [A.n, A.a, A.p, Bo.n, Bo.a, Bo.p, c.cat, c.kind, o.run, c.h, bit]);
  }
}
const pairs = [...keep.values()].sort((x, y) => x[0] - y[0] || x[1] - y[1] || x[3] - y[3] || x[4] - y[4]);
const out = {
  v: 1,
  about: "Mutashabihat for وردك (Wardak): pairs of ayat sharing a long phrase, generated from mushaf.json (KFGQPC Hafs v3.0) by tools/build_mutashabihat.mjs.",
  fields: ["surah1", "ayah1", "page1", "surah2", "ayah2", "page2", "category", "kind", "sharedRun", "hunks", "marks"],
  categories: { c: "السياق والمعنى · Context & meaning", r: "قاعدة ضبط · Rule", e: "بداية ونهاية · Opening & ending" },
  kinds: {
    same: "identical wording", order: "same words, different order", prefix: "differ only in a joining letter (و ف ب ل ك)",
    edge: "same core, different opening or ending", extra: "one has words the other lacks", swap: "one or two words differ", mixed: "several words differ"
  },
  marks: "1: ayah 1 counts ayah 2 as its mutashabih, 2: the other way, 3: both (a short ayah inside a long one only marks the short one)",
  hunks: "word-level diff of the plain text: [startInAyah1, wordsInAyah1, startInAyah2, wordsInAyah2], counting words as the app's bare() splits them",
  pairs
};
const txt = JSON.stringify(out).replace(/\],\[(?=\d+,\d+,\d+,\d+,\d+,\d+,")/g, "],\n[");
writeFileSync("mutashabihat.json", txt);
const by = {}; for (const p of pairs) by[p[7]] = (by[p[7]] || 0) + 1;
const ids = new Set(); for (const p of pairs) { ids.add(p[0] + ":" + p[1]); ids.add(p[3] + ":" + p[4]); }
console.log("pairs", pairs.length, "ayat with a counterpart", ids.size, "bytes", txt.length, by);
