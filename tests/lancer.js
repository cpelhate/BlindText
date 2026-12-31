/* Lance tous les tests, cinq parcours à la fois : au-delà, le PC sature et des tests échouent au hasard. Le détail ne s'affiche que pour ceux qui échouent. */
const { spawn } = require("node:child_process");
const fs = require("node:fs"), path = require("node:path");

const lancer = (nom, args) => new Promise(fin => {
  let sortie = "";
  const p = spawn(process.execPath, args, { cwd: __dirname });
  p.stdout.on("data", d => sortie += d);
  p.stderr.on("data", d => sortie += d);
  p.on("close", code => {
    console.log(`${code ? "ÉCHEC" : "ok   "} ${nom} : ${sortie.trim().split("\n").at(-1)}`);
    if (code) console.log(sortie);
    fin(code);
  });
});

(async () => {
  const rapides = await lancer("rapides", ["--test", "--test-reporter=tap", "rapides.test.js"]);
  const parcours = fs.readdirSync(path.join(__dirname, "parcours"));
  const codes = [], file = async () => { for (let f; f = parcours.shift();) codes.push(await lancer(f.replace(".js", ""), ["parcours/" + f])) };
  await Promise.all([1, 2, 3, 4, 5].map(file));
  process.exit([rapides, ...codes].some(Boolean) ? 1 : 0);
})();
