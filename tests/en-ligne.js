/* Après une mise en ligne : courte partie sur le site public, avec le vrai Ably et de vrais extraits. */
const { chromium } = require("playwright-core"), { attendre } = require("./outils/navigateur.js");
const SITE = process.env.SITE || "https://blindtext-eight.vercel.app";
(async () => {
  const navigateur = await chromium.launch({ channel: "chrome" }), erreurs = [];
  let rates = 0;
  const controle = (nom, vrai) => { if (!vrai) rates++; console.log((vrai ? "ok    " : "ÉCHEC ") + nom) };
  const ouvrir = async (url, viewport) => { const p = await (await navigateur.newContext({ viewport })).newPage(); p.on("pageerror", e => erreurs.push(e.message)); p.on("response", r => r.url().startsWith(SITE) && r.status() >= 400 && erreurs.push(r.status() + " " + new URL(r.url()).pathname)); await p.goto(url); return p };
  const telephone = { width: 375, height: 812 }, info = p => p.$eval("#info", e => e.textContent), actif = (p, id) => p.$eval("#" + id, e => e.offsetParent !== null && !e.disabled);
  const appuyer = async (p, id) => { if (!await attendre(() => actif(p, id), 12000)) throw Error(id + " absent : " + await info(p)); await p.waitForTimeout(520); await p.click("#" + id) };
  try {
    const s = await ouvrir(SITE, { width: 1366, height: 768 });
    await s.evaluate(() => localStorage.setItem("bt2-cfg", JSON.stringify({ noms: ["Léa", "Papa"], nb: 10, themes: ["ch"], mj: true, buzz: true })));
    await s.reload();
    const code = await attendre(() => s.evaluate(() => mj && mj.invite && mj.enligne && mj.invite.code), 12000);
    controle("salon relié", code);
    const m = await ouvrir(SITE + "/maitre.html#" + code, telephone);
    controle("maître du jeu connecté", await attendre(async () => /menez/.test(await info(m)), 12000));
    const j = await ouvrir(SITE + "/buzzer.html#" + await s.evaluate(() => bz.code), telephone);
    await j.click("#noms button:not(:disabled)");
    await s.click("#go");
    controle("musique réelle, bonne réponse au téléphone", await attendre(async () => await s.evaluate(() => son.currentTime > .3) && await m.$eval("#titre", e => e.textContent) === await s.evaluate(() => CH[G.ch].a), 15000));
    await attendre(() => actif(j, "buzz")); await j.click("#buzz");
    controle("buzz reçu, musique arrêtée", await attendre(async () => await info(m) === "Léa a buzzé !" && await s.evaluate(() => son.paused)));
    await appuyer(m, "faux");
    controle("faux : buzzer bloqué", await attendre(async () => /^Bloqué/.test(await j.$eval("#buzz", b => b.textContent))));
    controle("rouvert après 5 secondes", await attendre(() => actif(j, "buzz"), 9000));
    await j.click("#buzz"); await attendre(() => actif(m, "faux"));
    for (const b of await m.locator("#choix button").all()) await b.click();
    await appuyer(m, "valider");
    controle("tout trouvé : révélé, 2 points", await attendre(() => s.evaluate(() => G.vu && G.j[0].s === 2)));
    controle("joueur : canal privé refusé", await j.evaluate(c => client.channels.get("mj:" + c).attach().then(() => false, () => true), await s.evaluate(() => lire("bt2-mj").cle)));
    await appuyer(m, "suite");
    controle("chanson suivante", await attendre(() => s.evaluate(() => G.no === 2 && !!G.ch), 12000));
  } catch (e) { rates++; console.log("ARRÊT " + e.message) }
  controle("aucune erreur, aucun fichier manquant", !erreurs.length); if (erreurs.length) console.log(erreurs);
  await navigateur.close();
  process.exit(rates ? 1 : 0);
})();
