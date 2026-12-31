/* Année exacte : lancement, saisie, correction, retard, messages trafiqués, équipes, reprise, secret, affichage. CAPTURES=dossier garde des images. */
const { parcours, SALON, TELEPHONE } = require("../outils/navigateur.js");
const plusFaible = require("../outils/contraste.js");
parcours(async ({ controle, attendre, salon: ouvrirSalon, buzzer, info, appuyer, connecter, visible, actif, memesScores, service }) => {
  const texte = (p, id) => p.$eval("#" + id, e => e.textContent);
  const pret = s => attendre(() => s.evaluate(() => bz && bz.enligne && bz.code), 9000);
  const joindre = async (s, nom) => { const p = await buzzer(await pret(s)); await p.locator("#noms button:not(:disabled)", { hasText: nom }).click(); await attendre(() => s.evaluate(n => !!bz.pris[n], nom)); return p };
  const chanson = s => attendre(() => s.evaluate(() => !!G && !!G.ch && !G.vu && !son.paused && son.currentTime > 0), 9000);
  const cartes = s => s.$$eval(".etatq", l => l.map(e => e.textContent).join());
  const scores = s => s.evaluate(() => G.j.map(j => j.s).join());
  const an = s => s.evaluate(() => String(anDe(CH[G.ch])));
  const faux = a => String(+a - 1);
  const reveler = s => s.evaluate(() => { if (!G.vu) $("suite").click() });
  const suivante = async s => { await s.evaluate(() => { if (!G.vu) $("suite").click(); $("suite").click() }); return chanson(s) };
  const lancer = async (s, ...l) => { await reveler(s); await attendre(() => actif(s, "lancean")); await s.click("#lancean"); return attendre(async () => { for (const p of l) if (!await visible(p, "annee")) return false; return s.evaluate(() => !!qa) }) };
  const taper = async (p, v) => { await p.fill("#an", ""); await p.locator("#an").pressSequentially(v) };
  const valider = async (p, v) => { await taper(p, v); await p.click("#oka"); return attendre(async () => await info(p) === "C'est envoyé.") };
  const fini = s => attendre(() => s.evaluate(() => !qa && !!G.an), 13000);
  const clore = async s => { await s.click("#suite"); return fini(s) };
  /* seulement des titres datés : le tirage est au hasard */
  const salon = async r => { const p = await ouvrirSalon(r); await p.evaluate(() => ecrire("bt2-exclus", Object.values(CH).filter(c => !anDe(c)).map(c => c.id))); await p.reload(); return p };
  const seulAn = { themes: ["ch"], an: true };

  /* en temps réel : personne ne presse le temps, une réponse tapée sans valider, une réponse trop tardive */
  const lent = await salon({ ...seulAn, noms: ["Léa", "Papa", "Mamie"] }), l1 = await joindre(lent, "Léa"), l2 = await joindre(lent, "Papa");
  await lent.click("#go"); await chanson(lent); await lancer(lent, l1, l2); const debut = Date.now(), aLent = await an(lent); await taper(l1, aLent); await taper(l2, "19");
  const idLent = await lent.evaluate(() => qa.id);
  const reel = fini(lent).then(async ok => { const duree = Date.now() - debut; await lent.evaluate(([id, a]) => recu({ name: "annee", clientId: bz.pris["Papa"], data: { id, a, k: 1 } }), [idLent, aLent]); return [ok, duree] });

  const s = await salon({ mj: true, buzz: true, noms: ["Léa", "Papa", "Mamie", "Tom"], ...seulAn });
  const m = await connecter(s), lea = await joindre(s, "Léa"), papa = await joindre(s, "Papa"), mamie = await joindre(s, "Mamie");
  controle("règle présente à l'accueil, buzzers gardés", await s.$$eval("#regles button", l => l.filter(b => b.getAttribute("aria-pressed") === "true").map(b => b.dataset.k).join()) === "buzz,an");
  await s.click("#go"); await chanson(s); let a = await an(s);
  controle("avant la révélation : le maître du jeu voit l'année, pas de bouton", await attendre(async () => (await texte(m, "dec")).endsWith(", " + a)) && !await visible(m, "annee") && !await visible(s, "lancean"), await texte(m, "dec"));

  /* musique arrêtée par un buzz : relancée par la question */
  await attendre(() => actif(lea, "buzz")); await lea.click("#buzz"); await attendre(() => s.evaluate(() => juge === 0 && son.paused)); await reveler(s);
  await attendre(() => visible(m, "annee")); await appuyer(m, "annee");
  controle("lancée par le maître du jeu, la musique repart", await attendre(() => s.evaluate(() => !!qa && !son.paused)) && await attendre(async () => await visible(lea, "fan") && await visible(papa, "fan")) && !await visible(lea, "buzz"));
  controle("salon : question, temps, un seul bouton", await texte(s, "titre") === "En quelle année ?" && /^\d+ secondes$/.test(await texte(s, "secondes")) && await texte(s, "suite") === "Afficher l'année" && !await visible(s, "debut") && !await visible(s, "lancean"), [await texte(s, "titre"), await texte(s, "secondes")]);
  await taper(lea, "1a9-8"); const filtre = await lea.inputValue("#an"), trois = await lea.isDisabled("#oka"); await taper(lea, "19856"); controle("chiffres seulement, quatre au plus", filtre === "198" && trois && await lea.inputValue("#an") === "1985", [filtre, trois]);
  controle("clavier numérique demandé", await lea.$eval("#an", e => e.inputMode === "numeric" && e.pattern === "[0-9]*"));
  await valider(lea, faux(a)); await lea.click("#modifier"); const corrige = await valider(lea, a) && await texte(lea, "qa") === "Votre réponse : " + a; await valider(papa, faux(a));
  controle("réponse modifiée, puis envoyée", corrige, await texte(lea, "qa"));
  controle("suivi chez le maître du jeu et au salon, sans les années", await attendre(async () => await cartes(s) === "A répondu,A répondu,Réfléchit,Sans téléphone" && await texte(m, "trouve") === "A répondu : Léa, Papa. On attend : Mamie. Sans téléphone : Tom." && /^Année : \d+ secondes?$/.test(await info(m)) && await texte(m, "suite") === "Afficher l'année maintenant"), [await cartes(s), await texte(m, "trouve"), await info(m)]);
  /* messages trafiqués */
  const envoyer = (nom, d) => s.evaluate(([nom, d]) => recu({ name: "annee", clientId: bz.pris[nom] || "inconnu", data: d && { id: qa.id, k: 1, ...d } }), [nom, d]);
  for (const d of [{ a: "198" }, { a: "abcd" }, { a: +a }, { a: "19855" }, { a: [a] }, { a, id: 1 }, null]) await envoyer("Mamie", d); await envoyer("Personne", { a });
  controle("messages trafiqués refusés par le salon", await s.evaluate(() => Object.keys(qa.reps).sort().join()) === "Léa,Papa");
  await s.keyboard.press("Space"); await s.waitForTimeout(400); controle("musique en pause : le temps court", await s.evaluate(() => son.paused && resteAn() < DUREEAN - 400 && !qa.clos)); await s.keyboard.press("Space");
  const messages = service.journal.filter(x => x.ch && x.ch.startsWith("bt:") && x.name === "etat" && x.data.an);
  controle("aucun message aux joueurs ne contient l'année ni les réponses", messages.length > 1 && messages.every(x => !("an" in x.data.an) && !("rep" in x.data.an) && !("vus" in x.data.an)));
  await taper(mamie, a); await appuyer(m, "suite");
  controle("affichée plus tôt : l'année tapée sans valider compte", await fini(s) && await s.evaluate(() => G.an.rep["Mamie"] === G.an.an));
  controle("salon : année et réponses", await texte(s, "titre") === a && await cartes(s) === `${a}\, +1,${faux(a)}, raté,${a}\, +1,Sans téléphone` && await texte(s, "info") === "Bonne année trouvée par Léa et Mamie.", [await cartes(s), await texte(s, "info")]);
  controle("points : 1 par bonne année", await scores(s) === "1,0,1,0" && await memesScores(s, m), await scores(s));
  controle("téléphones : bravo, raté", await attendre(async () => await info(lea) === "Bravo, 1 point !" && await info(papa) === "Raté, 0 point" && await texte(lea, "fixe") === a && await texte(papa, "mienne") === "Votre réponse : " + faux(a)), [await info(lea), await info(papa)]);
  controle("une seule fois par chanson", !await visible(s, "lancean") && await attendre(async () => !await visible(m, "annee") && /^Léa : \d{4}, \+1\./.test(await texte(m, "trouve")) && await info(m) === "Année affichée au salon"), await texte(m, "trouve"));
  await s.reload(); await pret(s); await s.click("#reprendre"); controle("salon rechargé après : résultat gardé, point compté une fois", await texte(s, "titre") === a && await scores(s) === "1,0,1,0" && !await visible(s, "lancean"));

  /* rechargements pendant la question */
  await suivante(s); a = await an(s); await attendre(() => actif(lea, "buzz")); await attendre(() => s.evaluate(() => Object.keys(bz.pris).length === 3)); await lancer(s, lea, papa); await valider(lea, a); await s.reload(); await pret(s); await s.click("#reprendre");
  controle("salon rechargé pendant : annulée sans point, relançable", await scores(s) === "1,0,1,0" && await s.evaluate(() => !qa && !G.an) && await attendre(() => actif(s, "lancean")));
  await attendre(() => s.evaluate(() => Object.keys(bz.pris).length === 3)); await lancer(s, lea, papa); await valider(lea, a); await lea.reload(); controle("téléphone rechargé : réponse gardée, modifiable", await attendre(async () => await info(lea) === "Réponse déjà reçue. Vous pouvez la changer." && await visible(lea, "fan")), await info(lea));
  await s.evaluate(() => { son.currentTime = son.duration - .1 }); await attendre(() => s.evaluate(() => son.ended)); controle("extrait terminé : la question continue", await s.evaluate(() => !!qa && !qa.clos && G.ch && G.vu));
  await s.keyboard.press("ArrowRight"); const no = await s.evaluate(() => G.no); await fini(s); controle("flèche droite : affiche l'année, ne passe pas à la suite", await s.evaluate(() => G.no) === no && await scores(s) === "2,0,1,0", await scores(s));
  await suivante(s); controle("chanson suivante : buzzers de retour", await attendre(async () => await actif(lea, "buzz") && !await visible(lea, "annee")));

  /* sans réponse, sans année, abandon */
  await lancer(s, lea); await clore(s); controle("personne n'a répondu", await texte(s, "info") === "Personne n'a trouvé la bonne année." && await attendre(async () => await info(lea) === "Pas de réponse, 0 point") && await scores(s) === "2,0,1,0");
  await suivante(s); await reveler(s); await s.evaluate(() => { const c = CH[G.ch]; window.garde = ANNEES.ch[c.a + " | " + c.b]; delete ANNEES.ch[c.a + " | " + c.b]; dessiner(); raconter() });
  controle("titre sans année : pas de question", !await visible(s, "lancean") && await attendre(async () => /année inconnue$/.test(await texte(m, "dec")) && !await visible(m, "annee")));
  await s.evaluate(() => { const c = CH[G.ch]; ANNEES.ch[c.a + " | " + c.b] = garde; dessiner() }); await lancer(s, lea); await s.click("#categorie"); await s.waitForTimeout(1300);
  controle("retour à l'accueil : question abandonnée", await s.evaluate(() => !qa && !G.an) && await attendre(async () => !await visible(lea, "annee")));
  await s.click("#reprendre"); await suivante(s); a = await an(s); await lancer(s, lea); await valider(lea, a); await clore(s); await s.click("#quitter"); await s.click("#quitter"); await s.click("#voirliste");
  const lignes = await s.$$eval("#lc li", l => l.map(e => e.textContent)); controle("chansons de la partie : année et gagnant, seulement si posée", lignes.at(-1).includes("Léa : année " + a) && lignes[0].includes("année") && lignes.some(t => !t.includes("année")), lignes);

  /* avec chaque règle, et aucun téléphone */
  for (const regle of [{ quiz: true }, { pouce: true }, { dec: true, intro: true }, { dec: true, buzz: true, pouce: true }, {}]) {
    const nom = Object.keys(regle).join("+") || "seule", p = await salon({ ...seulAn, noms: ["Léa"], ...regle }); await pret(p); let t;
    if (!regle.quiz) { await p.click("#go"); await chanson(p); await reveler(p); const inactif = await visible(p, "lancean") && await p.isDisabled("#lancean"); t = await joindre(p, "Léa"); await attendre(() => actif(p, "lancean")); if (nom === "seule") controle("aucun téléphone : bouton inactif, puis actif", inactif && await actif(p, "lancean")) }
    else { t = await joindre(p, "Léa"); await p.click("#go"); await chanson(p) }
    const attente = nom !== "seule" || await info(t) === "La réponse est à l'écran."; await lancer(p, t); const x = await scores(p), b = await an(p), ouvert = !await visible(p, "qcm") && await valider(t, b); await clore(p);
    controle("règle " + nom + " : un point de plus", attente && ouvert && +await scores(p) === +x + 1 && !await visible(p, "qcm") && await cartes(p) === b + ", +1" && await attendre(async () => await info(t) === "Bravo, 1 point !"), [x, await scores(p), await cartes(p), await info(t)]);
    await suivante(p); controle("règle " + nom + " : chanson suivante normale", await p.evaluate(() => !G.an && $("secondes").hidden && !$("debut").hidden) && await attendre(async () => !await visible(t, "annee")));
    await p.context().close(); await t.context().close();
  }

  /* équipes */
  const e = await salon({ ...seulAn, eq: true, buzz: true, mj: true, noms: ["Rennes", "Lutins"] }), code = await pret(e), membre = async (prenom, eq) => { const p = await buzzer(code); await p.fill("#p", prenom); await p.click("#prenom button"); await p.locator("#noms button:not(:disabled)", { hasText: eq }).click(); await attendre(() => e.evaluate(p => Object.values(bz.eq).flat().some(x => x[1] === p), prenom)); return p };
  const me = await connecter(e), anna = await membre("Anna", "Rennes"), hugo = await membre("Hugo", "Rennes"), zoe = await membre("Zoé", "Lutins");
  await e.click("#go"); await chanson(e); a = await an(e); await lancer(e, anna, hugo, zoe); await valider(anna, faux(a));
  controle("équipier : voit la réponse du capitaine, sans champ", await attendre(async () => await texte(hugo, "fixe") === "Réponse de Anna : " + faux(a)) && !await visible(hugo, "fan") && !await visible(hugo, "modifier"), await texte(hugo, "fixe"));
  await e.evaluate(a => { const id = bz.eq.Rennes[1][0]; recu({ name: "annee", clientId: id, data: { id: qa.id, a, k: 5 } }) }, a); controle("réponse d'un équipier refusée par le salon", await e.evaluate(() => qa.reps.Rennes.a) === faux(a));
  await anna.evaluate(() => dispatchEvent(new Event("offline"))); controle("capitaine déconnecté : le suivant garde la réponse et peut la changer", await attendre(async () => await visible(hugo, "modifier") && await texte(hugo, "qa") === "Votre réponse : " + faux(a)), await texte(hugo, "qa"));
  await hugo.click("#modifier"); await valider(hugo, a); await clore(e); controle("un point pour l'équipe", await scores(e) === "1,0" && await cartes(e) === `${a}\, +1,Pas de réponse` && await attendre(async () => await info(hugo) === "Bravo, 1 point !"), [await scores(e), await cartes(e)]);

  /* place, clavier et contraste */
  const noms = ["Léa", "Papa", "Mamie", "Tom", "Julie", "Hugo", "Tata Anne", "Papi", "Zoé", "Les cousins ok"], g = await salon({ ...seulAn, themes: ["ch", "fi", "si", "da", "di"], mj: true, dec: true, noms }), mg = await connecter(g), pg = await joindre(g, "Les cousins ok"), faibles = [];
  const image = (p, n) => process.env.CAPTURES && p.screenshot({ path: `${process.env.CAPTURES}/annee-${n}.png` });
  const lisible = async (p, ecran) => { const [r, x] = await p.evaluate(plusFaible); if (r < 4.5) faibles.push([ecran, r.toFixed(2), x]) };
  await g.evaluate(() => $("qr").close()); await image(g, "accueil"); await lisible(g, "accueil"); await g.click("#go"); await chanson(g); await reveler(g); await attendre(() => visible(mg, "annee")); await image(g, "revele"); await image(mg, "maitre-lancer"); await lisible(mg, "maître, lancer"); await lisible(g, "salon, révélé");
  await lancer(g, pg); await g.evaluate(() => { clearTimeout(ticAn); qa.fin = Date.now() + 9e6; diffuser(); raconter() }); await attendre(() => pg.evaluate(() => finan > Date.now() + 1e6)); 
  const deborde = async () => g.evaluate(() => { const l = [], v = G.ch; for (const c of Object.values(CH)) { G.ch = c.id; dessiner(); const h = q => document.querySelector(q).getBoundingClientRect(); if (h(".rep .actions").bottom > h("#joueurs").top || h(".rep").top < h("#ou").bottom - 5 || document.documentElement.scrollWidth > innerWidth) l.push(c.a) } G.ch = v; dessiner(); return l });
  const large = []; for (const [width, height] of [[1366, 768], [1920, 1080], [1280, 720]]) { await g.setViewportSize({ width, height }); large.push(...await deborde()) } await g.setViewportSize(SALON); await g.waitForTimeout(100); await image(g, "salon-question");
  controle("salon, 10 joueurs, tous les titres : la question tient à l'écran", !large.length, [large.length, large.slice(0, 5)]);
  /* petit iPhone : 568 points de haut, moins les barres de Safari et le clavier numérique */
  await pg.setViewportSize({ width: 320, height: 460 }); const titres = await g.evaluate(() => Object.values(CH).map(oeuvre));
  const cache = await pg.evaluate(titres => { const l = [], vrai = partie.an.t; for (const police of ["", "Verdana"]) { document.body.style.fontFamily = police; for (const t of titres) { partie.an.t = t; dessiner(); if ($("oka").getBoundingClientRect().bottom > 265 || document.documentElement.scrollWidth > innerWidth) l.push(t) } } document.body.style.fontFamily = ""; partie.an.t = vrai; dessiner(); return l }, titres);
  controle("petit téléphone, tous les titres : champ au-dessus du clavier", !cache.length, [cache.length, cache.slice(0, 4)]); await pg.setViewportSize(TELEPHONE);
  await image(pg, "saisie"); await lisible(pg, "saisie"); await valider(pg, "1999"); await image(pg, "envoye"); await lisible(pg, "envoyé"); await image(mg, "maitre-question"); await lisible(mg, "maître, question");
  for (const x of ["annee", "noel", "anniv", "ete"]) { await g.evaluate(x => { cfg.ambiance = x; habiller(cfg) }, x); await lisible(g, "salon " + x) }
  await clore(g); await attendre(async () => await visible(pg, "mienne")); await image(g, "salon-resultat"); await image(pg, "resultat"); await image(mg, "maitre-resultat"); await lisible(g, "résultat"); await lisible(pg, "résultat téléphone"); await lisible(mg, "résultat maître"); await lisible(hugo, "équipier"); await image(me, "maitre-equipes");
  controle("contraste d'au moins 4,5", !faibles.length, faibles);

  const [ok, duree] = await reel; controle("en temps réel : 10 secondes, puis 1 seconde de tolérance", ok && duree > 10300 && duree < 12800, duree);
  controle("temps écoulé : tapée sans valider acceptée, incomplète et tardive refusées", await cartes(lent) === `${aLent}\, +1,Pas de réponse,Sans téléphone` && await scores(lent) === "1,0,0", [await cartes(lent), await scores(lent)]);
});
