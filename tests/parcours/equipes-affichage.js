/* Équipes : 48 téléphones reliés en même temps, puis lisibilité et place à l'écran au maximum. CAPTURES=dossier garde des images. */
const { parcours, SALON } = require("../outils/navigateur.js");
const plusFaible = require("../outils/contraste.js");
parcours(async ({ url, controle, attendre, salon, buzzer, connecter }) => {
  const noms = ["Les Superhéros", "Les Champignon", "Maximum Wwwwww", "Les cousins ok", "Les Mamies-Pap", "Équipe Lumière"], prenoms = ["Maximilienne", "Marie-Charlott", "Jean-Christoph", "Alexandre", "Bartholomé", "Wwwwwwwwwwwwww", "Constantin", "Emmanuelle"];
  const image = (p, n) => process.env.CAPTURES && p.screenshot({ path: process.env.CAPTURES + "/equipes-" + n + ".png" });
  const s = await salon({ eq: true, noms, tailles: Object.fromEntries(noms.map(n => [n, 8])), quiz: true, dec: true, mj: true }), m = await connecter(s);
  await s.evaluate(() => { $("qr").close(); $("qrmj").close() }); const code = await attendre(() => s.evaluate(() => bz.enligne && bz.code));

  /* téléphones légers, sans navigateur : ils ne font que se connecter, rejoindre et recevoir */
  let etats = 0; const ouverts = [];
  const leger = async (nom, p, i) => {
    const jeton = await (await fetch(`${url}/api/jeton?code=${code}&id=t-${i}`)).text(), stop = new AbortController(); ouverts.push(stop);
    const flux = (await fetch(url + "/faux/flux?t=" + encodeURIComponent(jeton), { signal: stop.signal })).body.getReader(), lire = async () => { const { value } = await flux.read(); const t = Buffer.from(value).toString(); etats += t.split('"name":"etat"').length - 1; return t };
    const conn = /"conn":"(\w+)"/.exec(await lire())[1], op = q => fetch(url + "/faux/op", { method: "POST", body: JSON.stringify({ conn, ch: "bt:" + code, ...q }) });
    (async () => { try { for (;;) await lire() } catch {} })();
    await op({ op: "attach" }); await op({ op: "enter" }); await op({ op: "publish", name: "rejoindre", data: { nom, p } });
  };
  const p = await buzzer(code); await p.setViewportSize({ width: 375, height: 660 }); await p.fill("#p", prenoms[5]);
  const hors = [], faibles = [];
  const voir = async (page, ecran, defile) => {
    const [r, t] = await page.evaluate(plusFaible); if (r < 4.5) faibles.push([ecran, r.toFixed(2), t]);
    for (const police of ["", "Verdana"]) { await page.evaluate(f => document.body.style.fontFamily = f, police);
      const x = await page.evaluate(d => document.documentElement.scrollWidth > innerWidth ? "largeur" : !d && document.documentElement.scrollHeight > innerHeight + 1 ? "hauteur " + document.documentElement.scrollHeight : [...document.querySelectorAll("button:not(.theme)")].filter(b => b.offsetParent && (b.scrollWidth > b.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1 && b.clientHeight > 30)).map(b => b.outerHTML.slice(0, 80) + [b.scrollWidth, b.clientWidth, b.scrollHeight, b.clientHeight]).join(" | "), !!defile);
      if (x) { hors.push([ecran, police, x]); await image(page, "hors-" + ecran + police) } }
    await page.evaluate(() => document.body.style.fontFamily = ""); await image(page, ecran);
  };
  await voir(p, "prenom"); await p.click("#prenom button"); await p.locator("#noms button", { hasText: noms[2] }).click(); await attendre(() => p.evaluate(() => dedans()));
  const debut = Date.now(); let i = 0;
  await Promise.all(noms.flatMap((n, e) => prenoms.filter((_, k) => e !== 2 || k !== 5).map(x => leger(n, x, ++i))));
  controle("48 téléphones reliés, 8 par équipe", await attendre(() => s.evaluate(() => relies() === 48 && cfg.noms.every(n => membres(n).length === 8)), 10000), await s.evaluate(() => relies()));
  const duree = Date.now() - debut; await attendre(() => etats >= 47); await s.waitForTimeout(500);
  controle("arrivées regroupées en quelques envois (Ably : 50 messages par seconde)", etats > 0 && etats <= 47 * 20, etats / 47); console.log("      48 téléphones en", duree, "ms,", Math.round(etats / 47), "envois du salon");
  await leger(noms[0], "Neuvième", 99); await s.waitForTimeout(400);
  controle("neuvième téléphone refusé", await s.evaluate(() => membres(cfg.noms[0]).length) === 8);

  await s.waitForTimeout(300); await voir(s, "accueil", true);
  const plein = await buzzer(code); await plein.setViewportSize({ width: 375, height: 660 }); await plein.fill("#p", "Zoé"); await plein.click("#prenom button");
  controle("équipes complètes affichées et fermées", await attendre(() => plein.$$eval("#noms button", l => l.length === 6 && l.every(b => b.disabled && /complète/.test(b.textContent))))); await voir(plein, "choix");

  await s.click("#go"); await attendre(() => p.evaluate(() => !!partie.quiz.id)); await attendre(() => s.evaluate(() => qz.depuis)); await s.evaluate(() => son.pause());
  await attendre(async () => /en pause/.test(await p.$eval("#temps", e => e.textContent)));
  const long = x => x.evaluate(() => { const l = [...document.querySelectorAll("#reps button")]; l.forEach((b, i) => { b.textContent = "ABCD"[i] + ". " + "Everybody (Backstreet's Back) encore" }) });
  await long(p); await voir(p, "equipier");
  await s.evaluate(id => promouvoir(cfg.noms[2], id), await p.evaluate(() => moi.id)); await attendre(() => p.evaluate(() => capitaine())); await long(p); await voir(p, "capitaine");
  await p.click("#passer"); await voir(p, "passer"); await p.click("#autre");
  await voir(m, "maitre-quiz");
  /* au salon : tous les titres, sans rien de caché par les équipes */
  for (const [width, height] of [[1366, 768], [1920, 1080], [1280, 720]]) {
    await s.setViewportSize({ width, height });
    const l = await s.evaluate(() => { const g = G, z = qz, l = []; for (const id in CH) for (const vu of [false, true]) { G = { ...g, ch: id, vu, rep: {} }; G.qcm = proposer(CH[id]); dessiner(); if ($("suite").parentElement.getBoundingClientRect().bottom > $("joueurs").getBoundingClientRect().top || document.querySelector(".rep").getBoundingClientRect().top < $("ou").getBoundingClientRect().top || document.documentElement.scrollHeight > innerHeight + 1) l.push([id, vu]) } G = g; qz = z; dessiner(); return l });
    controle(`quiz au salon, ${width} × ${height}, 570 titres`, !l.length, [l.length, l.slice(0, 3)]);
  }
  await s.setViewportSize(SALON); await voir(s, "salon-quiz");

  controle("état du quiz à côté du score, sans le toucher", await s.$$eval(".joueur .etatq", l => l.length === 6 && l.every(e => ["Réfléchit", "A répondu"].every(t => { e.textContent = t; return e.scrollWidth <= e.clientWidth }))));
  controle("noms des six équipes en entier", await s.$$eval(".joueur .nom", l => l.length === 6 && l.every(e => /Www/.test(e.textContent) || e.scrollWidth <= e.clientWidth)));

  /* buzzers, avec le bonus décennie : c'est le cas le plus serré */
  await s.click("#categorie"); await s.click('#regles [data-k="buzz"]'); await s.evaluate(() => $("qr").close()); await s.click("#reprendre"); await attendre(() => p.evaluate(() => partie.ouvert)); await voir(p, "buzz");
  await p.click("#buzz"); await attendre(() => s.evaluate(() => !!bz.gagnant)); await attendre(() => p.evaluate(() => !!partie.gagnant)); await voir(p, "moi");
  await p.evaluate(() => { partie.quiId = "x"; partie.gagnant = partie.noms[0]; dessiner() }); await voir(p, "rival");
  await attendre(() => m.evaluate(() => !!partie.juge)); await voir(m, "maitre-buzz"); await voir(s, "salon-buzz");
  for (const [width, height] of [[1366, 768], [1920, 1080], [1280, 720]]) {
    await s.setViewportSize({ width, height });
    const l = await s.evaluate(() => { const g = G, l = []; for (const id in CH) for (const vu of [false, true]) { G = { ...g, ch: id, vu }; dessiner(); if ($("suite").parentElement.getBoundingClientRect().bottom > $("joueurs").getBoundingClientRect().top || document.querySelector(".rep").getBoundingClientRect().top < $("ou").getBoundingClientRect().top || document.documentElement.scrollHeight > innerHeight + 1) l.push([id, vu]) } G = g; dessiner(); return l });
    controle(`buzzers au salon, ${width} × ${height}, 570 titres`, !l.length, [l.length, l.slice(0, 3)]);
  }
  await s.setViewportSize(SALON); await s.evaluate(() => { G.j.forEach((j, i) => j.s = 12 - i); finir() }); await voir(s, "podium");
  controle("rien ne déborde", !hors.length, hors); controle("contraste d'au moins 4,5", !faibles.length, faibles);
  ouverts.forEach(x => x.abort());
});
