/* Coup de pouce : compte à rebours, déclenchement, avance, annulation, points, reprise, secret de la réponse, affichage. CAPTURES=dossier garde des images. */
const { parcours, SALON, TELEPHONE } = require("../outils/navigateur.js");
const plusFaible = require("../outils/contraste.js");
parcours(async ({ controle, attendre, salon, buzzer, info, appuyer, toucher, connecter, visible, actif, memesScores, service }) => {
  const texte = (p, id) => p.$eval("#" + id, e => e.textContent);
  const joindre = async (s, nom) => { const p = await buzzer(await attendre(() => s.evaluate(() => bz && bz.enligne && bz.code))); await p.locator("#noms button:not(:disabled)", { hasText: nom }).click(); await attendre(() => s.evaluate(n => !!bz.pris[n], nom)); return p };
  const chanson = s => attendre(() => s.evaluate(() => !!G && !!G.ch && !G.vu && !G.pouce && !son.paused && son.currentTime > 0), 9000);
  const avancer = (s, ms) => s.evaluate(ms => { ecoule = ms }, ms);
  const ouvert = (s, ...l) => attendre(async () => { for (const p of l) if (!await p.evaluate(() => !!partie.quiz && !!partie.quiz.id && !document.querySelector("#reps button").disabled)) return false; return s.evaluate(() => G.pouce === "ouvert" && !!qz && qz.ouverte) }, 8000);
  const bonne = s => s.evaluate(() => [G.qcm.indexOf(CH[G.ch].a), decsQuiz().findIndex(d => d[0] === CH[G.ch].d)]);
  const choisir = (p, i, zone = "reps") => p.locator(`#${zone} button`).nth(i).click();
  const etats = s => s.$$eval(".etatq", l => l.map(e => e.textContent).join());
  const scores = s => s.evaluate(() => G.j.map(j => j.s).join());
  const suivante = async s => { await s.evaluate(() => { if (!G.vu) $("suite").click(); $("suite").click() }); return chanson(s) };

  /* un second salon attend vraiment 30 secondes, pendant les autres contrôles */
  const lent = await salon({ pouce: true }); const telLent = await joindre(lent, "Léa"); await lent.click("#go"); await chanson(lent);
  await lent.evaluate(() => { window.duree30 = null; const d = Date.now() - son.currentTime * 1000, i = setInterval(() => { if (G.pouce) { duree30 = Date.now() - d; clearInterval(i) } }, 20) });

  const s = await salon({ mj: true, noms: ["Léa", "Papa", "Mamie"], quiz: true });
  const presse = () => s.$$eval("#regles button", l => l.filter(b => b.getAttribute("aria-pressed") === "true").map(b => b.dataset.k).join());
  const regle = k => s.evaluate(k => { $("qr").close(); $("regles").querySelector(`[data-k="${k}"]`).click(); $("qr").close() }, k);
  await regle("pouce"); const a = await presse(); await regle("buzz"); const b = await presse(); await regle("intro"); const c = await presse(); await regle("pouce"); const d = await presse(); await regle("quiz"); const e = await presse(); await regle("buzz"); await regle("pouce");
  controle("règles : exclut quiz et extrait court, accepte les buzzers", [a, b, c, d, e, await presse()].join("/") === "pouce/buzz,pouce/intro,buzz/buzz,pouce/quiz/buzz,pouce", [a, b, c, d, e, await presse()]);
  const m = await connecter(s), lea = await joindre(s, "Léa"), papa = await joindre(s, "Papa");
  await s.click("#go"); await chanson(s);
  controle("départ sans le téléphone de Mamie, buzzers ouverts", await attendre(async () => await actif(lea, "buzz") && !await visible(lea, "quiz") && await visible(s, "pouces") && await texte(s, "attente") === ""));
  controle("maître du jeu : compte et deux boutons", await attendre(async () => /^Musique en cours, coup de pouce dans \d+ s$/.test(await info(m)) && await actif(m, "pouce") && await actif(m, "sanspouce")), await info(m));
  await avancer(s, 18000); controle("les 15 dernières secondes s'affichent au salon", await attendre(async () => /^Coup de pouce dans 1[12] secondes$/.test(await texte(s, "attente"))), await texte(s, "attente"));

  /* pause et buzz arrêtent le compte */
  await s.click("#play"); await attendre(() => s.evaluate(() => son.paused)); await s.waitForTimeout(250); let t = await s.evaluate(() => ecoule); await s.waitForTimeout(700); const pause = await s.evaluate(() => ecoule) === t; await s.click("#play"); await chanson(s);
  await attendre(() => actif(lea, "buzz")); await lea.click("#buzz"); await attendre(() => s.evaluate(() => juge === 0)); await s.evaluate(() => { ecoule = 40000 }); await s.waitForTimeout(700);
  controle("pause et buzz : le compte s'arrête", pause && await s.evaluate(() => ecoule === 40000 && !G.pouce && $("pouce").disabled) && !await visible(m, "pouces"));
  await avancer(s, 29000); await appuyer(m, "faux"); controle("Léa se trompe : bloquée, la musique repart", await attendre(() => s.evaluate(() => !son.paused && reste("Léa") > 0)));
  controle("à 30 secondes : quatre réponses, buzzers fermés", await ouvert(s, lea, papa) && !await visible(lea, "buzz") && await s.evaluate(() => !bz.ouvert && $("pouces").hidden) && await texte(s, "titre") === "Coup de pouce !" && /^Quel est ce titre \? \d+ secondes$/.test(await texte(s, "temps")) && await texte(lea, "q") === "Coup de pouce ! Quel est ce titre ?", [await texte(s, "titre"), await texte(s, "temps")]);
  controle("l'extrait repart du début", await s.evaluate(() => son.currentTime < 3 && !son.paused));
  await s.evaluate(() => recu({ name: "buzz", clientId: bz.pris["Papa"], data: { manche: bz.manche } })); controle("buzz arrivé trop tard : ignoré", await s.evaluate(() => !son.paused && !bz.gagnant && juge === null));
  let [bon] = await bonne(s); await choisir(lea, bon); await choisir(papa, bon);
  controle("suivi : joueur sans téléphone signalé", await attendre(async () => await etats(s) === "A répondu,A répondu,Sans téléphone" && await texte(m, "trouve") === "A répondu : Léa, Papa. Sans téléphone : Mamie." && /^Coup de pouce\. Tout le monde a répondu/.test(await info(m))), [await etats(s), await texte(m, "trouve"), await info(m)]);
  controle("maître du jeu : ni prénoms ni annulation", !await visible(m, "noms") && !await visible(m, "pouces") && await texte(m, "suite") === "Révéler maintenant");
  const avant = service.journal.filter(x => x.ch && x.ch.startsWith("bt:") && x.name === "etat");
  controle("aucun message aux joueurs ne trahit la réponse", avant.length > 5 && avant.every(x => !x.data.quiz || !x.data.quiz.vu && !("bon" in x.data.quiz)));
  await appuyer(m, "suite"); controle("deux gagnants à 1 point", await attendre(async () => await scores(s) === "1,1,0") && await etats(s) === "+1,+1,Sans téléphone" && await attendre(async () => await info(lea) === "Bravo, 1 point !"), [await scores(s), await etats(s)]);
  await s.click('#joueurs [data-i="2"][data-d="1"]'); controle("point donné à la main à Mamie", await memesScores(s, m) && await scores(s) === "1,1,1");

  /* chanson suivante : retour aux buzzers, puis les cas sans coup de pouce */
  await appuyer(m, "suite"); await chanson(s); controle("chanson suivante : buzzers de retour, compte à zéro", await attendre(async () => await actif(papa, "buzz") && !await visible(papa, "quiz")) && await s.evaluate(() => ecoule < 5000 && !G.pouce && $("qcm").hidden));
  await s.click('#joueurs [data-i="0"][data-p="1"]'); await avancer(s, 40000); await s.waitForTimeout(600); const trouve = await s.evaluate(() => !G.pouce && $("pouces").hidden); await avancer(s, 28000); await s.click('#joueurs [data-i="0"][data-p="1"]');
  controle("artiste trouvé : pas de coup de pouce ; point retiré : le compte reprend", trouve && await ouvert(s, lea));
  await suivante(s); await attendre(() => actif(m, "sanspouce")); await appuyer(m, "sanspouce"); await attendre(() => s.evaluate(() => G.pouce === "non")); await avancer(s, 40000); await s.waitForTimeout(600);
  controle("annulé par le maître du jeu : rien ne vient", await s.evaluate(() => G.pouce === "non" && $("pouces").hidden && !son.paused) && await attendre(async () => !await visible(m, "pouces") && await info(m) === "Musique en cours") && await actif(papa, "buzz"));
  await suivante(s); await attendre(() => actif(m, "pouce")); await appuyer(m, "pouce"); controle("avancé par le maître du jeu", await ouvert(s, lea, papa));
  await suivante(s); await s.click("#sanspouce"); const non = await s.evaluate(() => G.pouce === "non"); await suivante(s); await s.waitForTimeout(250); await s.click("#pouce"); controle("annulé puis avancé depuis le salon", non && await ouvert(s, lea, papa));

  /* rechargement pendant, puis avant les choix */
  const qcm = await s.evaluate(() => G.ch + G.qcm.join()); await s.reload(); await attendre(() => s.evaluate(() => bz && bz.enligne && !!bz.pris["Léa"]), 8000); await s.click("#reprendre"); await s.click("#play");
  controle("rechargé pendant les choix : mêmes réponses", await ouvert(s, lea) && await s.evaluate(() => G.ch + G.qcm.join()) === qcm);
  await suivante(s); await avancer(s, 20000); await s.click("#categorie"); await s.click("#reprendre"); await s.click("#play"); await chanson(s); controle("repris avant les choix : 30 secondes de nouveau", await s.evaluate(() => ecoule < 5000 && !G.pouce));

  /* extrait terminé avant 30 secondes, et téléphones absents */
  await s.evaluate(() => { son.currentTime = son.duration - .2 }); await attendre(() => s.evaluate(() => son.ended)); t = await s.evaluate(() => ecoule); await s.waitForTimeout(700); controle("extrait fini : le compte continue", await s.evaluate(() => ecoule) > t);
  for (const p of [lea, papa]) await p.evaluate(() => dispatchEvent(new Event("offline"))); await attendre(() => s.evaluate(() => !Object.keys(bz.pris).length)); await avancer(s, 40000);
  controle("aucun téléphone : la chanson continue", await attendre(async () => /dès qu'un téléphone est connecté/.test(await texte(s, "attente")) && /aucun téléphone relié$/.test(await info(m))) && await s.evaluate(() => !G.pouce && $("pouce").disabled), [await texte(s, "attente"), await info(m)]);
  for (const p of [lea, papa]) await p.evaluate(() => dispatchEvent(new Event("online"))); controle("un téléphone revient : les choix s'affichent", await ouvert(s, lea));

  /* récapitulatif : l'artiste n'est pas compté */
  [bon] = await bonne(s); await choisir(lea, bon); await attendre(() => s.evaluate(() => !!qz.reps["Léa"])); await s.click("#suite"); const der = await s.evaluate(() => CH[G.ch].a); await s.click("#quitter"); await s.click("#quitter"); await s.click("#voirliste");
  const ligne = await s.$eval("#lc li:last-child", e => e.textContent); controle("récapitulatif sans « pas trouvé : artiste »", ligne.includes(der) && /Léa : titre$/.test(ligne), ligne);
  await s.click("#retourliste"); await s.click("#manche"); await s.click("#reprendre"); controle("suite après le podium : buzzers", await chanson(s) && await attendre(() => actif(lea, "buzz")));

  /* à voix haute, avec le bonus décennie */
  await s.click("#categorie"); await s.click('#regles [data-k="buzz"]'); await s.click('#regles [data-k="dec"]'); await s.click("#reprendre"); await chanson(s);
  controle("sans buzzers : écran d'attente, et tous les prénoms chez le maître du jeu", await attendre(async () => await info(lea) === "Écoutez bien…" && !await visible(lea, "buzz") && (await m.$$eval("#noms button", l => l.map(b => b.textContent).join())) === "Léa,Papa,Mamie"), [await info(lea), await m.$$eval("#noms button", l => l.map(b => b.textContent).join())]);
  await toucher(m, "noms", "Papa"); await attendre(() => s.evaluate(() => juge === 1)); await avancer(s, 40000); await s.waitForTimeout(500); const jugement = await s.evaluate(() => !G.pouce); await appuyer(m, "faux");
  controle("jugement en cours : le compte attend", jugement && await ouvert(s, lea, papa)); const s0 = await scores(s); let dec; [bon, dec] = await bonne(s); await choisir(lea, bon); await choisir(lea, dec, "decs"); await choisir(papa, (bon + 1) % 4); await choisir(papa, dec, "decs"); await attendre(async () => /^A répondu,A répondu/.test(await etats(s))); await appuyer(m, "suite");
  const p0 = s0.split(",").map(Number); controle("bonus décennie : 2 points et 1 point", await attendre(async () => await scores(s) === [p0[0] + 2, p0[1] + 1, p0[2]].join()), [s0, await scores(s)]);

  /* 10 joueurs : place et contraste */
  const noms = ["Léa", "Papa", "Mamie", "Tom", "Julie", "Hugo", "Tata Anne", "Papi", "Zoé", "Les cousins ok"], g = await salon({ pouce: true, mj: true, dec: true, noms }), mg = await connecter(g), pg = await joindre(g, "Léa"), faibles = [];
  const image = (p, n) => process.env.CAPTURES && p.screenshot({ path: `${process.env.CAPTURES}/pouce-${n}.png` });
  const lisible = async (p, ecran) => { const [r, x] = await p.evaluate(plusFaible); if (r < 4.5) faibles.push([ecran, r.toFixed(2), x]) };
  await g.evaluate(() => $("qr").close()); await image(g, "accueil"); await g.click("#go"); await chanson(g); await avancer(g, 18000); await attendre(async () => /dans/.test(await texte(g, "attente")) && await visible(mg, "pouces")); await g.click("#play"); await attendre(async () => /pause/.test(await info(mg)));
  const caches = []; for (const [width, height] of [[1366, 768], [1920, 1080], [1280, 720], [390, 844]]) { await g.setViewportSize({ width, height }); const r = await g.evaluate(() => { const l = []; for (const th of THEMES) if (th.ch.length) { const v = G.ch; G.ch = th.ch[0].id; dessiner(); $("pouces").hidden = false; const h = q => document.querySelector(q).getBoundingClientRect(); l.push(h("#pouces").bottom <= h("#joueurs").top && h(".rep").top >= h("#ou").bottom - 5 && document.documentElement.scrollWidth <= innerWidth); G.ch = v } dessiner(); return l.every(Boolean) }); if (!r) caches.push(width); if (width === 1366) await image(g, "salon") }
  controle("salon, 10 joueurs : boutons et compte visibles", !caches.length, caches); await g.setViewportSize(SALON);
  /* iPhone dans Safari, tous les titres du catalogue */
  await mg.setViewportSize({ width: 375, height: 635 }); const titres = await g.evaluate(() => Object.values(CH).map(c => [c.a, c.b, credit(c, { artiste: "Interprète" })]));
  const manque = await mg.evaluate(titres => { const vrai = partie, l = []; for (const [police, espace] of [["", ""], ["", ".06em"], ["Arial", ""], ["Verdana", ""]]) for (const tel of [true, false]) for (const [titre, artiste, credit] of titres) { document.body.style.fontFamily = police; document.body.style.letterSpacing = espace; partie = { ...vrai, titre, artiste, credit, pouce: { reste: tel ? 12000 : 0, marche: false, tel } }; dessiner(); if ([...document.querySelectorAll("#noms button,#pouces button,#suite")].some(b => { const r = b.getBoundingClientRect(); return !r.height || r.bottom > innerHeight }) || document.querySelector("#noms").getBoundingClientRect().bottom > $("suite").getBoundingClientRect().top) l.push(titre) } partie = vrai; document.body.style.fontFamily = document.body.style.letterSpacing = ""; dessiner(); return l }, titres); controle("iPhone du maître du jeu, 10 prénoms, 570 titres : tout reste visible", !manque.length, [manque.length, manque.slice(0, 3)]);
  await image(mg, "maitre"); await lisible(mg, "maître du jeu"); await mg.setViewportSize(TELEPHONE);
  for (const a of ["annee", "noel", "anniv", "ete"]) { await g.evaluate(a => { cfg.ambiance = a; habiller(cfg) }, a); await lisible(g, "salon " + a) }
  await lisible(pg, "attente"); await g.click("#play"); await avancer(g, 30000); await ouvert(g, pg); await lisible(g, "salon, choix"); await lisible(pg, "joueur"); await image(g, "choix"); await image(pg, "joueur");
  controle("contraste d'au moins 4,5", !faibles.length, faibles);
  controle("un seul téléphone sur dix suffit", await g.evaluate(() => G.pouce === "ouvert"));

  controle("en temps réel : choix après 30 secondes de musique", await attendre(() => lent.evaluate(() => duree30), 32000) && await lent.evaluate(() => duree30 > 29000 && duree30 < 32500) && await ouvert(lent, telLent), await lent.evaluate(() => duree30));
});
