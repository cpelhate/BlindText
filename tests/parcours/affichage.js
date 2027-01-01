/* Sept catégories, dix joueurs, joueur seul, tailles d'écran et contrastes. */
const { parcours, TELEPHONE } = require("../outils/navigateur.js");
const plusFaible = require("../outils/contraste.js");

parcours(async ({ controle, attendre, salon, visible, actif, appuyer, toucher, pret, connecter }) => {
  /* un mot occupe une seule ligne et ne sort pas de son bouton */
  const six = await salon({ noms: ["Léa", "Papa", "Mamie", "Tom", "Julie", "Hugo"], dec: true });
  await six.click("#go"); await attendre(() => six.evaluate(() => !!G.ch)); await six.evaluate(() => document.fonts.ready);
  const coupes = await six.evaluate(() => [...[...document.querySelectorAll(".joueur .nom")].filter(e => e.scrollWidth > e.clientWidth), ...[...document.querySelectorAll(".pts button")].filter(b => { const r = document.createRange(); r.selectNodeContents(b); return !/\s/.test(b.textContent) && (r.getClientRects().length > 1 || r.getBoundingClientRect().width > b.clientWidth) })].map(e => e.textContent));
  controle("six joueurs avec la décennie : prénoms et boutons entiers", !coupes.length, coupes);

  const noms = ["Léa", "Papa", "Mamie", "Tom", "Julie", "Hugo", "Tata Anne", "Papi", "Zoé", "Les cousins ok"];
  const s = await salon({ mj: true, noms, intro: true, dec: true, themes: ["ch", "fi", "da", "di", "no"] }), m = await connecter(s);
  const lisible = async (page, ecran) => { const [r, texte] = await page.evaluate(plusFaible); controle(`contraste, ${ecran} : au moins 4,5`, r >= 4.5, [r.toFixed(2), texte]) };
  const large = [], taille = s.viewportSize();
  await s.evaluate(() => { cfg.themes = THEMES.map(t => t.id); disques() });
  for (const width of [320, 390, 480, 600, 768, 820, 1024, 1366]) { await s.setViewportSize({ width, height: 844 }); if (await s.evaluate(() => document.documentElement.scrollWidth > innerWidth)) large.push(width) }
  controle("tous les disques choisis : l'accueil ne déborde pas, de 320 à 1366 px", !large.length, large);
  await s.setViewportSize(taille); await s.evaluate(t => { cfg.themes = t; disques() }, ["ch", "fi", "da", "di", "no"]);
  await lisible(s, "accueil"); await s.click("#go"); await pret(s, m); await lisible(s, "jeu"); await lisible(m, "téléphone");

  await m.setViewportSize({ width: 320, height: 568 });
  controle("petit téléphone : pas de débordement", await m.evaluate(() => document.documentElement.scrollWidth <= 320 && [...document.querySelectorAll("#noms button")].every(b => b.getBoundingClientRect().height >= 44)));
  await m.setViewportSize({ width: 375, height: 660 });
  /* toutes les chansons : le titre et l'interprète changent la hauteur de la page */
  const fiches = await s.evaluate(() => { const g = G, l = []; for (const id in CH) { G = { ...g, ch: id }; dessiner(); l.push(fiche()) } G = g; dessiner(); return l });
  /* seconde mesure en texte élargi : la police change d'un téléphone à l'autre */
  for (const [interprete, police] of [["Toto", ""], ["Un nom d'interprète vraiment très long & son orchestre symphonique", "Verdana"]]) {
    const caches = await m.evaluate(([fiches, interprete, police]) => {
      document.body.style.fontFamily = police; document.body.style.letterSpacing = police && ".06em";
      const avant = partie, caches = [];
      for (const f of fiches) {
        partie = { ...avant, ...f, credit: f.credit && "interprété par " + interprete }; dessiner();
        const r = $("suite").getBoundingClientRect();
        if (r.bottom > innerHeight || [...document.querySelectorAll("#noms button")].some(b => b.getBoundingClientRect().bottom > r.top)) caches.push(f.titre);
      }
      partie = avant; document.body.style.fontFamily = document.body.style.letterSpacing = ""; dessiner(); return caches;
    }, [fiches, interprete, police]);
    controle(`iPhone dans Safari, 10 prénoms, 570 titres, interprète de ${interprete.length} lettres${police && ", texte large"} : aucun prénom caché`, fiches.length === 570 && !caches.length, [caches.length, caches.slice(0, 5)]);
  }
  await m.setViewportSize(TELEPHONE);
  controle("salon en 1366 × 768 : rien ne se chevauche", await s.evaluate(() => { const r = q => document.querySelector(q).getBoundingClientRect(), j = r("#joueurs"), d = r("#boule"), a = r(".actions"); return j.bottom <= innerHeight + 1 && d.bottom <= j.top + 2 && a.bottom <= j.top + 2 && a.left >= d.right - 2 }));

  for (const dec of [false, true]) for (const intro of [false, true]) {
    const faux = await s.evaluate(([dec, intro]) => {
      Object.assign(cfg, { dec, intro }); const g = G, faux = [];
      for (const th of THEMES.filter(t => t.ch.length)) for (const pal of intro ? [0, 1, 2] : [0]) {
        const c = th.ch[0]; G = { ...g, ch: c.id, r: cache[c.id].r, vu: false, pal, j: g.j.map(j => ({ ...j, s: 0, p: [0, 0] })) }; dessiner();
        const l = parties(), salon = [...$("joueurs").children[3].querySelectorAll(".pts button")].map(b => b.textContent.replace(/ \+\d$/, "")).join();
        juge = 3; juger(l.map((_, i) => i));
        if (!G.vu || juge !== null || G.j[3].s !== l.reduce((a, p) => a + p.pts, 0) || salon !== l.map(p => p.nom).join()) faux.push([th.id, pal, G.j[3].s]);
      }
      G = g; return faux;
    }, [dec, intro]);
    controle(`7 catégories, décennie ${dec}, extrait court ${intro} : intitulés et points`, !faux.length, faux);
  }
  await s.evaluate(() => { cfg.dec = cfg.intro = true; dessiner() });
  await toucher(m, "noms", "Zoé"); await attendre(() => visible(m, "faux")); await lisible(m, "jugement"); await lisible(s, "jugement au salon");
  await appuyer(m, "faux"); await m.waitForTimeout(300); await lisible(m, "blocage"); await lisible(s, "blocage au salon");
  await appuyer(m, "suite"); await attendre(() => s.evaluate(() => G.vu)); await lisible(s, "réponse révélée");
  await appuyer(m, "corriger"); await lisible(m, "correction des points");
  await s.evaluate(() => { G.j.forEach((j, i) => j.s = 10 - i); finir() }); await lisible(s, "podium");
  await s.click("#voirliste"); await lisible(s, "chansons de la partie"); await s.click("#retourliste"); await s.click("#voirpalmares"); await lisible(s, "palmarès");
  await s.evaluate(() => { voir("verif"); $("vl").innerHTML = "<li><div><b>A</b><small>Trouvé</small></div><button>Écouter</button></li>" }); await lisible(s, "vérification");

  const seul = await salon({ mj: true, noms: ["Léa"] }), t = await connecter(seul), libre = () => t.$eval("#noms button", b => !b.disabled);
  await seul.click("#go"); await pret(seul, t); await toucher(t, "noms", "Léa"); await appuyer(t, "faux");
  controle("joueur seul : bloqué, musique en cours", await attendre(async () => !await libre() && await seul.evaluate(() => !son.paused)));
  await attendre(libre, 7000); await toucher(t, "noms", "Léa"); await toucher(t, "choix", "Titre"); await toucher(t, "choix", "Artiste"); await appuyer(t, "valider");
  controle("joueur seul : gagne après 5 secondes", await attendre(() => seul.evaluate(() => G.vu && G.j[0].s === 2)));
});
