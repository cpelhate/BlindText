/* Contrôle des versions fixées dans js/versions.js : chaque enregistrement existe encore, avec un extrait et le bon titre.
   Demande Internet ; à lancer de temps en temps, pas à chaque pull request. */
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const lire = f => fs.readFileSync(path.resolve(__dirname, "..", "js", f), "utf8");
const V = vm.runInNewContext(lire("versions.js").match(/const VERSIONS=(\{[\s\S]*?\n\});/)[1].replace(/^/, "(") + ")");
const l = Object.entries(V).flatMap(([t, s]) => s.trim().split("\n").map(x => ({ ref: x.split(" ")[0], id: t + ":" + x.slice(x.indexOf(" ") + 1) })));
const json = async u => { const r = await fetch(u); if (!r.ok) throw Error(r.status + " " + u.slice(0, 60)); return r.json() };
(async () => {
  const recu = new Map(), apple = l.filter(x => x.ref[0] !== "d"), perdus = [];
  for (let i = 0; i < apple.length; i += 150)
    for (const r of (await json(`https://itunes.apple.com/lookup?id=${apple.slice(i, i + 150).map(x => x.ref)}&country=FR`)).results) if (r.previewUrl) recu.set("" + r.trackId, r.trackName + " / " + r.artistName);
  for (const x of l.filter(x => x.ref[0] === "d")) { const r = await json("https://api.deezer.com/track/" + x.ref.slice(1)); if (r.preview) recu.set(x.ref, r.title + " / " + r.artist.name) }
  for (const x of l) { if (!recu.has(x.ref)) perdus.push(x); if (process.argv.includes("--liste")) console.log(`${x.id} → ${recu.get(x.ref) || "PERDU"}`) }
  console.log(`${l.length - perdus.length} versions sur ${l.length} ont un extrait (${apple.length} chez Apple, ${l.length - apple.length} chez Deezer)`);
  for (const x of perdus) console.log("PERDU", x.id, x.ref);
  process.exitCode = perdus.length ? 1 : 0;
})();
