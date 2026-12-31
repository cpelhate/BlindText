/* Récapitulatif de la partie et palmarès, sans téléphone. */
const { parcours, SALON } = require("../outils/navigateur.js");
const plusFaible = require("../outils/contraste.js");
parcours(async ({ controle, attendre, salon }) => {
  const noms = ["Léa", "Papa", "Mamie"], s = await salon({ noms, dec: true });
  const chanson = () => attendre(() => s.evaluate(() => !!G.ch && !G.vu && !$("suite").disabled));
  const donner = (i, p) => s.click(`#joueurs [data-i="${i}"][data-p="${p}"]`);
  const passer = async () => { await s.click("#suite"); await s.click("#suite") };
  const terminer = async () => { await s.click("#quitter"); await s.click("#quitter"); await attendre(() => s.evaluate(() => !$("fin").hidden)) };
  const lignes = () => s.$$eval("#lc li", l => l.map(e => ({ titre: e.querySelector("strong").textContent, qui: [...e.querySelectorAll(".qui")].map(x => x.textContent).join(" / "), manque: (e.querySelector(".manque") || {}).textContent || "", vu: !e.hidden })));
  const classement = () => s.evaluate(() => JSON.parse(localStorage["bt2-palmares"] || "[]"));
  const titres = [], noterTitre = async () => titres.push(await s.evaluate(() => CH[G.ch].a));

  await s.click("#verspalmares");
  controle("palmarès vide annoncé", await s.evaluate(() => !$("sanspartie").hidden && $("avecparties").hidden));
  await s.click("#retourpalmares"); await s.click("#go");
  await chanson(); await noterTitre(); await donner(0, 0); await donner(0, 1); await donner(1, 2); await passer();
  await chanson(); await noterTitre(); await donner(0, 0); await s.click("#suite"); await donner(0, 0); await donner(2, 0); await s.click("#suite");
  await chanson(); const change = await s.evaluate(() => G.ch); await s.click("#passer"); await attendre(() => s.evaluate(c => G.ch && G.ch !== c, change));
  await noterTitre(); await passer();
  await chanson(); await s.click('#joueurs [data-i="0"][data-d="1"]'); await terminer();
  await s.click("#voirliste");
  const l = await lignes();
  controle("trois chansons, dans l'ordre", l.map(x => x.titre).join() === titres.join(), [l, titres]);
  controle("tout trouvé, par joueur", l[0].qui === "Léa : titre, artiste / Papa : décennie" && !l[0].manque, l[0]);
  controle("correction après la réponse prise en compte", l[1].qui === "Mamie : titre" && l[1].manque === "Pas trouvé : artiste, décennie", l[1]);
  controle("personne n'a trouvé", !l[2].qui && l[2].manque === "Personne n'a trouvé");
  controle("bilan", await s.$eval("#bilanliste", e => e.textContent) === "3 chansons, 4 réponses trouvées sur 9.");
  await s.click('#filtre [data-f="non"]');
  controle("filtre", (await lignes()).map(x => x.vu).join() === "false,true,true");
  const joue = i => s.evaluate(i => !son.paused && [...$("lc").children].findIndex(e => e.querySelector("path").getAttribute("d").startsWith("M5")) === i, i);
  await s.click('#filtre [data-f=""]');
  await s.click("#lc li:nth-child(1) button"); const un = await attendre(() => joue(0));
  await s.click("#lc li:nth-child(2) button"); const deux = await attendre(() => joue(1));
  await s.click("#lc li:nth-child(2) button");
  controle("un extrait à la fois, et pause", un && deux && await attendre(() => s.evaluate(() => son.paused)));
  await s.click("#lc li:nth-child(1) button"); await attendre(() => joue(0)); await s.click("#retourliste");
  controle("retour au podium, musique arrêtée", await s.evaluate(() => son.paused && !$("fin").hidden));

  /* Léa 3 (dont un bonus), Papa 1, Mamie 1 */
  const [p1] = await classement();
  controle("partie au palmarès", p1.n === 3 && p1.j.map(j => j.nom + j.s).join() === "Léa3,Papa1,Mamie1", p1);
  await s.reload();
  await s.click("#versliste");
  controle("récapitulatif après rechargement", (await lignes()).length === 3);
  await s.click("#retourliste");
  controle("retour à l'accueil", await s.evaluate(() => !$("accueil").hidden));
  await s.evaluate(() => { cfg.dec = false; ecrire("bt2-cfg", cfg) }); await s.reload();
  await s.click("#reprendre"); await chanson(); await donner(1, 0); await donner(1, 1);
  await s.click("#categorie"); await s.click('#themes [data-t="fi"]'); await s.click('#regles [data-k="dec"]'); await s.click("#reprendre");
  await chanson(); await s.click("#suite"); await terminer(); await s.click("#voirliste");
  const m = await lignes();
  controle("changement de disques : chanson quittée notée avec ses propres règles", m.length === 5 && m[3].qui === "Papa : titre, artiste" && !m[3].manque && m[4].manque === "Personne n'a trouvé", m);
  await s.click("#retourliste");
  const c2 = await classement();
  controle("suite : même partie, score final, égalité", c2.length === 1 && c2[0].id === p1.id && c2[0].n === 5 && c2[0].j.map(j => j.s).join() === "3,3,1", c2);

  await s.click("#revanche"); await s.click("#go"); await chanson(); await terminer();
  controle("aucun point : rien au palmarès, pas de liste", (await classement()).length === 1 && await s.evaluate(() => $("voirliste").hidden));
  await s.click("#revanche"); await s.evaluate(() => { cfg.noms = ["LÉA", "Tom"]; ecrire("bt2-cfg", cfg) }); await s.reload();
  await s.click("#go"); await chanson(); await donner(0, 0); await s.click("#suite"); await terminer(); await s.click("#voirpalmares");
  const cases = () => s.$$eval("#victoires li", l => l.map(e => e.textContent).join());
  controle("victoires : égalité comptée pour chacun, majuscules ignorées", await cases() === "LÉA2victoires sur 2 parties,Papa1victoire sur 1 partie,Tom0victoire sur 1 partie,Mamie0victoire sur 1 partie", await cases());
  const parties = await s.$$eval("#soirees li", l => l.map(e => e.querySelector("strong").textContent.replace(/^.*?, /, "") + "|" + e.querySelector("small").textContent));
  controle("parties, la plus récente d'abord", parties.join() === "LÉA gagne|1 chanson. LÉA 1, Tom 0,égalité entre Léa et Papa|5 chansons. Léa 3, Papa 3, Mamie 1", parties);
  await s.click("#soirees li:first-child button"); const encore = (await classement()).length; await s.click("#soirees li:first-child button");
  controle("retirer au second appui", encore === 2 && (await classement()).length === 1 && await cases() === "Léa1victoire sur 1 partie,Papa1victoire sur 1 partie,Mamie0victoire sur 1 partie");

  /* partie commencée avant cette version : ni identifiant ni liste */
  await s.click("#retourpalmares"); await s.click("#revanche"); await s.click("#go"); await chanson(); await donner(1, 0); await passer(); await chanson(); await s.click("#categorie");
  await s.evaluate(() => { const p = lire("bt2-partie"); delete p.id; delete p.liste; ecrire("bt2-partie", p) }); await s.reload();
  await s.click("#reprendre"); await chanson(); await donner(1, 0); await s.click("#suite"); await terminer();
  controle("ancienne partie : scores gardés", (await classement()).at(-1).j.map(j => j.s).join() === "0,2" && (await classement()).at(-1).n === 2);
  await s.click("#voirliste"); controle("ancienne partie : liste des chansons suivantes", (await lignes()).length === 1);

  /* sauvegarde : fichier enregistré, puis ouvert ici ou ailleurs */
  const partie = (id, fin, plus = {}) => ({ id, fin, n: 10, j: [{ nom: "Léa", s: 3 }, { nom: "Tom", s: 1 }], ...plus });
  const f = await salon({ noms }), stock = () => f.evaluate(() => lire("bt2-palmares", [])), nu = l => JSON.stringify(l.map(({ enr, ...p }) => p));
  const poser = async l => { await f.evaluate(l => { ecrire("bt2-palmares", l); localStorage.removeItem("bt2-palmares-enr") }, l); await f.reload(); await f.click("#verspalmares") };
  const msg = () => f.$eval("#msgpal", e => e.textContent), rappel = () => f.$eval("#rappelpal", e => e.textContent);
  const ouvrir = async x => { await f.evaluate(() => { $("msgpal").textContent = "" }); await f.setInputFiles("#fichierpal", { name: "x.json", mimeType: "application/json", buffer: Buffer.from(typeof x === "string" ? x : JSON.stringify({ version: 1, palmares: x })) }); await attendre(msg); return msg() };
  const jour = await f.evaluate(() => new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }));
  await poser([]);
  controle("sauvegarde, sans partie : seulement ouvrir", await f.evaluate(() => $("sauverpal").hidden && !!$("ouvrirpal").offsetParent) && await rappel() === "Vous avez joué sur un autre ordinateur ? Ouvrez le fichier enregistré là-bas.", await rappel());
  const paire = [partie(1, 1e12), partie(2, 2e12 - 4e11, { eq: true })];
  await poser(paire); controle("jamais enregistré", await rappel() === "2 parties à enregistrer.", await rappel());
  const [recu] = await Promise.all([f.waitForEvent("download"), f.click("#sauverpal")]), texte = require("node:fs").readFileSync(await recu.path(), "utf8");
  controle("fichier daté, sans marque interne", /^palmares-\d{4}-\d\d-\d\d\.json$/.test(recu.suggestedFilename()) && JSON.stringify(JSON.parse(texte)) === JSON.stringify({ version: 1, palmares: paire }), [recu.suggestedFilename(), texte]);
  controle("tout est enregistré, même après rechargement", await rappel() === `Dernier enregistrement : ${jour}. Tout est enregistré.` && await f.reload().then(() => f.click("#verspalmares")).then(rappel) === `Dernier enregistrement : ${jour}. Tout est enregistré.`, await rappel());
  controle("même fichier rouvert : rien en double", await ouvrir(texte) === "0 partie ajoutée, 2 déjà présentes." && nu(await stock()) === nu(paire), await msg());
  await f.evaluate(() => { G = { id: 2, liste: [1, 2, 3], j: [{ nom: "Léa", s: 9 }] }; classer(); G = null; palmares() });
  controle("partie continuée : de nouveau à enregistrer", await rappel() === `Dernier enregistrement : ${jour}. 1 partie à enregistrer.`, await rappel());
  const continuee = await stock();
  controle("fichier plus ancien : la partie continuée reste", await ouvrir(texte) === "0 partie ajoutée, 2 déjà présentes." && nu(await stock()) === nu(continuee) && /1 partie à enregistrer/.test(await rappel()), [await msg(), await stock()]);
  await poser(paire);
  controle("fichier plus récent : la partie est mise à jour", await ouvrir(continuee) === "0 partie ajoutée, 1 déjà présente, 1 mise à jour." && nu(await stock()) === nu(continuee), [await msg(), await stock()]);
  await poser([]); await ouvrir(texte);
  controle("autre ordinateur : même palmarès, déjà enregistré", nu(await stock()) === nu(paire) && await rappel() === "Tout est enregistré." && (await f.$$("#soirees li")).length === 2, [await stock(), await rappel()]);
  await poser([partie(5, 1.1e12)]);
  controle("deux ordinateurs réunis, dans l'ordre des dates", await ouvrir([...paire].reverse()) === "2 parties ajoutées." && (await stock()).map(p => p.id).join() === "1,5,2" && await rappel() === "1 partie à enregistrer.", [await msg(), await stock()]);
  await poser(Array.from({ length: 199 }, (_, i) => partie(100 + i, 1.2e12 + i)));
  controle("200 parties au plus, les plus récentes", await ouvrir([partie(1, 1e12), partie(2, 1.3e12), partie(3, 1.31e12)]) === "2 parties ajoutées. 2 trop anciennes laissées de côté : le palmarès garde 200 parties." && (await stock()).length === 200 && (await stock())[0].id === 101 && (await stock()).at(-1).id === 3, [await msg(), (await stock()).length]);
  await poser(paire);
  const bonne = partie(7, 1.1e12), refus = [], j = bonne.j[0];
  for (const x of ["abîmé{", "null", "[]", '{"version":2,"palmares":[]}', '{"version":1,"chansons":[]}', [bonne, null], [{ ...bonne, id: '7"><img>' }], [{ ...bonne, id: 0 }], [{ ...bonne, id: 1.5 }], [{ ...bonne, fin: "hier" }], [{ ...bonne, fin: 9e15 }], [{ ...bonne, fin: Date.now() + 2 * 864e5 }], [{ ...bonne, n: -1 }], [{ ...bonne, j: [] }], [{ ...bonne, j: [j, j] }], [{ ...bonne, j: Array.from({ length: 11 }, (_, i) => ({ nom: "J" + i, s: 1 })) }], [{ ...bonne, j: [{ ...j, nom: " " }] }], [{ ...bonne, j: [{ ...j, nom: "x".repeat(15) }] }], [{ ...bonne, j: [{ ...j, nom: 5 }] }], [{ ...bonne, j: [{ ...j, s: "3" }] }], [{ ...bonne, j: [null] }], " ".repeat(1e6) + texte]) if (await ouvrir(x) !== "Ce fichier n'est pas un palmarès du blind test, ou il est abîmé. Rien n'a changé." || JSON.stringify(await stock()) !== JSON.stringify(paire)) refus.push([JSON.stringify(x).slice(0, 80), await msg()]);
  controle("fichiers abîmés, piégés ou d'une autre liste refusés en entier", !refus.length, refus);
  await ouvrir([{ ...bonne, autre: 1, j: [{ nom: "<b>x</b>", s: -2, autre: 1 }] }]);
  controle("nom piégé affiché tel quel, champs inconnus écartés", await f.evaluate(() => !document.querySelector("#palmares li b:not(.gros)") && /<b>x<\/b> -2/.test($("soirees").textContent)) && !JSON.stringify(await stock()).includes("autre"), await stock());
  await f.click("#retourpalmares"); await f.click("#verspalmares"); controle("message effacé au retour sur la page", await msg() === "");

  /* cas le plus chargé : 30 chansons, 10 joueurs */
  const large = await salon({ noms: ["Léa", "Papa", "Mamie", "Tom", "Julie", "Hugo", "Tata Anne", "Papi", "Zoé", "Les cousins ok"], themes: ["ch"], nb: 30 });
  await large.evaluate(() => { const l = Object.values(CH).filter((c, i) => i % 19 === 0).slice(0, 30), j = cfg.noms.map((nom, i) => ({ nom, c: COUL[i], s: 10 - i, p: [0, 0] })); ecrire("bt2-partie", { j, fini: true, no: 30, total: 30, pool: [], sig: "", liste: l.map((c, i) => ({ id: c.id, r: c.th.pts.map((p, x) => [p, (i + x) % 4 ? [j[(i * 3 + x) % 10].nom] : []]) })) }); ecrire("bt2-palmares", [0, 1, 2].map(k => ({ id: k + 1, fin: Date.now() - k * 864e5, n: 30, j: j.map(({ nom, s }) => ({ nom, s: k === 1 ? 3 : s })) }))) });
  const deborde = () => large.evaluate(() => [...document.querySelectorAll("main:not([hidden]) *")].filter(e => e.scrollWidth > e.clientWidth + 1 && e.clientWidth && getComputedStyle(e).display !== "inline").map(e => e.id || e.className || e.tagName).join() + (document.documentElement.scrollWidth > innerWidth ? " page" : ""));
  for (const taille of [SALON, { width: 390, height: 844 }]) {
    await large.setViewportSize(taille); await large.reload();
    await large.click("#versliste"); controle(`30 chansons, ${taille.width} px : rien ne déborde`, !await deborde(), await deborde());
    if (process.env.CAPTURES) await large.screenshot({ path: `${process.env.CAPTURES}/liste-${taille.width}.png` });
    await large.click("#retourliste"); await large.click("#verspalmares"); controle(`palmarès, ${taille.width} px : rien ne déborde`, !await deborde(), await deborde());
    await large.setInputFiles("#fichierpal", { name: "x.json", mimeType: "application/json", buffer: Buffer.from("non") }); await attendre(() => large.$eval("#msgpal", e => e.textContent));
    const [r, x] = await large.evaluate(plusFaible); controle(`palmarès, ${taille.width} px : contraste d'au moins 4,5`, r >= 4.5 && !await deborde(), [r.toFixed(2), x]);
    if (process.env.CAPTURES) await large.screenshot({ path: `${process.env.CAPTURES}/palmares-${taille.width}.png` });
  }
});
