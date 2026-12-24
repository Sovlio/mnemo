const $ = (id) => document.getElementById(id);
let lignes = [];
try { lignes = JSON.parse(localStorage.getItem('moyenne')) || []; } catch {}
if (!lignes.length) lignes = [{ m: '', n: '', c: '1' }, { m: '', n: '', c: '1' }, { m: '', n: '', c: '1' }];
const num = (s) => { const v = parseFloat(String(s).replace(',', '.')); return Number.isFinite(v) ? v : null; };
const fr = (x) => x.toLocaleString('fr-FR', { maximumFractionDigits: 2 });

function champ(l, k, libelle, extra) {
  const td = document.createElement('td'), i = document.createElement('input');
  i.value = l[k]; i.setAttribute('aria-label', libelle); Object.assign(i, extra);
  i.oninput = () => { l[k] = i.value; calcul(); };
  td.append(i);
  return td;
}
function dessiner() {
  $('lignes').replaceChildren(...lignes.map((l, x) => {
    const tr = document.createElement('tr'), td = document.createElement('td'), b = document.createElement('button');
    b.className = 'btn'; b.type = 'button'; b.textContent = 'Retirer'; b.style.cssText = 'padding:5px 12px;font-size:15px';
    b.setAttribute('aria-label', 'Retirer la matière ' + (l.m || x + 1));
    b.onclick = () => { lignes.splice(x, 1); dessiner(); };
    td.append(b);
    tr.append(champ(l, 'm', 'Matière', { placeholder: 'Matière', maxLength: 60 }), champ(l, 'n', 'Note sur 20', { inputMode: 'decimal', placeholder: 'à venir' }), champ(l, 'c', 'Coefficient', { inputMode: 'decimal' }), td);
    return tr;
  }));
  calcul();
}
function calcul() {
  try { localStorage.setItem('moyenne', JSON.stringify(lignes)); } catch {}
  const faux = lignes.some((l) => (l.n !== '' && (num(l.n) === null || num(l.n) < 0 || num(l.n) > 20)) || num(l.c) === null || num(l.c) <= 0);
  const but = num($('but').value);
  if (faux || but === null || but < 0 || but > 20) { $('res').textContent = 'Vérifie tes chiffres : notes et objectif entre 0 et 20, coefficients au-dessus de 0.'; $('besoin').textContent = ''; return; }
  const faites = lignes.filter((l) => l.n !== ''), reste = lignes.filter((l) => l.n === '');
  const somme = (a, f) => a.reduce((s, l) => s + f(l), 0);
  const cf = somme(faites, (l) => num(l.c)), cr = somme(reste, (l) => num(l.c)), pts = somme(faites, (l) => num(l.n) * num(l.c));
  $('res').textContent = cf ? `Ta moyenne actuelle : ${fr(pts / cf)} / 20` : 'Entre au moins une note pour voir ta moyenne.';
  if (!cr || !cf) { $('besoin').textContent = cf ? (pts / cf >= but ? 'Ton objectif est atteint.' : `Il te manque ${fr(but - pts / cf)} point(s) de moyenne pour ton objectif.`) : ''; return; }
  const x = (but * (cf + cr) - pts) / cr;
  $('besoin').textContent = x > 20 ? `Même avec 20 partout, ${fr(but)} n'est plus atteignable. Ta moyenne finale serait au mieux de ${fr((pts + 20 * cr) / (cf + cr))}.`
    : x <= 0 ? `Ton objectif de ${fr(but)} est déjà assuré.`
    : `Pour finir à ${fr(but)}, il te faut ${fr(Math.ceil(x * 100 - 1e-9) / 100)} de moyenne sur les épreuves à venir.`;
}
$('plus').onclick = () => { lignes.push({ m: '', n: '', c: '1' }); dessiner(); $('lignes').lastElementChild.querySelector('input').focus(); };
$('vider').onclick = () => { if (confirm('Effacer toutes les notes ?')) { lignes = [{ m: '', n: '', c: '1' }]; dessiner(); } };
$('but').oninput = calcul;
dessiner();
