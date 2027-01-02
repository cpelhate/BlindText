/* Quiz : lisibilité et place à l'écran, avec 10 joueurs, le bonus décennie et tous les titres. CAPTURES=dossier garde des images. */
const { parcours, SALON } = require("../outils/navigateur.js");
const plusFaible = require("../outils/contraste.js");
parcours(async ({ controle, attendre, salon, buzzer, connecter }) => {
  const noms = ["Léa", "Papa", "Mamie", "Tom", "Julie", "Hugo", "Tata Anne", "Papi", "Zoé", "Les cousins ok"];
  const image = (p, n) => process.env.CAPTURES && p.screenshot({ path: process.env.CAPTURES + "/quiz-" + n + ".png" });
  const s = await salon({ quiz: true, dec: true, mj: true, noms }), m = await connecter(s);
  await s.evaluate(() => $("qr").close());
  const p = await buzzer(await attendre(() => s.evaluate(() => bz.enligne && bz.code)));
  await p.setViewportSize({ width: 375, height: 660 }); await p.locator("#noms button", { hasText: "Léa" }).waitFor(); await image(p, "prenoms");
  const faibles = [], lisible = async (page, ecran) => { const [r, t] = await page.evaluate(plusFaible); if (r < 4.5) faibles.push([ecran, r.toFixed(2), t]) };
  await lisible(p, "prénoms"); await p.locator("#noms button", { hasText: "Léa" }).click(); await attendre(() => s.evaluate(() => !!bz.pris["Léa"]));
  /* les neuf autres téléphones ne sont pas nécessaires pour mesurer */
  await s.evaluate(() => { quizPret = () => true }); await lisible(p, "attente");
  await s.click("#go"); await attendre(() => p.evaluate(() => !!partie.quiz.id)); await p.locator("#reps button").nth(1).click(); await attendre(() => s.evaluate(() => !!qz.reps["Léa"]));
  await attendre(async () => /décennie/.test(await p.$eval("#info", e => e.textContent)));
  await lisible(p, "question"); await lisible(m, "maître du jeu"); await image(p, "joueur"); await image(m, "maitre");
  for (const a of ["annee", "noel", "anniv", "ete"]) { await s.evaluate(a => { cfg.ambiance = a; habiller(cfg) }, a); await lisible(s, "salon " + a); if (a === "annee") await image(s, "salon") }

  /* tous les titres, question puis révélation, avec la police du système puis en texte élargi */
  const fiches = await s.evaluate(() => { const g = G, l = []; for (const id in CH) { G = { ...g, ch: id }; G.qcm = proposer(CH[id]); const q = etatQuiz(); l.push(q); G.vu = true; G.rep = { "Léa": [0, 0] }; l.push(etatQuiz()) } G = g; return l });
  const cache = police => p.evaluate(([fiches, police]) => {
    document.body.style.fontFamily = police; document.body.style.letterSpacing = police && ".04em"; const g = partie, hors = [];
    for (const q of fiches) { partie = { ...g, quiz: q }; dessiner(); if ([...document.querySelectorAll("#reps button,#decs button,#changer")].some(b => b.getBoundingClientRect().bottom > innerHeight || b.scrollWidth > b.clientWidth + 1)) hors.push(q.choix.join(" / ")) }
    partie = g; document.body.style.fontFamily = document.body.style.letterSpacing = ""; dessiner(); return hors }, [fiches, police]);
  for (const police of ["", "Verdana"]) { const l = await cache(police); controle(`joueur, 375 × 660, 610 titres${police && ", texte large"} : tout tient sans défiler`, !l.length, [l.length, l.slice(0, 2)]) }

  /* au salon : rien ne doit passer sous les joueurs ni sortir de l'écran */
  const deborde = () => s.evaluate(() => { const g = G, z = qz, hors = []; for (const id in CH) for (const vu of [false, true]) { G = { ...g, ch: id, vu, rep: {} }; G.qcm = proposer(CH[id]); dessiner();
    const bas = $("suite").parentElement.getBoundingClientRect().bottom, haut = document.querySelector(".rep").getBoundingClientRect().top; if (bas > $("joueurs").getBoundingClientRect().top || haut < $("ou").getBoundingClientRect().top || document.documentElement.scrollWidth > innerWidth || document.documentElement.scrollHeight > innerHeight + 1 && innerWidth > 820) hors.push([id, vu]) } G = g; dessiner(); return hors });
  for (const [width, height] of [[1366, 768], [1920, 1080], [1280, 720], [390, 844]]) { await s.setViewportSize({ width, height }); const l = await deborde(); controle(`salon, ${width} × ${height}, 10 joueurs, 610 titres : rien de caché`, !l.length, [l.length, l.slice(0, 2)]) }
  await s.setViewportSize(SALON); await s.click("#suite"); await attendre(() => p.evaluate(() => !!partie.quiz.vu));
  await lisible(p, "révélation"); await lisible(m, "maître du jeu, révélation"); await lisible(s, "salon, révélation"); await image(s, "salon-revele"); await image(p, "joueur-revele");
  controle("contraste d'au moins 4,5 sur tous les écrans du quiz", !faibles.length, faibles);
  await s.click("#categorie"); await image(s, "accueil");
});
