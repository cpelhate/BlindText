/* Quiz à choix multiples : téléphones obligatoires, temps, réponses, révélation, bonus décennie, secret de la réponse. */
const { parcours, TELEPHONE } = require("../outils/navigateur.js");
parcours(async ({ controle, attendre, salon, buzzer, info, actif, appuyer, connecter, visible, memesScores, service, ouvrir }) => {
  const DEC = ["60", "70", "80", "90", "00", "10"];
  const texte = (p, id) => p.$eval("#" + id, e => e.textContent), msg = p => texte(p, "msg");
  const joindre = async (s, nom) => { const p = await buzzer(await attendre(() => s.evaluate(() => bz && bz.code))); await p.locator("#noms button:not(:disabled)", { hasText: nom }).click(); await attendre(() => s.evaluate(n => !!bz.pris[n], nom)); return p };
  const ouverte = async (s, ...l) => { for (const p of [s, ...l]) if (!await attendre(() => p === s ? s.evaluate(() => !!qz && qz.ouverte) : p.evaluate(() => !!partie.quiz.id && !partie.quiz.clos && !document.querySelector("#reps button").disabled), 8000)) throw Error("question absente : " + (p === s ? "salon" : await info(p))) };
  const bonne = s => s.evaluate(() => [G.qcm.indexOf(CH[G.ch].a), decsQuiz().findIndex(d => d[0] === CH[G.ch].d)]);
  const choisir = (p, i, zone = "reps") => p.locator(`#${zone} button`).nth(i).click();
  const etats = s => s.$$eval(".etatq", l => l.map(e => e.textContent).join());
  const fin = s => s.evaluate(() => { qz.reste = 300; qz.depuis = Date.now(); tic() });

  const s = await salon({ mj: true, buzz: true, intro: true, noms: ["Léa", "Papa", "Mamie"] }), m = await connecter(s);
  const presse = () => s.$$eval("#regles button", l => l.filter(b => b.getAttribute("aria-pressed") === "true").map(b => b.dataset.k).join());
  await s.click('#regles [data-k="quiz"]');
  controle("quiz : désactive buzzers et extrait court", await presse() === "quiz" && await s.evaluate(() => !cfg.buzz && !cfg.intro && cfg.quiz && !!bz));
  await attendre(() => s.evaluate(() => bz.enligne));
  const lea = await joindre(s, "Léa"), papa = await joindre(s, "Papa");
  controle("joueur en attente", await info(lea) === "Le quiz va commencer.", await info(lea));
  await s.evaluate(() => $("qr").close()); await s.click("#go");
  controle("départ refusé sans le téléphone de Mamie", await msg(s) === "Il manque le téléphone de Mamie." && await s.evaluate(() => $("qr").open && !$("accueil").hidden), await msg(s));
  const mamie = await joindre(s, "Mamie"); await s.evaluate(() => $("qr").close());
  const intrus = await buzzer(await s.evaluate(() => bz.code));
  controle("un prénom, un seul téléphone", await attendre(() => intrus.$$eval("#noms button", l => l.length === 3 && l.every(b => b.disabled)))); await intrus.context().close();

  await s.click("#go"); await ouverte(s, lea, papa, mamie);
  controle("mêmes propositions au salon et au téléphone", JSON.stringify(await lea.$$eval("#reps button", l => l.map(b => b.textContent.slice(3)))) === JSON.stringify(await s.evaluate(() => G.qcm)) && await s.$$eval("#propos li", l => l.length) === 4);
  controle("question du disque", await texte(lea, "q") === "Quel est ce titre ?" && await texte(s, "titre") === "Quel est ce titre ?");
  controle("ni jugement ni prénoms au téléphone du maître du jeu", !await visible(m, "noms") && !await visible(m, "valider") && await texte(m, "titre") === await s.evaluate(() => CH[G.ch].a) && await texte(m, "suite") === "Révéler maintenant");
  controle("pas de boutons Titre et Artiste au salon", await s.$$eval("#joueurs [data-p]", l => l.length) === 0 && await s.$$eval("#joueurs [data-d]", l => l.length) === 6);
  let [bon] = await bonne(s); const faux = i => (i + 1) % 4;
  await choisir(lea, faux(bon)); await attendre(async () => /envoyé/.test(await info(lea)));
  controle("réponse reçue, sans dire laquelle", await attendre(async () => await etats(s) === "A répondu,Réfléchit,Réfléchit" && await texte(m, "trouve") === "A répondu : Léa. On attend : Papa, Mamie."), [await etats(s), await texte(m, "trouve")]);
  await choisir(lea, bon); await choisir(papa, bon); await choisir(mamie, faux(bon));
  controle("tout le monde a répondu, rien n'est révélé", await attendre(async () => /^Tout le monde a répondu, \d+ secondes?$/.test(await texte(s, "temps")) && /^Tout le monde a répondu/.test(await info(m))) && await s.evaluate(() => !G.vu));
  const avant = service.journal.filter(x => x.ch && x.ch.startsWith("bt:") && x.name === "etat" && x.data.quiz && x.data.quiz.id);
  controle("aucun message aux joueurs ne trahit la réponse", avant.length > 3 && avant.every(x => !x.data.quiz.vu && Object.keys(x.data.quiz).sort().join() === "choix,clos,decs,id,marche,q,qd,recus,reste"), avant.at(-1));
  await appuyer(m, "suite");
  controle("changement d'avis compté, deux gagnants à 1 point", await attendre(() => s.evaluate(() => G.vu && G.j.map(j => j.s).join() === "1,1,0")) && await memesScores(s, m), await s.evaluate(() => G.j.map(j => j.s)));
  controle("révélation : salon", await etats(s) === "+1,+1,Raté" && await s.$$eval("#propos .bon", l => l.length) === 1 && await texte(s, "titre") === await s.evaluate(() => CH[G.ch].a), await etats(s));
  controle("révélation : joueurs et maître du jeu", await attendre(async () => await info(lea) === "Bravo, 1 point !" && await info(mamie) === "Raté, 0 point" && await texte(m, "trouve") === "Léa : +1. Papa : +1. Mamie : Raté."), [await info(lea), await info(mamie), await texte(m, "trouve")]);
  await s.click('#joueurs [data-i="2"][data-d="1"]'); controle("score corrigé à la main", await memesScores(s, m) && await s.evaluate(() => G.j[2].s) === 1);

  await appuyer(m, "suite"); await ouverte(s, lea, papa, mamie); [bon] = await bonne(s);
  await appuyer(m, "lire"); await attendre(() => s.evaluate(() => son.paused && !qz.depuis));
  const t1 = await s.evaluate(() => restant()); await s.waitForTimeout(700);
  controle("pause : le temps s'arrête partout", await s.evaluate(() => restant()) === t1 && /en pause$/.test(await texte(lea, "temps")) && /en pause$/.test(await info(m)));
  await choisir(lea, bon); await s.click("#debut"); await attendre(() => s.evaluate(() => !!qz.depuis));
  controle("réécouter ne redonne pas de temps", await s.evaluate(() => restant()) <= t1);
  await papa.evaluate(() => dispatchEvent(new Event("offline")));
  controle("joueur déconnecté, signalé", await attendre(async () => (await etats(s)).split(",")[1] === "Déconnecté" && /Déconnecté : Papa/.test(await texte(m, "trouve"))), await etats(s));
  await choisir(mamie, bon);
  controle("on n'attend plus l'absent", await attendre(async () => /^Tout le monde/.test(await texte(s, "temps"))));
  await papa.evaluate(() => dispatchEvent(new Event("online"))); await ouverte(s, papa); await choisir(papa, bon);
  controle("revenu, il répond", await attendre(async () => await etats(s) === "A répondu,A répondu,A répondu"), await etats(s));
  /* le salon oublie Papa un instant, comme juste après une coupure : sa réponse est d'abord ignorée */
  await s.evaluate(() => { window.idPapa = bz.pris["Papa"]; delete bz.pris["Papa"] }); await choisir(papa, faux(bon)); await s.waitForTimeout(300);
  const perdue = await s.evaluate(i => { const x = qz.reps["Papa"].r !== i; bz.pris["Papa"] = idPapa; return x }, faux(bon));
  controle("réponse ignorée : renvoyée toute seule", perdue && await attendre(() => s.evaluate(i => qz.reps["Papa"].r === i, faux(bon)), 3000)); await choisir(papa, bon); await attendre(() => s.evaluate(i => qz.reps["Papa"].r === i, bon));
  await mamie.reload(); await ouverte(s, mamie);
  controle("téléphone rechargé : réponse gardée", await attendre(async () => await info(mamie) === "Réponse déjà reçue. Vous pouvez la changer."), await info(mamie));
  await fin(s);
  controle("temps écoulé : réponses closes, rien n'est révélé", await attendre(async () => await texte(s, "temps") === "Temps écoulé" && await info(m) === "Temps écoulé" && await info(lea) === "Votre réponse est enregistrée." && !await lea.$eval("#reps button", b => b.disabled === false)) && await s.evaluate(() => !G.vu));
  await s.waitForTimeout(1100); await mamie.evaluate(i => canal.publish("repondre", { id: partie.quiz.id, r: i, d: null, k: 1 }), faux(bon)); await s.waitForTimeout(300);
  await s.click("#suite");
  controle("réponse tardive refusée ; révélation depuis le salon", await s.evaluate(() => G.j.map(j => j.s).join()) === "2,2,2", await s.evaluate(() => G.j.map(j => j.s)));

  await s.click("#suite"); await ouverte(s, lea); const props = await s.evaluate(() => G.qcm.join()); await choisir(lea, 0); await attendre(async () => /^A rép/.test(await etats(s)));
  await s.reload(); await attendre(() => s.evaluate(() => !!bz && Object.keys(bz.pris).length === 3), 9000); await s.click("#reprendre");
  controle("salon rechargé : mêmes propositions, réponses effacées", await attendre(() => s.evaluate(p => !!qz && G.qcm.join() === p && !Object.keys(qz.reps).length && restant() === 20000, props)) && await attendre(async () => await info(lea) === "Attendez la musique."), await info(lea));
  await s.click("#play"); await ouverte(s, lea); await s.click("#suite");
  controle("sans réponse : 0 point", await attendre(async () => await info(lea) === "Pas de réponse, 0 point") && await etats(s) === "Pas de réponse,Pas de réponse,Pas de réponse");
  await s.click("#categorie"); await s.click('#regles [data-k="dec"]'); await s.click("#reprendre"); await ouverte(s, lea, papa, mamie);
  let dec; [bon, dec] = await bonne(s);
  controle("bonus : décennies choisies à l'accueil", await lea.$$eval("#decs button", l => l.length) === 6 && await visible(s, "propdecs"));
  await choisir(lea, bon); controle("bonus : décennie réclamée", await attendre(async () => await info(lea) === "Il reste la décennie à choisir." && /^Réfléchit/.test(await etats(s))), await info(lea));
  await choisir(lea, dec, "decs"); await choisir(papa, dec, "decs"); await choisir(mamie, faux(bon)); await choisir(mamie, (dec + 1) % 6, "decs");
  controle("bonus : deux choix pour avoir répondu", await attendre(async () => await etats(s) === "A répondu,Réfléchit,A répondu"), await etats(s));
  const base = await s.evaluate(() => G.j.map(j => j.s)); await s.click("#suite");
  controle("bonus : 2, 1 et 0 point", JSON.stringify(await s.evaluate(() => G.j.map(j => j.s))) === JSON.stringify([base[0] + 2, base[1] + 1, base[2]]) && await attendre(async () => await info(lea) === "Bravo, 2 points !"));
  await s.click("#quitter"); await s.click("#quitter");
  controle("podium annoncé aux joueurs", await attendre(async () => await info(papa) === await texte(s, "gagnant")), await info(papa));
  const r = await s.evaluate(() => G.liste.map(x => x.r.map(p => p[0] + ":" + p[1].join("+")).join(" ")));
  controle("récapitulatif : pas d'artiste, gagnants exacts", r.length === 4 && r[0] === "Titre:Léa+Papa" && r[3] === "Titre:Léa Décennie:Léa+Papa", r);

  await s.click("#manche"); await s.click('#regles [data-k="buzz"]');
  controle("retour aux buzzers sans rescanner", await presse() === "dec,buzz" && await attendre(async () => await visible(lea, "buzz") && !await visible(lea, "quiz")));
  await s.click("#reprendre"); await attendre(() => actif(lea, "buzz"));
  controle("jeu normal : jugement et buzzers rendus", await s.$$eval("#joueurs [data-p]", l => l.length) === 9 && !await visible(s, "qcm") && await texte(lea, "buzz") === "BUZZ !");

  /* tirage des propositions sur tout le catalogue */
  const bilan = await s.evaluate(() => { const ko = [], places = [0, 0, 0, 0]; const g = G, d = cfg.dec; for (const dec of [false, true]) { cfg.dec = dec; for (const id in CH) { G = { ...g, faits: Object.keys(CH).filter(() => Math.random() < .3) }; const l = proposer(CH[id]); if (l.length !== 4 || new Set(l.map(net)).size !== 4 || l.filter(x => x === CH[id].a).length !== 1 || !l.every(a => CH[id].th.ch.some(c => c.a === a))) ko.push(id); places[l.indexOf(CH[id].a)]++ } } G = g; cfg.dec = d; return { ko, places } });
  controle("610 titres : quatre réponses différentes, une seule bonne", !bilan.ko.length, bilan.ko.slice(0, 5));
  controle("bonne réponse à une place variable", bilan.places.every(n => n > 200), bilan.places);

  const h = await salon({ quiz: true, noms: ["Léa"] }); const seule = await joindre(h, "Léa"); await h.click("#go"); await ouverte(h, seule);
  await h.evaluate(() => dispatchEvent(new Event("offline")));
  controle("salon hors ligne : signalé, la partie peut avancer", await attendre(async () => await texte(h, "buzzers") === "Quiz hors ligne"), await texte(h, "buzzers"));
  await h.click("#suite"); controle("révélation hors ligne", await h.evaluate(() => G.vu));
  await h.click("#categorie"); await h.click("#reprendre"); controle("reprise hors ligne refusée, avec la raison", /Internet/.test(await msg(h)), await msg(h));
});
