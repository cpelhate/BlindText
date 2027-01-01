/* Ambiances, titre du jeu et disque « Chansons de Noël ». */
const { parcours, SALON } = require("../outils/navigateur.js");
const plusFaible = require("../outils/contraste.js");
const fs = require("fs"), path = require("path");
parcours(async ({ controle, attendre, salon, ouvrir }) => {
  const fond = p => p.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const FONDS = { annee: "rgb(247, 245, 253)", noel: "rgb(244, 250, 246)", anniv: "rgb(255, 246, 249)", ete: "rgb(242, 250, 253)" };
  const choisir = (p, a) => p.click(`#ambiances [data-a="${a}"]`), nom = p => p.$eval("#nomjeu", e => e.textContent);
  const disques = p => p.$$eval("#themes button", l => l.map(b => b.dataset.t + (b.getAttribute("aria-pressed") === "true" ? "*" : "")).join());

  /* première ouverture, à trois dates */
  for (const [date, a, titre] of [["2026-12-05", "noel", "Le blind test de Noël"], ["2027-01-01", "annee", "Le grand blind test"], ["2027-07-14", "annee", "Le grand blind test"]]) {
    const p = await ouvrir("/index.html", SALON, date);
    controle(`première ouverture le ${date}`, await fond(p) === FONDS[a] && await nom(p) === titre && await p.title() === titre && (await disques(p)).includes("no") === (a === "noel"), [await fond(p), await nom(p), await disques(p)]);
    if (date.startsWith("2027-01")) { await choisir(p, "noel"); await p.reload(); controle("choix gardé, même hors décembre", await fond(p) === FONDS.noel && await nom(p) === "Le blind test de Noël") }
  }

  const s = await salon({ themes: ["ch", "no"] });
  const regle = await s.$eval("#versregle", a => [a.getAttribute("href"), a.target]);
  controle("règle du jeu : un PDF présent, ouvert à côté du jeu", regle[1] === "_blank" && fs.readFileSync(path.join(__dirname, "../..", regle[0])).subarray(0, 5).toString() === "%PDF-", regle);

  /* la couleur est posée avant le premier affichage : le corps de la page n'existe pas encore */
  await s.addInitScript(() => new MutationObserver((l, o) => { if (document.body) { window.avantCorps = document.documentElement.style.getPropertyValue("--neige"); o.disconnect() } }).observe(document, { childList: true, subtree: true }));
  for (const a of ["annee", "anniv", "ete", "noel"]) {
    await choisir(s, a); await s.reload();
    controle(`${a} : gardée, posée avant l'affichage`, await fond(s) === FONDS[a] && !!await s.evaluate(() => window.avantCorps) && await s.$eval(`#ambiances [data-a="${a}"]`, b => b.getAttribute("aria-pressed")) === "true");
    const faibles = [], voir = async ecran => { const [r, t] = await s.evaluate(plusFaible); if (r < 4.5) faibles.push([ecran, r.toFixed(2), t]) };
    await voir("accueil"); await s.click("#go"); await attendre(() => s.evaluate(() => !!G.ch && !son.paused)); await voir("jeu");
    await s.click("#suite"); await s.click('#joueurs [data-i="0"][data-p="0"]'); await voir("réponse"); await s.click("#suite"); await attendre(() => s.evaluate(() => !!G.ch));
    await s.click("#quitter"); await voir("terminer"); await s.click("#quitter"); await voir("podium");
    await s.click("#voirliste"); await voir("chansons"); await s.click("#retourliste"); await s.click("#voirpalmares"); await voir("palmarès");
    await s.evaluate(() => { voir("verif"); $("vl").innerHTML = "<li><div><b>A</b><small>Trouvé</small></div><button>Écouter</button></li>" }); await voir("vérification");
    controle(`${a} : contraste d'au moins 4,5 sur 8 écrans`, !faibles.length, faibles);
    await s.evaluate(() => accueil()); await s.click("#go"); await s.click("#go"); await attendre(() => s.evaluate(() => !!G && !!G.ch)); await s.click("#quitter"); await s.click("#quitter"); await s.click("#revanche");
  }

  controle("Noël : disque choisi", (await disques(s)).endsWith("no*"));
  await choisir(s, "ete");
  controle("été : disque caché, sélection recomptée", !(await disques(s)).includes("no") && await s.$eval("#compte", e => e.textContent) === "243 titres dans votre sélection", await s.$eval("#compte", e => e.textContent));
  controle("tirage sans Noël", await s.evaluate(() => composer([]).every(id => CH[id].th.id === "ch")));
  await choisir(s, "noel"); controle("retour à Noël : disque retrouvé", (await disques(s)).endsWith("no*"));

  await s.click('#themes [data-t="ch"]'); await s.click("#go"); await attendre(() => s.evaluate(() => !!G.ch));
  await s.click('#joueurs [data-i="1"][data-p="0"]'); await s.click("#categorie"); await choisir(s, "annee"); await s.click("#reprendre");
  controle("Noël seul disque : on demande un disque", await s.$eval("#msg", e => e.textContent) === "Choisissez au moins un disque.");
  await s.click("#versverif"); controle("vérification : on demande un disque", await s.evaluate(() => !$("accueil").hidden));
  await s.click('#themes [data-t="di"]'); await s.click("#reprendre"); await attendre(() => s.evaluate(() => !!G.ch));
  controle("partie en cours : chanson suivante sans Noël, scores gardés", await s.evaluate(() => G.no === 2 && CH[G.ch].th.id === "di" && G.pool.every(id => CH[id].th.id === "di") && G.j[1].s === 1));
  await s.click("#categorie");

  await s.fill("#titrejeu", "  Les 40 ans de <b>Papa</b> ");
  controle("titre personnalisé, sans balise interprétée", await nom(s) === "Les 40 ans de <b>Papa</b>" && await s.title() === "Les 40 ans de <b>Papa</b>", await nom(s));
  await choisir(s, "anniv"); await s.reload();
  controle("titre gardé en changeant d'ambiance et après rechargement", await nom(s) === "Les 40 ans de <b>Papa</b>" && await s.$eval("#titrejeu", e => e.value) === "Les 40 ans de <b>Papa</b>");
  await s.fill("#titrejeu", "W".repeat(30));
  for (const [width, height] of [[1366, 768], [390, 844]]) { await s.setViewportSize({ width, height }); controle(`titre de 30 lettres larges, ${width} px : pas de débordement`, await s.evaluate(() => document.documentElement.scrollWidth <= innerWidth && $("nomjeu").scrollWidth <= $("nomjeu").clientWidth)) }
  await s.fill("#titrejeu", ""); controle("titre vide : celui de l'ambiance", await nom(s) === "Le blind test d'anniversaire");
  for (const page of ["maitre", "buzzer"]) { const p = await ouvrir(`/${page}.html`, SALON); controle(`${page} : plus de Noël`, !/Noël/.test(await p.title() + await p.$eval("body", e => e.innerText))) }
});
