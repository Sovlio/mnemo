const Q = [
  ['Quels signes orientent vers une insuffisance cardiaque gauche ?', ['*Dyspnée d’effort', '*Orthopnée', '*Crépitants aux bases', 'Turgescence jugulaire', 'Hépatalgie d’effort'], 'La turgescence jugulaire et l’hépatalgie d’effort sont des signes droits. Les deux tableaux peuvent coexister : on parle alors d’insuffisance cardiaque globale.'],
  ['Chez un patient avec une dyspnée aiguë, quel dosage rend une insuffisance cardiaque aiguë peu probable ?', ['*BNP inférieur à 100 pg/mL', '*NT-proBNP inférieur à 300 pg/mL', 'BNP inférieur à 500 pg/mL', 'NT-proBNP inférieur à 1 800 pg/mL'], 'Ces seuils bas servent surtout à écarter le diagnostic. Attention : l’obésité peut abaisser le BNP, l’âge et l’insuffisance rénale peuvent l’augmenter.'],
  ['Dans l’insuffisance cardiaque à fraction d’éjection réduite, quels traitements réduisent la mortalité ?', ['*Bêtabloquant', '*IEC ou sacubitril/valsartan', '*Antagoniste des récepteurs aux minéralocorticoïdes', '*Inhibiteur de SGLT2', 'Diurétique de l’anse'], 'Le diurétique de l’anse soulage la congestion, mais son effet sur la mortalité n’est pas démontré. Les quatre autres forment le traitement de fond.'],
  ['À partir de quelle FEVG parle-t-on d’insuffisance cardiaque à fraction d’éjection réduite ?', ['*FEVG inférieure ou égale à 40 %', 'FEVG inférieure ou égale à 55 %', 'FEVG entre 41 et 49 %', 'FEVG supérieure ou égale à 50 %'], 'Entre 41 et 49 %, elle est modérément réduite. À partir de 50 %, elle est préservée.'],
  ['Quels signes ECG retrouves-tu dans une fibrillation atriale ?', ['*Absence d’ondes P organisées', '*Intervalles RR irréguliers', 'Ondes F régulières en toit d’usine', 'QRS toujours larges'], 'Les ondes F en toit d’usine évoquent un flutter. Les QRS sont fins, sauf bloc de branche ou pré-excitation associés.'],
  ['Quels éléments valent 2 points dans le score CHA2DS2-VASc ?', ['*Âge de 75 ans ou plus', '*Antécédent d’AVC, d’AIT ou d’embolie systémique', 'Diabète', 'Hypertension artérielle', 'Insuffisance cardiaque'], 'Diabète, hypertension et insuffisance cardiaque valent 1 point chacun. Les recommandations européennes de 2024 utilisent le CHA2DS2-VA, sans le critère du sexe.'],
  ['SCA avec sus-décalage de ST : on choisit l’angioplastie primaire si elle est possible dans quel délai après le diagnostic ?', ['*Moins de 120 minutes', 'Moins de 6 heures', 'Moins de 12 heures', 'Moins de 24 heures'], 'Au-delà de 120 minutes prévues, on discute la fibrinolyse si les symptômes datent de moins de 12 heures et sans contre-indication.'],
  ['Devant une douleur thoracique aiguë, en combien de temps doit-on faire et interpréter l’ECG ?', ['*10 minutes', '30 minutes', '60 minutes', 'Après le dosage de troponine'], 'L’ECG 12 dérivations se fait dans les 10 minutes après le premier contact médical. On n’attend pas la troponine si l’ECG montre un ST+.'],
  ['Quels éléments sont en faveur d’une péricardite aiguë ?', ['*Douleur augmentée à l’inspiration', '*Douleur soulagée penché en avant', '*Sus-décalage de ST diffus, concave vers le haut', '*Sous-décalage du segment PQ', 'Sous-décalage de ST en miroir'], 'Un miroir net oriente vers un syndrome coronarien avec sus-décalage de ST. En cas de doute, c’est lui qu’il faut écarter en premier.'],
  ['Quels critères échographiques définissent un rétrécissement aortique serré ?', ['*Surface aortique inférieure à 1 cm²', '*Gradient moyen d’au moins 40 mmHg', '*Vitesse maximale d’au moins 4 m/s', 'Surface aortique inférieure à 2 cm²', 'Gradient moyen d’au moins 20 mmHg'], 'Ces critères peuvent se contredire, par exemple quand le débit est bas. On complète alors le bilan.'],
  ['En automesure à domicile, à partir de quelle moyenne parle-t-on d’hypertension ?', ['*135/85 mmHg', '140/90 mmHg', '130/80 mmHg', '150/95 mmHg'], '140/90 mmHg est le seuil au cabinet. Le seuil est plus bas à domicile. Une seule des deux valeurs au-dessus suffit.'],
  ['Suspicion d’embolie pulmonaire, patient stable : quand les D-dimères sont-ils utiles ?', ['*Probabilité clinique faible', '*Probabilité clinique intermédiaire', 'Probabilité clinique forte', 'Chez tous les patients'], 'Si la probabilité est forte, des D-dimères négatifs ne suffisent pas à écarter le diagnostic : on va directement à l’imagerie, en général l’angioscanner.'],
  ['Quels éléments évoquent une dissection aortique ?', ['*Douleur brutale et migratrice', '*Asymétrie tensionnelle entre les deux bras', '*Souffle d’insuffisance aortique', 'Douleur toujours calmée par la trinitrine'], 'Une asymétrie de plus de 20 mmHg est évocatrice. Son absence n’élimine pas le diagnostic.'],
  ['Suspicion d’endocardite infectieuse chez un patient stable : que fais-tu avant les antibiotiques ?', ['*Trois paires d’hémocultures', 'Une seule hémoculture', 'Attendre l’échographie pour prélever', 'Rien, l’antibiotique est donné tout de suite'], 'Une antibiothérapie donnée avant les prélèvements est une cause classique d’endocardite à hémocultures négatives.'],
  ['Quels signes ECG évoquent une hyperkaliémie ?', ['*Ondes T amples et pointues', '*Allongement du PR', '*Élargissement du QRS', 'Onde U proéminente'], 'L’onde U évoque plutôt une hypokaliémie. L’élargissement du QRS est un signe de gravité.'],
];
const zone = document.getElementById('quiz');
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text.replace(/ ([?:!%])/g, '\u00a0$1'); return e; };
let ordre = [], n = 0, bons = 0, rates = [];
const melange = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function demarrer(liste) { ordre = melange([...liste]); n = 0; bons = 0; rates = []; question(); }

function question() {
  const [titre, choix, expli] = ordre[n];
  const box = el('fieldset', 'boite');
  box.append(el('legend', '', titre), el('p', 'petit', `Question ${n + 1} sur ${ordre.length}. Une ou plusieurs bonnes réponses.`));
  const lignes = melange([...choix]).map((c) => {
    const l = el('label', 'choix'), i = el('input');
    i.type = 'checkbox';
    l.append(i, el('span', '', c.replace('*', '')));
    box.append(l);
    return { l, i, bon: c[0] === '*' };
  });
  const suite = el('div', 'actions'), b = el('button', 'btn fort', 'Valider');
  b.type = 'button';
  suite.append(b);
  b.onclick = () => {
    const juste = lignes.every((x) => x.i.checked === x.bon);
    if (juste) bons++; else rates.push(ordre[n]);
    lignes.forEach((x) => {
      x.i.disabled = true;
      if (x.bon) { x.l.classList.add('juste'); x.l.append(el('b', '', 'Vrai')); } else if (x.i.checked) { x.l.classList.add('faux'); x.l.append(el('b', '', 'Faux')); }
    });
    const r = el('div', 'expli');
    r.setAttribute('role', 'status');
    r.append(el('b', '', juste ? 'Exact. ' : 'Pas tout à fait. '), expli);
    suite.before(r);
    const s = el('button', 'btn fort', n + 1 < ordre.length ? 'Question suivante' : 'Voir mon score');
    s.type = 'button';
    s.onclick = () => { n++; n < ordre.length ? question() : fin(); };
    b.replaceWith(s);
    s.focus();
  };
  box.append(suite);
  zone.replaceChildren(box);
}

function fin() {
  const box = el('div', 'boite centre');
  box.append(el('p', 'q', 'Ton score'), el('div', 'gros', `${bons}/${ordre.length}`));
  const a = el('div', 'actions');
  if (rates.length) { const r = el('button', 'btn fort', rates.length > 1 ? `Reprendre mes ${rates.length} erreurs` : 'Reprendre mon erreur'); const l = rates; r.onclick = () => demarrer(l); a.append(r); }
  const t = el('button', 'btn', 'Tout refaire'); t.onclick = () => demarrer(Q); a.append(t);
  box.append(el('p', '', rates.length ? 'Reprends les questions ratées demain, puis dans 3 et 7 jours.' : 'Sans faute. Refais-le dans une semaine pour vérifier que ça tient.'), a);
  zone.replaceChildren(box);
}
demarrer(Q);
