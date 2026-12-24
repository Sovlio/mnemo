const $ = (id) => document.getElementById(id);
const titre = document.title;
let phase = 'travail', reste = 25 * 60, finA = 0, tic = 0, faites = 0, son;
const duree = (p) => Math.min(180, Math.max(1, parseInt($(p).value, 10) || { travail: 25, pause: 5, longue: 20 }[p])) * 60;
const nom = { travail: 'Révision', pause: 'Pause', longue: 'Grande pause' };
function voir() {
  const t = `${String(Math.floor(reste / 60)).padStart(2, '0')}:${String(reste % 60).padStart(2, '0')}`;
  $('temps').textContent = t; $('phase').textContent = nom[phase];
  $('go').textContent = tic ? 'Pause' : 'Démarrer';
  $('nb').textContent = faites ? `${faites} séance${faites > 1 ? 's' : ''} terminée${faites > 1 ? 's' : ''}` : 'Aucune séance terminée pour le moment';
  document.title = tic ? `${t} ${nom[phase]}` : titre;
}
function bip() {
  if (!$('son').checked || !son) return;
  [0, 0.35, 0.7].forEach((d) => { const o = son.createOscillator(), g = son.createGain(); o.frequency.value = 660; g.gain.setValueAtTime(0.2, son.currentTime + d); g.gain.exponentialRampToValueAtTime(0.001, son.currentTime + d + 0.3); o.connect(g).connect(son.destination); o.start(son.currentTime + d); o.stop(son.currentTime + d + 0.3); });
}
function stop() { clearInterval(tic); tic = 0; }
function passer(fini) {
  stop();
  if (phase === 'travail') { if (fini) faites++; phase = fini && faites % 4 === 0 ? 'longue' : 'pause'; } else phase = 'travail';
  reste = duree(phase);
  $('info').textContent = phase === 'travail' ? 'On y retourne : choisis un seul cours.' : 'Avant la pause, écris de mémoire trois idées du cours.';
  voir();
}
$('go').onclick = () => {
  if (tic) { reste = Math.max(1, Math.round((finA - Date.now()) / 1000)); stop(); return voir(); }
  son ??= new (window.AudioContext || window.webkitAudioContext)(); son.resume();
  finA = Date.now() + reste * 1000;
  tic = setInterval(() => { reste = Math.max(0, Math.round((finA - Date.now()) / 1000)); if (!reste) { bip(); passer(true); } else voir(); }, 250);
  voir();
};
$('suivant').onclick = () => passer(false);
$('zero').onclick = () => { stop(); phase = 'travail'; faites = 0; reste = duree('travail'); $('info').textContent = ''; voir(); };
['travail', 'pause', 'longue'].forEach((p) => { $(p).onchange = () => { $(p).value = duree(p) / 60; if (!tic && phase === p) { reste = duree(p); voir(); } }; });
voir();
