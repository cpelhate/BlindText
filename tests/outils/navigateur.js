/* Socle des parcours : un salon et des téléphones simulés dans Chrome, reliés au faux service. */
const { chromium } = require("playwright-core");
const fs = require("node:fs"), path = require("node:path");
const RACINE = process.env.RACINE || path.resolve(__dirname, "../..");
const QR = fs.readFileSync(path.join(__dirname, "../node_modules/qrcode-generator/dist/qrcode.js"), "utf8");
const TELEPHONE = { width: 375, height: 812 }, SALON = { width: 1366, height: 768 };

async function attendre(condition, ms = 6000) {
  const debut = Date.now();
  while (Date.now() - debut < ms) {
    try { const v = await condition(); if (v) return v } catch {}
    await new Promise(r => setTimeout(r, 40));
  }
  return false;
}

async function parcours(scenario) {
  const service = require("./faux-service.js")(RACINE);
  await new Promise(r => service.srv.listen(0, r));
  const url = "http://localhost:" + service.srv.address().port;
  const navigateur = await chromium.launch({ channel: "chrome" });
  const erreurs = [];
  let reussis = 0, rates = 0;
  const controle = (nom, vrai, detail) => { vrai ? reussis++ : rates++; console.log((vrai ? "ok    " : "ÉCHEC ") + nom + (vrai || detail === undefined ? "" : " " + JSON.stringify(detail))) };

  /* chaque appareil a son propre stockage ; les bibliothèques en ligne sont remplacées, donc leurs empreintes aussi */
  async function ouvrir(chemin, taille, date) {
    const contexte = await navigateur.newContext({ viewport: taille });
    await contexte.route(/cdn\.jsdelivr/, r => r.fulfill({ contentType: "text/javascript", headers: { "access-control-allow-origin": "*" }, body: /qrcode/.test(r.request().url()) ? QR : service.lib }));
    await contexte.addInitScript(() => Object.defineProperty(HTMLScriptElement.prototype, "integrity", { set() {}, get() { return "" } }));
    await contexte.route(/(maitre|buzzer)\.html/, async r => { const x = await r.fetch(); await r.fulfill({ response: x, body: (await x.text()).replace(/ integrity="[^"]+"/g, "") }) });
    const page = await contexte.newPage();
    if (date) await page.clock.setFixedTime(new Date(date + "T12:00:00"));
    page.on("pageerror", e => erreurs.push(e.message));
    await page.goto(url + chemin);
    return page;
  }
  /* extraits fabriqués : aucun appel à Apple ni à Deezer */
  async function salon(reglages = {}) {
    const p = await ouvrir("/index.html", SALON);
    await p.evaluate(() => { for (const id in CH) cache[id] = { r: { url: location.origin + "/son.wav", titre: "t", artiste: "Interprète " + id }, ref: CH[id].ref, fin: Date.now() + 9e8 }; ecrire("bt2-cache", cache) });
    await p.evaluate(c => localStorage.setItem("bt2-cfg", JSON.stringify(c)), { noms: ["Léa", "Papa"], nb: 10, themes: ["ch"], ambiance: "noel", ...reglages });
    await p.reload();
    return p;
  }
  const invitation = s => attendre(() => s.evaluate(() => mj && mj.invite && mj.invite.code));
  const maitre = async code => ouvrir("/maitre.html#" + code, TELEPHONE);
  const buzzer = async code => ouvrir("/buzzer.html#" + code, TELEPHONE);
  const info = t => t.$eval("#info", e => e.textContent);
  const visible = (t, id) => t.$eval("#" + id, e => e.offsetParent !== null);
  const actif = (t, id) => t.$eval("#" + id, e => e.offsetParent !== null && !e.disabled);
  /* le téléphone ignore deux appuis à moins d'une demi-seconde */
  async function appuyer(t, id) {
    if (!await attendre(() => actif(t, id))) throw Error("bouton absent : " + id + ", écran : " + await info(t));
    await t.waitForTimeout(520);
    await t.click("#" + id);
  }
  async function toucher(t, zone, texte) { await t.waitForTimeout(520); await t.locator(`#${zone} button`, { hasText: texte }).first().click({ timeout: 4000 }).catch(async e => { throw Error(`bouton absent : ${texte}, écran : ${await info(t)}, liste : ${await boutons(t, zone)}. ${e.message}`) }) }
  const boutons = (t, zone) => t.$$eval(`#${zone} button`, l => l.map(b => b.textContent).join());
  /* chanson lancée au salon et affichée au téléphone */
  const pret = (s, t) => attendre(async () => await s.evaluate(() => !!G.ch && !G.vu && !son.paused) && await t.$eval("#titre", e => e.textContent) === await s.evaluate(() => CH[G.ch].a) && await info(t) === "Musique en cours");
  const connecter = async s => { const t = await maitre(await invitation(s)); await attendre(async () => /menez/.test(await info(t))); return t };
  const memesScores = (s, t) => attendre(async () => await s.evaluate(() => G.j.map(j => j.s).join()) === await t.evaluate(() => partie.joueurs.map(j => j.s).join()));

  let code = 0;
  try {
    await scenario({ url, ouvrir, service, controle, attendre, salon, invitation, maitre, buzzer, info, visible, actif, appuyer, toucher, boutons, pret, connecter, memesScores });
    controle("aucune erreur de page", !erreurs.length, erreurs);
  } catch (e) { code = 1; console.log("ARRÊT " + e.stack, erreurs) }
  console.log(`${reussis} contrôles réussis, ${rates} en échec`);
  await navigateur.close();
  process.exit(code || rates ? 1 : 0);
}
module.exports = { parcours, attendre, TELEPHONE, SALON };
