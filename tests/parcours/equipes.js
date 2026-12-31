/* Vraies équipes : rejoindre, buzzer, capitaine, quiz, coup de pouce, reprise et palmarès. */
const { parcours } = require("../outils/navigateur.js");
parcours(async ({ controle, attendre, salon, buzzer, info, visible, actif, appuyer, pret, connecter }) => {
  const s = await salon({ noms: ["Léa", "Papa"], buzz: true, mj: true }), m = await connecter(s);
  const code = await attendre(() => s.evaluate(() => bz.enligne && bz.code)), fermer = () => s.evaluate(() => { $("qr").close(); $("qrmj").close() });
  await fermer();
  const texte = (p, id) => p.$eval("#" + id, e => e.textContent), eq = () => s.evaluate(() => Object.fromEntries(Object.entries(bz.eq).map(([n, l]) => [n, l.map(x => x[1]).join()])));
  const prenom = async (p, x) => { await p.locator("#prenom").waitFor(); await p.fill("#p", x); await p.click("#prenom button") };
  const equipe = (p, n) => p.locator("#noms button:not(:disabled)", { hasText: n }).click();
  const joueur = async (x, n) => { const p = await buzzer(code); await prenom(p, x); await equipe(p, n); await attendre(() => p.evaluate(() => dedans())); return p };

  /* accueil */
  await s.click('#mode [data-eq="1"]');
  controle("liste propre aux équipes", await s.evaluate(() => cfg.noms.length === 0 && cfg.reserve.join() === "Léa,Papa"));
  const ajouter = async n => { await s.fill("#nom", n); await s.click("#ajout button") };
  await ajouter("Les Rennes"); await s.click("#go");
  controle("une seule équipe : refusé", /au moins deux équipes/.test(await texte(s, "msg")));
  for (const n of ["Les Lutins", "Les Flocons", "D", "E", "F"]) await ajouter(n); await ajouter("G");
  controle("six équipes au plus", await s.evaluate(() => cfg.noms.length) === 6 && /6 équipes maximum/.test(await texte(s, "msg")));
  for (let i = 0; i < 3; i++) await s.locator('#liste [data-i="3"]').click();
  await s.fill("#nom", "");

  /* rejoindre */
  const lea = await joueur("Léa", "Les Rennes"), hugo = await joueur("Hugo", "Les Rennes"), tom = await joueur("Tom", "Les Lutins");
  controle("membres au salon, capitaine en tête", await attendre(async () => /2 téléphones : Léa \(capitaine\), Hugo/.test(await texte(s, "liste"))) && /3 téléphones connectés/.test(await texte(s, "telephones")));
  const autre = await buzzer(code); await prenom(autre, "léa"); await equipe(autre, "Les Rennes");
  controle("prénom déjà pris dans l'équipe", await attendre(async () => /déjà pris dans cette équipe/.test(await info(autre))) && await visible(autre, "prenom"));
  await prenom(autre, "Nina"); await equipe(autre, "Les Flocons"); await attendre(async () => (await eq())["Les Flocons"] === "Nina");
  await autre.click("#changer"); await equipe(autre, "Les Lutins");
  controle("changer d'équipe", await attendre(async () => { const e = await eq(); return e["Les Lutins"] === "Tom,Nina" && !e["Les Flocons"] }));

  await autre.evaluate(() => canal.publish("rejoindre", { nom: "__proto__", p: "X" })); await s.waitForTimeout(200);
  controle("équipe inconnue : ignorée", (await eq())["Les Lutins"] === "Tom,Nina");

  /* buzzers */
  await s.click("#go"); await pret(s, m);
  controle("membres sur les cartes", await s.$$eval(".joueur .mbr", l => l.map(e => e.textContent).join("|")) === "Léa, Hugo|Tom, Nina|");
  controle("seule l'équipe sans téléphone est à désigner", await attendre(async () => await m.$$eval("#noms button", l => l.map(b => b.textContent).join()) === "Les Flocons"));
  const ouvert = async p => await actif(p, "buzz") && await texte(p, "buzz") === "BUZZ !";
  await attendre(() => ouvert(hugo)); await attendre(() => ouvert(tom)); await Promise.all([hugo.click("#buzz"), tom.click("#buzz").catch(() => {})]);
  await attendre(() => s.evaluate(() => !!bz.gagnant)); const [g, q] = await s.evaluate(() => [bz.gagnant, bz.qui]);
  controle("deux buzz ensemble : un gagnant, bon prénom, bonne équipe", g === { Hugo: "Les Rennes", Tom: "Les Lutins" }[q], [g, q]);
  controle("salon", await attendre(async () => await texte(s, "titre") === q + " a buzzé !" && await texte(s, "artiste") === "Pour " + g));
  controle("maître du jeu", await attendre(async () => await info(m) === `${q} a buzzé pour ${g} !`));
  const [lui, ami, rival] = q === "Hugo" ? [hugo, lea, tom] : [tom, autre, lea];
  controle("les trois téléphones", await attendre(async () => /à vous de répondre/.test(await texte(lui, "buzz")) && await texte(ami, "buzz") === q + " répond pour vous" && await texte(rival, "buzz") === `${q} a buzzé pour ${g}`));
  await appuyer(m, "faux");
  controle("toute l'équipe bloquée, pas les autres", await attendre(async () => /Équipe bloquée [45] s/.test(await texte(ami, "buzz")) && /Équipe bloquée/.test(await texte(lui, "buzz")) && await ouvert(rival)));
  await ami.evaluate(() => canal.publish("buzz", { manche: partie.manche })); await s.waitForTimeout(300);
  controle("buzz forcé d'un équipier bloqué : refusé", await s.evaluate(() => !bz.gagnant));
  controle("question réaffichée au salon", /Quel titre/.test(await texte(s, "artiste")));
  await rival.click("#buzz"); await attendre(() => visible(m, "faux")); await m.locator("#choix button").first().click(); await appuyer(m, "valider");
  const but = await rival.evaluate(() => moi.nom);
  controle("le point va à l'équipe", await attendre(() => s.evaluate(n => G.j.find(j => j.nom === n).s === 1, but)));

  /* mode de la partie en pause */
  await s.click("#categorie"); await s.click('#mode [data-eq=""]');
  controle("retour à chacun pour soi : liste retrouvée, reprise masquée", await s.evaluate(() => cfg.noms.join()) === "Léa,Papa" && !await visible(s, "reprendre") && /choisissez « En équipes »/.test(await texte(s, "scores")));
  controle("téléphones : retour aux noms", await attendre(async () => await tom.$$eval("#noms button", l => l.map(b => b.textContent).join()) === "Léa,Papa"));
  await s.click('#mode [data-eq="1"]'); controle("reprise de nouveau possible", await visible(s, "reprendre"));
  for (const [p, n] of [[lea, "Les Rennes"], [hugo, "Les Rennes"], [tom, "Les Lutins"], [autre, "Les Lutins"]]) { await equipe(p, n); await attendre(() => p.evaluate(() => dedans())) }

  /* rechargement : capitaines retrouvés même s'ils ne sont pas les premiers à revenir */
  await s.reload(); await attendre(() => s.evaluate(() => bz && bz.enligne)); await s.waitForTimeout(500);
  controle("salon rechargé : équipes et capitaines gardés", await attendre(async () => { const e = await eq(); return e["Les Rennes"] === "Léa,Hugo" && e["Les Lutins"] === "Tom,Nina" }), await eq());

  /* quiz */
  await s.click('#regles [data-k="quiz"]'); await fermer(); await s.click('#regles [data-k="dec"]'); await s.locator('#liste [data-i="2"]').click();
  await s.locator('#liste [data-t="1"][data-v="1"]').click(); await s.click("#reprendre");
  controle("téléphone manquant : la partie attend", /Il manque 1 téléphone chez Les Lutins\./.test(await texte(s, "msg"))); await fermer();
  await s.locator('#liste [data-t="1"][data-v="-1"]').click(); await s.click("#reprendre");
  await attendre(() => hugo.evaluate(() => !!partie.quiz.id));
  controle("équipier : réponses visibles, non modifiables", await attendre(async () => await hugo.$$eval("#quiz button", l => l.length > 4 && l.every(b => b.disabled)) && await info(hugo) === "Léa, capitaine, répond pour l'équipe."));
  await hugo.evaluate(() => canal.publish("repondre", { id: partie.quiz.id, r: 0, d: 0, k: 1 })); await s.waitForTimeout(300);
  controle("réponse forcée d'un équipier : refusée par le salon", await s.evaluate(() => !qz.reps["Les Rennes"]));
  await hugo.evaluate(() => canal.publish("capitaine", { a: moi.id })); await s.waitForTimeout(300);
  controle("rôle pris de force : refusé", (await eq())["Les Rennes"] === "Léa,Hugo");
  await lea.locator("#reps button").nth(1).click();
  controle("l'équipier voit le choix", await attendre(async () => await hugo.$eval("#reps .choisi", b => b.dataset.i) === "1" && /Léa a répondu/.test(await info(hugo))));
  await lea.click("#passer"); await lea.locator("#noms button", { hasText: "Hugo" }).click();
  controle("rôle passé, choix gardé", await attendre(async () => (await eq())["Les Rennes"] === "Hugo,Léa" && !await hugo.$eval("#reps button", b => b.disabled) && await lea.$eval("#reps button", b => b.disabled)) && await s.evaluate(() => qz.reps["Les Rennes"].r) === 1);
  await hugo.locator("#decs button").first().click();
  controle("le nouveau capitaine complète sans effacer", await attendre(() => s.evaluate(() => { const x = qz.reps["Les Rennes"]; return x.r === 1 && x.d === 0 })));
  await hugo.context().close();
  controle("capitaine parti : remplacé, il peut répondre", await attendre(async () => (await eq())["Les Rennes"] === "Léa" && !await lea.$eval("#reps button", b => b.disabled)));
  const bon = await s.evaluate(() => G.qcm.indexOf(CH[G.ch].a)); await lea.locator("#reps button").nth(bon).click(); await attendre(() => s.evaluate(b => qz.reps["Les Rennes"].r === b, bon));
  const messages = await tom.evaluate(() => JSON.stringify(partie.quiz)); controle("bonne réponse absente avant la révélation", !/"vu":|"bon"/.test(messages));
  const avant = await s.evaluate(() => G.j[0].s); await s.click("#suite");
  controle("points de l'équipe", await s.evaluate(a => G.j[0].p[0] === 1 && G.j[0].s === a + 1 + G.j[0].p[1], avant) && await attendre(async () => /Bravo/.test(await info(lea))));

  /* coup de pouce */
  await s.click("#categorie"); await s.click('#regles [data-k="pouce"]'); await fermer(); await s.click("#reprendre"); await attendre(() => actif(s, "pouce")); await s.click("#pouce");
  controle("coup de pouce : le capitaine répond, pas l'équipier", await attendre(async () => !await tom.$eval("#reps button", b => b.disabled) && await autre.$eval("#reps button", b => b.disabled)));

  /* fin et palmarès */
  await s.evaluate(() => { ecrire("bt2-palmares", [{ id: 5, fin: 1e12, n: 10, j: [{ nom: "Les Rennes", s: 3 }, { nom: "Tom", s: 1 }] }]); G.j[0].s = 9; finir() });
  controle("podium", await texte(s, "gagnant") === "Victoire : Les Rennes !" && await attendre(async () => /Les RennesLéa9/.test((await texte(s, "podium")).replace(/\s/g, "").replace("LesRennes", "Les Rennes"))), await texte(s, "podium"));
  const gagnant = await s.evaluate(() => { const t = $("gagnant").textContent; G.j[1].s = 9; finir(); const e = $("gagnant").textContent; G.j[1].s = 0; finir(); return [t, e] });
  controle("égalité entre équipes", gagnant[1] === "Égalité entre Les Rennes et Les Lutins !", gagnant);
  await s.click("#voirpalmares");
  controle("palmarès : équipe distincte d'un joueur du même nom", await s.$$eval("#victoires li", l => l.filter(e => /Les Rennes/.test(e.textContent)).map(e => /Équipe/.test(e.textContent)).sort().join()) === "false,true" && /équipe gagnante : Les Rennes/.test(await texte(s, "soirees")));
});
