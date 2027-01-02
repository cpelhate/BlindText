/* Règles du jeu, choix des extraits, catalogue et droits des jetons, sans navigateur. */
const { test } = require("node:test"), assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm"), { createHash } = require("node:crypto");
const RACINE = process.env.RACINE || path.resolve(__dirname, "..");

/* page factice : les scripts du jeu s'y chargent dans l'ordre de index.html, sans rien afficher */
function charger() {
  const elements = {}, element = () => ({ hidden: false, textContent: "", children: [], style: { setProperty() {} }, classList: { toggle() {} }, addEventListener() {}, setAttribute() {}, pause() {} });
  const page = { console, setTimeout, clearTimeout, URL, navigator: { onLine: true }, location: { href: "http://localhost/" }, crypto: globalThis.crypto, requestAnimationFrame() {}, addEventListener() {}, scrollTo() {}, matchMedia: () => ({ matches: true }), localStorage: { getItem: () => null, setItem() {}, removeItem() {} }, document: { documentElement: element(), getElementById: i => elements[i] ??= element(), addEventListener() {} } };
  page.window = page.top = page;
  vm.createContext(page);
  const scripts = [...fs.readFileSync(path.join(RACINE, "index.html"), "utf8").matchAll(/<script src="(js\/[^"]+)"/g)].map(m => m[1]);
  assert.ok(scripts.length > 1);
  for (const f of scripts) { if (/verification|buzzers|maitre/.test(f)) break; vm.runInContext(fs.readFileSync(path.join(RACINE, f), "utf8"), page, { filename: f }) }
  /* ces fonctions vivent dans les scripts non chargés */
  vm.runInContext("function raconter(){}", page);
  return code => vm.runInContext(code, page);
}
const copie = v => JSON.parse(JSON.stringify(v));

test("catalogue : 626 titres complets, identifiants uniques", () => {
  const dans = charger(), l = copie(dans("THEMES.flatMap(t=>t.ch.map(c=>({id:c.id,d:c.d,a:c.a,st:c.st})))"));
  assert.equal(l.length, 626);
  assert.equal(new Set(l.map(c => c.id)).size, 626);
  const decennies = copie(dans("DECS.map(d=>d[0])"));
  for (const c of l) { assert.ok(decennies.includes(c.d), c.id); assert.ok(c.a && c.st, c.id) }
});

test("catalogue : 30 séries françaises, et un titre présent deux fois n'est proposé qu'une fois au quiz", () => {
  const dans = charger();
  assert.ok(dans("THEMES.find(t=>t.id==='sf').ch.length") >= 30);
  dans('cfg.noms=["Léa"];G={j:[],faits:[]}');
  const deux = copie(dans("THEMES.find(t=>t.id==='no').ch.filter(c=>c.a==='Petit Papa Noël').map(c=>c.id)"));
  assert.equal(deux.length, 2);
  for (const id of deux) for (let i = 0; i < 300; i++) assert.equal(new Set(copie(dans(`proposer(CH[${JSON.stringify(id)}])`))).size, 4);
});

test("années : aucun titre inconnu, 4 chiffres, même décennie que le catalogue", t => {
  const dans = charger(), l = copie(dans("Object.values(CH).filter(c=>c.th.id!=='nc').map(c=>({id:c.id,d:c.d,an:anDe(c)||0,dec:decade(anDe(c)||'')}))"));
  for (const c of l) if (c.an) { assert.ok(c.an > 1900 && c.an <= new Date().getFullYear(), c.id); assert.equal(c.dec, c.d, c.id + " " + c.an) }
  /* chaque ligne de js/annees.js sert à un titre du catalogue */
  const cle = "(c=>c.th.mode==='di'?c.b:c.th.mode?c.a:c.a+' | '+c.b)";
  assert.deepEqual(copie(dans(`Object.keys(ANNEES).flatMap(t=>{const s=new Set(THEMES.find(x=>x.id===t).ch.map(${cle}));return Object.keys(ANNEES[t]).filter(k=>!s.has(k))})`)), []);
  const sans = l.filter(c => !c.an).map(c => c.id);
  t.diagnostic(sans.length + " titres sans année : " + sans.join(" ; "));
  assert.ok(sans.length < 15, "trop de titres sans année");
});

test("versions : aucun titre inconnu, numéros valides et uniques", t => {
  const dans = charger();
  /* chaque ligne de js/versions.js sert à un titre du catalogue */
  const l = copie(dans('Object.entries(VERSIONS).flatMap(([t,s])=>s.trim().split("\\n").map(x=>[x.slice(0,x.indexOf(" ")),t+":"+x.slice(x.indexOf(" ")+1)]))'));
  assert.deepEqual(l.filter(([, id]) => !dans(`!!CH[${JSON.stringify(id)}]`)).map(x => x[1]), []);
  for (const [n, id] of l) assert.match(n, /^d?\d+$/, id);
  assert.equal(new Set(l.map(x => x[0])).size, l.length, "numéro en double");
  assert.equal(new Set(l.map(x => x[1])).size, l.length, "titre en double");
  const sans = copie(dans("THEMES.filter(t=>t.id!=='nc').flatMap(t=>t.ch).filter(c=>!c.ref).map(c=>c.id)"));
  t.diagnostic(sans.length + " titres sans version fixée : " + sans.join(" ; "));
  assert.ok(sans.length < 15, "trop de titres sans version fixée");
});

test("tirage : respecte catégories, décennies, titres retirés et déjà joués", () => {
  const dans = charger();
  dans('cfg.themes=["ch","fi"];cfg.decs=["80"]');
  const tout = copie(dans("composer([])"));
  assert.ok(tout.length > 20);
  assert.equal(new Set(tout).size, tout.length);
  assert.ok(tout.every(id => dans(`CH[${JSON.stringify(id)}].d==="80"&&["ch","fi"].includes(CH[${JSON.stringify(id)}].th.id)`)));
  const [joue, retire, ancien] = tout;
  dans(`exclus=[${JSON.stringify(retire)}];joues=[${JSON.stringify(ancien)}]`);
  const suite = copie(dans(`composer([${JSON.stringify(joue)}])`));
  assert.equal(suite.length, tout.length - 2);
  assert.ok(!suite.includes(joue) && !suite.includes(retire));
  assert.equal(suite.at(-1), ancien, "un titre d'une partie précédente passe en dernier");
});

test("points : extrait court 3, 2, 1 ; seconde réponse et décennie toujours 1", () => {
  const dans = charger();
  dans('cfg.noms=["Léa"];cfg.dec=true;G={ch:THEMES[0].ch[0].id,pal:0,j:[{nom:"Léa",p:[0,1]}]}');
  const lire = intro => [0, 1, 2].map(pal => { dans(`cfg.intro=${intro};G.pal=${pal}`); return copie(dans("parties().map(p=>p.pts)")) });
  assert.deepEqual(lire(true), [[3, 1, 1], [2, 1, 1], [1, 1, 1]]);
  assert.deepEqual(lire(false), [[1, 1, 1], [1, 1, 1], [1, 1, 1]]);
  assert.deepEqual(copie(dans("parties().map(p=>p.par)")), ["", "Léa", ""]);
  dans('cfg.decs=["80"]');
  assert.equal(dans("parties().length"), 2, "pas de bonus avec une seule décennie");
});

test("choix de l'extrait : l'original plutôt qu'une reprise", () => {
  const dans = charger(), c = 'Object.values(CH).find(c=>c.a==="Africa")';
  assert.ok(dans(c));
  const choisir = l => dans(`(r=>r&&r.album)(choisir(${c},${JSON.stringify(l.map(([titre, artiste, album], i) => ({ i, titre, artiste, album, url: "x" })))}))`);
  assert.equal(choisir([["Africa (Karaoke Version)", "Toto", "Karaoké"], ["Africa (Live)", "Toto", "Concert"], ["Africa", "Toto", "Toto IV"]]), "Toto IV");
  assert.equal(choisir([["Africa", "Un autre", "Reprise"], ["Rosanna", "Toto", "Toto IV"]]), null);
});

test("jetons : chacun n'ouvre que son canal", () => {
  process.env.ABLY_API_KEY = "app.cle:secret";
  const jeton = require(path.join(RACINE, "api/jeton.js"));
  const demander = query => { let corps; const res = { statusCode: 200, setHeader() {}, end: x => corps = x }; jeton({ query }, res); return res.statusCode === 200 ? JSON.parse(JSON.parse(Buffer.from(corps.split(".")[1], "base64url"))["x-ably-capability"]) : res.statusCode };
  const a = "a".repeat(32), tout = ["publish", "subscribe", "presence"], empreinte = createHash("sha256").update(a).digest("hex").slice(0, 32);
  assert.deepEqual(demander({ id: "x", code: "ABCDEF" }), { "bt:ABCDEF": tout });
  assert.deepEqual(demander({ id: "x", prive: a }), { ["mj:" + a]: tout });
  assert.deepEqual(demander({ id: "x", invite: a }), { ["mji:" + a]: ["publish"] }, "l'invité ne peut pas écouter");
  assert.deepEqual(demander({ id: "x", salon: a }), { ["mji:" + empreinte]: ["subscribe"] });
  for (const q of [{ id: "x" }, { code: "ABCDEF" }, { id: "x", prive: "abc" }, { id: "x", code: "mj:" + a }, { id: "x", code: "ABCDEF", prive: "*" }]) assert.equal(demander(q), 400, JSON.stringify(q));
});
