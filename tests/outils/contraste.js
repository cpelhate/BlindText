/* texte le moins contrasté de la page, hors boutons inactifs */
module.exports = function plusFaible() {
  const nombres = c => { const v = c.match(/[\d.]+/g).map(Number); return /^color\(/.test(c) ? [...v.slice(0, 3).map(x => x * 255), v[3] ?? 1] : [v[0], v[1], v[2], v[3] ?? 1] };
  const sur = (a, b) => [0, 1, 2].map(i => a[i] * a[3] + b[i] * (1 - a[3])).concat(1);
  const clarte = c => { const v = c.slice(0, 3).map(x => (x /= 255) <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2] };
  const fond = e => { const pile = []; for (; e; e = e.parentElement) pile.unshift(nombres(getComputedStyle(e).backgroundColor)); return pile.reduce((b, a) => sur(a, b), [255, 255, 255, 1]) };
  return [...document.querySelectorAll("body *")]
    .filter(e => e.offsetParent && !e.disabled && !e.closest("svg,script,dialog:not([open])") && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()))
    .map(e => { const f = fond(e), a = clarte(sur(nombres(getComputedStyle(e).color), f)), b = clarte(f); return [(Math.max(a, b) + .05) / (Math.min(a, b) + .05), e.textContent.slice(0, 25)] })
    .sort((a, b) => a[0] - b[0])[0];
};
