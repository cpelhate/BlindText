/* Manche finale : chansons doublées, annonce, points avec chaque règle, téléphones, reprises, affichage. CAPTURES=dossier garde des images. */
const { parcours, SALON } = require("../outils/navigateur.js");
const plusFaible = require("../outils/contraste.js");
parcours(async ({ controle, attendre, salon: ouvrirSalon, buzzer, info, appuyer, toucher, connecter, visible, actif, memesScores, service }) => {
  const salon = r => ouvrirSalon({ finale: true, doubles: 3, ...r });
  const texte = (p, id) => p.$eval("#" + id, e => e.textContent);
  const scores = s => s.evaluate(() => G.j.map(j => j.s).join());
  const chanson = s => attendre(() => s.evaluate(() => !$("jeu").hidden && !!G.ch && !G.vu && !son.paused && son.currentTime > 0), 9000);
  const annonce = s => attendre(() => visible(s, "annonce"));
  const partir = async s => { await attendre(() => actif(s, "partir")); await s.click("#partir"); return chanson(s) };
  /* avance jusqu'à l'annonce : la partie est raccourcie pour que la prochaine chanson soit la première doublée */
  const finale = async s => { await s.evaluate(() => { G.total = G.no + cfg.doubles; if (!G.vu) $("suite").click(); $("suite").click() }); return annonce(s) };
  const joindre = async (s, nom) => { const p = await buzzer(await attendre(() => s.evaluate(() => bz && bz.enligne && bz.code), 9000)); await p.locator("#noms button:not(:disabled)", { hasText: nom }).click(); await attendre(() => s.evaluate(n => !!bz.pris[n], nom)); return p };
  const point = (s, i, p) => s.click(`#joueurs [data-i="${i}"][data-p="${p}"]`);
  const boutons = s => s.$$eval(".joueur:first-child .pts button", l => l.map(b => b.textContent).join());
  const image = (p, n) => process.env.CAPTURES && p.screenshot({ path: process.env.CAPTURES + "/finale-" + n + ".png" });
  const faibles = [], lisible = async (p, ecran) => { await p.evaluate(() => document.fonts.ready); const [r, t] = await p.evaluate(plusFaible); if (r < 4.5 || await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) faibles.push([ecran, r.toFixed(2), t]); await image(p, ecran) };

  /* réglage à l'accueil */
  const a = await ouvrirSalon({});
  const avant = await visible(a, "finales"); await a.click('#regles [data-k="finale"]'); const ouverte = await visible(a, "finales"), choisi = () => a.$eval('#doubles [aria-pressed="true"]', e => e.textContent), depart = await choisi();
  await a.click('#doubles [data-n="5"]'); await a.reload();
  controle("accueil : réglage absent, puis 3 au départ, choix gardé", !avant && ouverte && depart === "3" && await choisi() === "5" && await visible(a, "finales") && await a.$$eval("#doubles button", l => l.map(b => b.textContent).join()) === "1,2,3,5");
  await a.context().close();

  /* parties entières */
  async function partie(reglages, max) {
    const s = await salon(reglages), doubles = []; let annonces = 0, mots = "";
    if (max) await s.evaluate(n => ecrire("bt2-exclus", Object.values(CH).filter(c => c.th.id === "ch").map(c => c.id).slice(n)), max);
    if (max) await s.reload();
    await s.click("#go");
    for (let i = 1; i < 40; i++) {
      await attendre(() => s.evaluate(i => !$("fin").hidden || !$("annonce").hidden || G.no === i && !!G.ch, i));
      if (await visible(s, "annonce")) { annonces++; mots = await texte(s, "txtfinale"); await partir(s) }
      if (await visible(s, "fin")) break;
      if (await s.evaluate(() => G.dbl)) doubles.push(i);
      await s.evaluate(() => { $("suite").click(); $("suite").click() });
    }
    return { s, r: [doubles.join(), annonces, mots] };
  }
  const attendus = { 1: ["10", 1, "La dernière chanson compte double."], 2: ["9,10", 1, "Les 2 dernières chansons comptent double."], 3: ["8,9,10", 1, "Les 3 dernières chansons comptent double."], 5: ["6,7,8,9,10", 1, "Les 5 dernières chansons comptent double."] };
  await Promise.all([1, 2, 3, 5].map(async n => { const { s, r } = await partie({ doubles: n }); controle(`10 chansons, ${n} doublée(s) : les dernières, une seule annonce`, r.join("|") === attendus[n].join("|"), r);
    if (n === 1) { await s.click("#manche"); await s.click("#reprendre"); await attendre(() => s.evaluate(() => !!G.ch && G.no === 11)); const normale = await s.evaluate(() => !G.dbl && G.total === 20); await s.evaluate(() => { G.no = 19; $("suite").click(); $("suite").click() }); controle("« Continuer avec ces scores » : normale au début, nouvelle annonce à la fin", normale && await annonce(s) && await partir(s) && await s.evaluate(() => G.no === 20 && G.dbl)) }
    await s.context().close() }));
  const [sans, courte, mini] = await Promise.all([partie({ finale: false }), partie({}, 5), partie({ doubles: 5 }, 3)]);
  controle("sans la règle : rien n'est doublé, pas d'annonce", sans.r.join("|") === "|0|", sans.r);
  controle("5 titres disponibles : les 3 derniers", courte.r.join("|") === "3,4,5|1|Les 3 dernières chansons comptent double.", courte.r);
  controle("moins de titres que de chansons doublées : toutes, annonce exacte", mini.r.join("|") === "1,2,3|1|Les 3 dernières chansons comptent double.", mini.r);
  /* partie finie sur une chanson doublée, puis continuée avec deux titres seulement */
  await mini.s.evaluate(() => exclus.splice(0, 2)); await mini.s.click("#manche"); await mini.s.click("#reprendre");
  controle("continuée avec très peu de titres : nouvelle annonce", await annonce(mini.s) && await texte(mini.s, "txtfinale") === "Les 2 dernières chansons comptent double." && await partir(mini.s) && await mini.s.evaluate(() => G.no === 4 && G.dbl));
  for (const x of [sans, courte, mini]) await x.s.context().close();

  /* salon seul : annonce, clavier, points, retrait */
  const s = await salon({ dec: true, intro: true, noms: ["Léa", "Papa", "Mamie"] }); await s.click("#go"); await chanson(s);
  const normaux = await boutons(s); await s.evaluate(() => { G.j[0].s = 4; G.j[1].s = 9; dessiner() }); await finale(s);
  controle("annonce : musique arrêtée, classement, jeu caché", await s.evaluate(() => son.paused && $("jeu").hidden) && await s.$$eval("#rangs span", l => l.map(e => e.textContent).join()) === "Papa 9,Léa 4,Mamie 0", await s.$$eval("#rangs span", l => l.map(e => e.textContent)));
  await s.keyboard.press("ArrowRight"); await s.waitForTimeout(100); const reste = await visible(s, "annonce");
  await attendre(() => actif(s, "partir")); await s.keyboard.press("ArrowRight"); await s.keyboard.press("ArrowRight"); await chanson(s);
  controle("flèche droite : un double appui ne saute ni l'annonce ni la réponse", reste && await s.evaluate(() => G.no === 2 && !G.vu && G.dbl) && !await visible(s, "annonce"), [reste, await s.evaluate(() => [G.no, G.vu])]);
  controle("bandeau et valeurs doublées", /^Manche finale, points doublés\. Chanson 2 sur 4, /.test(await texte(s, "ou")) && normaux === "Titre +3,Artiste +1,Décennie +1" && await boutons(s) === "Titre +6,Artiste +2,Décennie +2" && await texte(s, "plus") === "10 secondes, 4 points", [await texte(s, "ou"), normaux, await boutons(s), await texte(s, "plus")]);
  await point(s, 2, 0); const six = await scores(s); await point(s, 2, 0); const zero = await scores(s); await s.click("#plus"); await s.click("#plus"); await point(s, 2, 0); await point(s, 2, 1); await point(s, 2, 2); await s.click('[data-i="2"][data-d="1"]');
  controle("points ajoutés, retirés, puis 2 + 2 + 2 et 1 à la main", six === "4,9,6" && zero === "4,9,0" && await scores(s) === "4,9,7" && await boutons(s) === "Titre +2,Artiste +2,Décennie +2", [six, zero, await scores(s), await boutons(s)]);
  await s.reload(); await s.click("#reprendre"); controle("page rechargée : chanson toujours doublée, sans annonce", await s.evaluate(() => G.dbl && $("jeu").classList.contains("finale") && G.no === 2) && !await visible(s, "annonce") && await boutons(s) === "Titre +2,Artiste +2,Décennie +2", await boutons(s));
  /* réglage retiré pendant une chanson doublée */
  await s.click("#categorie"); await s.click('#regles [data-k="finale"]'); await s.click("#reprendre"); const garde = await s.evaluate(() => G.dbl && G.no === 2);
  await s.evaluate(() => { if (!G.vu) $("suite").click(); $("suite").click() }); await chanson(s); controle("règle retirée : la chanson en cours reste doublée, pas la suivante", garde && await s.evaluate(() => !G.dbl && G.no === 3 && !$("jeu").classList.contains("finale")) && await boutons(s) === "Titre +3,Artiste +1,Décennie +1");
  await s.click("#categorie"); await s.click('#regles [data-k="finale"]'); await s.click("#reprendre"); const encore = await s.evaluate(() => !G.dbl && G.no === 3);
  await s.evaluate(() => { G.total = 4; $("passer").click() }); await annonce(s); const change = await s.evaluate(() => G.no === 3); await partir(s);
  controle("règle remise, chanson changée : annonce, même numéro", encore && change && await s.evaluate(() => G.no === 3 && G.dbl));
  await s.click("#passer"); await attendre(() => s.evaluate(() => !!G.ch)); controle("chanson changée en finale : doublée, sans nouvelle annonce", await chanson(s) && await s.evaluate(() => G.dbl && G.no === 3) && !await visible(s, "annonce"));
  await s.click("#quitter"); await s.click("#quitter"); controle("partie arrêtée pendant la manche : podium et scores", await visible(s, "fin") && await s.evaluate(() => lire("bt2-palmares", [])[0].j.map(x => x.s).join()) === "4,9,7");
  await s.context().close();

  /* page rechargée pendant l'annonce */
  const r = await salon({}); await r.click("#go"); await chanson(r); await point(r, 0, 0); await finale(r); const quitte = await r.evaluate(() => lire("bt2-partie", 0).ch); await r.reload(); await r.click("#reprendre");
  const retour = await r.evaluate(ch => G.ch === ch && G.vu && G.no === 1 && G.j[0].s === 1, quitte); await r.evaluate(() => { G.total = 4 }); await r.click("#suite");
  controle("page rechargée pendant l'annonce : chanson précédente, puis annonce, points intacts", retour && await annonce(r) && await partir(r) && await r.evaluate(() => G.no === 2 && G.j[0].s === 1 && G.liste.length === 1));
  /* réseau coupé au moment de lancer */
  const c = await salon({}); await c.click("#go"); await chanson(c); await finale(c); await c.evaluate(() => { window.vrai = preparer; suivante = null; preparer = () => Promise.reject(Error("réseau")) }); await c.click("#partir"); await attendre(async () => await texte(c, "suite") === "Réessayer"); await c.evaluate(() => { preparer = vrai }); await c.click("#suite");
  controle("réseau coupé après l'annonce : on réessaie, sans seconde annonce", await chanson(c) && await c.evaluate(() => G.no === 2 && G.dbl) && !await visible(c, "annonce"));
  await r.context().close(); await c.context().close();

  /* buzzers et maître du jeu */
  const b = await salon({ buzz: true, mj: true, noms: ["Léa", "Papa"] }), m = await connecter(b); await b.evaluate(() => $("qr").close()); const lea = await joindre(b, "Léa");
  await b.click("#go"); await chanson(b); await attendre(() => actif(lea, "buzz")); const rien = !await visible(lea, "double") && !await visible(m, "double"), deja = service.journal.length; await finale(b);
  controle("annonce sur les téléphones", rien && await attendre(async () => await texte(lea, "double") === "La manche finale va commencer" && await lea.isDisabled("#buzz") && await visible(m, "annonce") && await texte(m, "suite") === "C'est parti !") && await texte(m, "ou") === "1 chanson jouée sur 4" && await texte(m, "rang") === "Léa 0, Papa 0" && !await visible(m, "carte") && !await visible(m, "corriger") && !await visible(m, "lire"), [await texte(lea, "double"), await texte(m, "ou"), await texte(m, "rang")]);
  const prochain = await b.evaluate(() => suivante.x && CH[suivante.x.id].a); controle("aucune réponse envoyée aux joueurs pendant l'annonce", !!prochain && !JSON.stringify(service.journal.slice(deja).filter(x => x.ch && x.ch.startsWith("bt:"))).includes(JSON.stringify(prochain).slice(1, -1)));
  await lisible(m, "maitre-annonce"); await lisible(lea, "buzzer-annonce");
  await appuyer(m, "suite"); await chanson(b); controle("lancée par le maître du jeu", await b.evaluate(() => G.no === 2 && !G.vu) && await attendre(async () => await visible(m, "double") && await texte(m, "ou") !== "" && /^Manche finale, chanson 2 sur 4/.test(await texte(m, "ou")) && await texte(lea, "double") === "Points doublés"), [await texte(m, "ou"), await texte(lea, "double")]);
  await attendre(() => actif(lea, "buzz")); await lisible(lea, "buzzer"); await lea.click("#buzz"); await attendre(() => visible(m, "choix")); await lisible(m, "maitre-jugement"); await toucher(m, "choix", "Titre +2"); await toucher(m, "choix", "Artiste +2"); const valider = await texte(m, "valider"); await appuyer(m, "valider");
  controle("buzz jugé : 4 points", await attendre(async () => await scores(b) === "4,0") && valider === "Valider, +4 pour Léa" && await memesScores(b, m), [valider, await scores(b)]);
  await b.click("#quitter"); await b.click("#quitter"); controle("podium : plus rien sur les téléphones", await attendre(async () => !await visible(lea, "double") && !await visible(m, "double") && !await visible(m, "annonce")));
  for (const p of [b, m, lea]) await p.context().close();

  /* quiz, coup de pouce, année exacte, équipes */
  const dates = async p => { await p.evaluate(() => ecrire("bt2-exclus", Object.values(CH).filter(c => !anDe(c)).map(c => c.id))); await p.reload(); return p };
  await Promise.all([{ quiz: true, dec: true, an: true }, { pouce: true, dec: true }, { quiz: true, eq: true, noms: ["Rennes", "Lutins"], tailles: { Rennes: 1, Lutins: 1 } }].map(async regle => {
    const nom = Object.keys(regle).filter(k => regle[k] === true).join("+"), p = await dates(await salon({ noms: ["Léa"], ...regle })), code = await attendre(() => p.evaluate(() => bz && bz.enligne && bz.code), 9000), l = [];
    if (regle.eq) for (const n of regle.noms) { const t = await buzzer(code); await t.fill("#p", "Chef " + n[0]); await t.click("#prenom button"); await t.locator("#noms button:not(:disabled)", { hasText: n }).click(); await attendre(() => p.evaluate(n => !!bz.pris[n], n)); l.push(t) } else l.push(await joindre(p, "Léa"));
    const t = l[0]; await p.click("#go"); await chanson(p); await finale(p); const mot = await attendre(async () => await texte(t, "double") === "La manche finale va commencer" && await visible(t, "double") && !await visible(t, "quiz")), dit = await info(t); await partir(p);
    if (regle.pouce) await p.click("#pouce"); await attendre(() => t.evaluate(() => !!partie.quiz.id));
    const [bon, dec] = await p.evaluate(() => [G.qcm.indexOf(CH[G.ch].a), bonusDec() ? decsQuiz().findIndex(d => d[0] === CH[G.ch].d) : -1]); await t.locator("#reps button").nth(bon).click(); if (dec >= 0) await t.locator("#decs button").nth(dec).click(); const n = dec >= 0 ? 4 : 2;
    await attendre(() => p.evaluate(() => { const x = Object.values(qz.reps)[0]; return x && (!bonusDec() || x.d !== null) })); await lisible(t, "question-" + nom); await p.click("#suite");
    controle(`${nom} : ${n} points`, mot && await attendre(async () => await info(t) === `Bravo, ${n} points !`) && +(await scores(p)).split(",")[0] === n && await p.$eval(".etatq", e => e.textContent) === "+" + n && await texte(t, "double") === "Points doublés", [mot, dit, await info(t), await scores(p)]); await lisible(t, "reponse-" + nom); await lisible(p, "salon-" + nom);
    if (regle.an) { await p.click("#lancean"); await attendre(() => visible(t, "fan")); await lisible(t, "annee"); await t.locator("#an").pressSequentially(await p.evaluate(() => String(anDe(CH[G.ch])))); await t.click("#oka"); await attendre(async () => await info(t) === "C'est envoyé."); await p.click("#suite"); await attendre(() => p.evaluate(() => !!G.an));
      controle("année exacte : 2 points de plus", await scores(p) === "6" && /, \+2$/.test(await p.$eval(".etatq", e => e.textContent)) && await attendre(async () => await info(t) === "Bravo, 2 points !"), [await scores(p), await info(t)]) }
    for (const x of [p, ...l]) await x.context().close();
  }));

  /* place et contrastes : dix joueurs, quatre ambiances, petits téléphones */
  const noms = ["Léa", "Papa", "Mamie", "Tom", "Julie", "Hugo", "Tata Anne", "Papi", "Zoé", "Les cousins ok"];
  const d = await salon({ noms, dec: true, mj: true, buzz: true, pouce: true }), md = await connecter(d); await d.evaluate(() => $("qr").close()); await d.click("#go"); await chanson(d); await d.evaluate(() => G.j.forEach((j, i) => j.s = 20 - i)); await finale(d); await attendre(() => visible(md, "annonce"));
  const ambiances = async ecran => { for (const x of ["annee", "noel", "anniv", "ete"]) { await d.evaluate(x => { cfg.ambiance = x; habiller(cfg) }, x); await lisible(d, ecran + "-" + x) } };
  await ambiances("annonce"); await md.setViewportSize({ width: 375, height: 660 }); await lisible(md, "maitre-annonce-dix"); controle("annonce, 10 joueurs : tout tient", await d.evaluate(() => document.documentElement.scrollHeight <= innerHeight) && await md.evaluate(() => document.documentElement.scrollHeight <= innerHeight));
  await partir(d); await ambiances("jeu"); await attendre(() => visible(md, "double"));
  const fiches = await d.evaluate(() => { const g = G, l = []; for (const id in CH) { G = { ...g, ch: id }; dessiner(); l.push(fiche()) } G = g; dessiner(); return l });
  for (const police of ["", "Verdana"]) { const l = await md.evaluate(([fiches, police]) => { document.body.style.fontFamily = police; const avant = partie, l = []; for (const f of fiches) { partie = { ...avant, ...f }; dessiner(); const r = $("suite").getBoundingClientRect(); if (r.bottom > innerHeight || [...document.querySelectorAll("#noms button")].some(b => b.getBoundingClientRect().bottom > r.top)) l.push(f.titre) } partie = avant; document.body.style.fontFamily = ""; dessiner(); return l }, [fiches, police]); controle(`maître du jeu, 375 × 660, 10 prénoms, 626 titres${police && ", texte large"} : aucun prénom caché`, fiches.length === 626 && !l.length, [l.length, l.slice(0, 3)]) }
  await lisible(md, "maitre-dix");
  const deborde = () => d.evaluate(() => { const g = G, l = []; for (const id in CH) for (const vu of [false, true]) { G = { ...g, ch: id, vu }; dessiner(); const r = q => document.querySelector(q).getBoundingClientRect(); if (r("#suite").bottom > r("#joueurs").top || r(".rep").top < r("#jeu .haut").bottom || document.documentElement.scrollWidth > innerWidth || innerWidth > 820 && r("#joueurs").bottom > innerHeight - 8) l.push([id, vu]) } G = g; dessiner(); return l });
  for (const [width, height] of [[1366, 768], [1920, 1080], [1280, 720], [390, 844]]) { await d.setViewportSize({ width, height }); const l = await deborde(); controle(`salon, ${width} × ${height}, 10 joueurs, 626 titres : rien de caché`, !l.length, [l.length, l.slice(0, 2)]) }
  await lisible(d, "jeu-telephone"); await d.setViewportSize(SALON);

  /* quiz sur petit téléphone : tout tient sans défiler malgré « Points doublés » */
  const q = await salon({ noms, quiz: true, dec: true }), tq = await joindre(q, "Léa"); await q.evaluate(() => { quizPret = () => true; $("qr").close() }); await tq.setViewportSize({ width: 375, height: 660 }); await q.click("#go"); await chanson(q); await finale(q); await partir(q); await attendre(() => tq.evaluate(() => !!partie.quiz.id));
  const quiz = await q.evaluate(() => { const g = G, l = []; for (const id in CH) { G = { ...g, ch: id }; G.qcm = proposer(CH[id]); l.push(etatQuiz()); G.vu = true; G.rep = { "Léa": [0, 0] }; l.push(etatQuiz()) } G = g; return l });
  for (const police of ["", "Verdana"]) { const l = await tq.evaluate(([quiz, police]) => { document.body.style.fontFamily = police; document.body.style.letterSpacing = police && ".04em"; const g = partie, l = []; for (const x of quiz) { partie = { ...g, quiz: x }; dessiner(); if ([...document.querySelectorAll("#reps button,#decs button,#changer")].some(b => b.getBoundingClientRect().bottom > innerHeight) || document.documentElement.scrollWidth > innerWidth) l.push(x.choix.join(" / ")) } partie = g; document.body.style.fontFamily = document.body.style.letterSpacing = ""; dessiner(); return l }, [quiz, police]); controle(`quiz du joueur, 375 × 660, 626 titres${police && ", texte large"} : tout tient sans défiler`, !l.length, [l.length, l.slice(0, 2)]) }
  await lisible(tq, "quiz-petit");
  controle("contraste d'au moins 4,5 et aucun débordement sur tous les écrans", !faibles.length, faibles);
});
