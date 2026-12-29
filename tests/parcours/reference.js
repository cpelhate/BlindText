/* Sans maître du jeu : textes et scores d'une partie de 10 chansons, sur les 8 combinaisons de règles, comparés au relevé enregistré.
   Après un changement voulu des textes, des règles ou du catalogue : npm run enregistrer, puis relire les différences dans Git. */
const { parcours } = require("../outils/navigateur.js");
const fs = require("node:fs"), path = require("node:path");
const FICHIER = path.join(__dirname, "../reference/parties.json"), enregistrer = process.argv.includes("--enregistrer");

parcours(async ({ url, controle, attendre, salon }) => {
  async function jouer(regles) {
    const p = await salon({ themes: ["ch", "da", "fi"], ...regles }), requetes = [], releve = [];
    p.on("request", r => /faux|jeton|jsdelivr/.test(r.url()) && requetes.push(r.url()));
    await p.addInitScript(() => { let g = 42; Math.random = () => (g = g * 16807 % 2147483647) / 2147483647 });
    await p.reload(); await p.click("#go");
    const noter = async () => { await p.waitForFunction(() => G.vu || $("titre").textContent === "Écoutez bien…"); releve.push(await p.evaluate(() => [...["ou", "titre", "artiste", "info", "suite", "passer", "plus"].map(i => $(i).hidden ? "" : $(i).textContent), ...[...$("joueurs").children].map(j => j.textContent)].join(" | "))) };
    for (let i = 1; i <= 10; i++) {
      await p.waitForFunction(i => G && G.no === i && !!G.ch && !son.paused, i); await noter();
      if (regles.intro && i % 2) { await p.click("#plus"); await noter() }
      if (i === 4) { const ch = await p.evaluate(() => G.ch); await p.click("#passer"); await p.waitForFunction(ch => G.ch && G.ch !== ch && !son.paused, ch); await noter() }
      await p.click("#suite"); await p.click(`#joueurs [data-i="${i % 2}"][data-p="${i % 3 ? 0 : 1}"]`); await noter(); await p.click("#suite");
    }
    await p.waitForSelector("#fin:not([hidden])"); releve.push(await p.$eval("#fin", e => e.innerText.replace(/\s+/g, " ").trim()));
    await p.context().close();
    return { releve, requetes };
  }
  const combinaisons = [0, 1, 2, 3, 4, 5, 6, 7].map(k => ({ dec: !!(k & 1), intro: !!(k & 2), buzz: !!(k & 4) }));
  const nom = r => Object.keys(r).filter(k => r[k]).join(" + ") || "sans option";
  const parties = {};
  for (let k = 0; k < 8; k += 4) await Promise.all(combinaisons.slice(k, k + 4).map(async r => { parties[nom(r)] = await jouer(r) }));
  if (enregistrer) { fs.writeFileSync(FICHIER, JSON.stringify(Object.fromEntries(combinaisons.map(r => [nom(r), parties[nom(r)].releve])), null, 1) + "\n"); return }
  const attendu = JSON.parse(fs.readFileSync(FICHIER, "utf8"));
  for (const r of combinaisons) {
    const { releve, requetes } = parties[nom(r)], i = attendu[nom(r)].findIndex((x, i) => x !== releve[i]);
    controle(`${nom(r)} : partie identique`, i < 0 && releve.length === attendu[nom(r)].length, i < 0 ? releve.length : { attendu: attendu[nom(r)][i], obtenu: releve[i] });
    if (!r.buzz) controle(`${nom(r)} : aucune requête vers les buzzers`, !requetes.length, requetes);
  }
});
