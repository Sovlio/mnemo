const zone = document.getElementById('jeu');
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const W = (ms) => new Promise((r) => setTimeout(r, ms));
const melange = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const OBJETS = [['🍎', 'la pomme'], ['🔑', 'la clé'], ['⚽', 'le ballon'], ['🌵', 'le cactus'], ['🎈', 'le ballon de fête'], ['🍕', 'la pizza'], ['⏰', 'le réveil'], ['🚲', 'le vélo'], ['🐱', 'le chat'], ['📚', 'les livres'], ['🎸', 'la guitare'], ['☂️', 'le parapluie'], ['🚀', 'la fusée'], ['🍋', 'le citron'], ['🐢', 'la tortue'], ['🎁', 'le cadeau']];
let partie = 0;
const lire = (k) => { try { return +localStorage.getItem(k) || 0; } catch { return 0; } };
const garder = (k, v) => { try { if (v > lire(k)) localStorage.setItem(k, v); } catch {} };
function ecran(...x) { const b = el('div', 'boite centre'); b.append(...x); zone.replaceChildren(b); return b; }
function bouton(texte, f, cls = 'btn') { const b = el('button', cls, texte); b.type = 'button'; b.onclick = f; return b; }
function actions(...b) { const a = el('div', 'actions'); a.append(...b); return a; }
function menu() {
  partie++;
  const c = lire('mem-chiffres'), o = lire('mem-objets');
  ecran(el('p', 'q', 'Choisis ton test'), actions(bouton('Retenir les chiffres', () => chiffres(4), 'btn fort'), bouton('Lequel a disparu ?', () => objets(1), 'btn fort')), el('p', 'petit', c || o ? `Tes records : ${c || 0} chiffres, niveau ${o || 0} aux objets.` : 'Compte deux minutes par test.'));
}
async function chiffres(n) {
  const moi = ++partie;
  const suite = Array.from({ length: n }, () => Math.floor(Math.random() * 10));
  const g = el('div', 'gros', '...');
  ecran(el('p', 'q', `${n} chiffres : regarde bien`), g);
  await W(1000);
  for (const d of suite) { if (moi !== partie) return; g.textContent = d; await W(800); g.textContent = '\u00a0'; await W(250); }
  if (moi !== partie) return;
  const f = el('form'), l = el('label', 'nom', 'Écris les chiffres dans l’ordre'), i = el('input');
  i.inputMode = 'numeric'; i.autocomplete = 'off'; i.required = true;
  l.append(i); f.append(l, el('button', 'btn fort', 'Valider'));
  f.onsubmit = (e) => {
    e.preventDefault();
    const ok = i.value.replace(/\D/g, '') === suite.join('');
    if (ok) { garder('mem-chiffres', n); ecran(el('p', 'q', `Exact ! Tu passes à ${n + 1} chiffres.`), actions(bouton('Continuer', () => chiffres(n + 1), 'btn fort'), bouton('Arrêter', menu))).querySelector('button').focus(); }
    else ecran(el('p', 'q', `C’était ${suite.join(' ')}`), el('p', '', n > 4 ? `Tu as retenu ${n - 1} chiffres.` : 'Réessaie : la première partie sert d’échauffement.'), actions(bouton('Recommencer', () => chiffres(4), 'btn fort'), bouton('Changer de test', menu)));
  };
  ecran(el('p', 'q', 'À toi'), f); i.focus();
}
function grille(liste) { const g = el('div', 'grille'); liste.forEach(([e, nom]) => { const s = el('span', '', e); s.setAttribute('role', 'img'); s.setAttribute('aria-label', nom); g.append(s); }); return g; }
async function objets(niv) {
  const moi = ++partie, secondes = Math.max(2, 7 - niv);
  const liste = melange([...OBJETS]).slice(0, 9), perdu = liste[Math.floor(Math.random() * 9)];
  ecran(el('p', 'q', `Niveau ${niv} : tu as ${secondes} secondes`), grille(liste));
  await W(secondes * 1000);
  if (moi !== partie) return;
  ecran(el('p', 'q', 'Attention...'));
  await W(900);
  if (moi !== partie) return;
  const reste = melange(liste.filter((x) => x !== perdu));
  const dehors = melange(OBJETS.filter((x) => !liste.includes(x))).slice(0, 3);
  const a = actions(...melange([perdu, ...dehors]).map((x) => bouton(`${x[0]} ${x[1]}`, () => {
    if (x === perdu) { garder('mem-objets', niv); ecran(el('p', 'q', `Oui, c’était ${perdu[1]} !`), actions(bouton('Niveau suivant', () => objets(niv + 1), 'btn fort'), bouton('Arrêter', menu))); }
    else ecran(el('p', 'q', `Raté : c’était ${perdu[1]} ${perdu[0]}`), el('p', '', `Tu es arrivé au niveau ${niv}.`), actions(bouton('Recommencer', () => objets(1), 'btn fort'), bouton('Changer de test', menu)));
  })));
  ecran(el('p', 'q', 'Lequel a disparu ?'), grille(reste), a);
}
menu();
