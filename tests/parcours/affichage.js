/* Sept catégories, dix joueurs, joueur seul, tailles d'écran et contrastes. */
const { parcours, TELEPHONE } = require("../outils/navigateur.js");

/* texte le moins contrasté de la page, hors boutons inactifs */
function plusFaible() {
  const nombres = c => { const v = c.match(/[\d.]+/g).map(Number); return /^color\(/.test(c) ? [...v.slice(0, 3).map(x => x * 255), v[3] ?? 1] : [v[0], v[1], v[2], v[3] ?? 1] };
  const sur = (a, b) => [0, 1, 2].map(i => a[i] * a[3] + b[i] * (1 - a[3])).concat(1);
  const clarte = c => { const v = c.slice(0, 3).map(x => (x /= 255) <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2] };
  const fond = e => { const pile = []; for (; e; e = e.parentElement) pile.unshift(nombres(getComputedStyle(e).backgroundColor)); return pile.reduce((b, a) => sur(a, b), [255, 255, 255, 1]) };
  return [...document.querySelectorAll("body *")]
    .filter(e => e.offsetParent && !e.disabled && !e.closest("svg,script,dialog:not([open])") && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()))
    .map(e => { const f = fond(e), a = clarte(sur(nombres(getComputedStyle(e).color), f)), b = clarte(f); return [(Math.max(a, b) + .05) / (Math.min(a, b) + .05), e.textContent.slice(0, 25)] })
    .sort((a, b) => a[0] - b[0])[0];
}

parcours(async ({ controle, attendre, salon, visible, actif, appuyer, toucher, pret, connecter }) => {
  const noms = ["Léa", "Papa", "Mamie", "Tom", "Julie", "Hugo", "Tata Anne", "Papi", "Zoé", "Les cousins ok"];
  const s = await salon({ mj: true, noms, intro: true, dec: true, themes: ["ch", "fi", "da", "di", "no"] }), m = await connecter(s);
  const lisible = async (page, ecran) => { const [r, texte] = await page.evaluate(plusFaible); controle(`contraste, ${ecran} : au moins 4,5`, r >= 4.5, [r.toFixed(2), texte]) };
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
      for (const th of THEMES) for (const pal of intro ? [0, 1, 2] : [0]) {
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
