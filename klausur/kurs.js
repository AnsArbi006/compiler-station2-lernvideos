'use strict';

const films = [
  'Von Lispy zum Ergebnis',
  'Einen Lexer selbst schreiben',
  'LL(1) entscheiden: zwei Konflikte, zwei Reparaturen',
  'Vom Token zum Baum: den RD-Parser selbst bauen',
  'ANTLR verstehen: Von der Grammatik zum eigenen AST',
  'Probeklausur: Vom Quelltext zur begründeten Lösung',
];
const requested = Number(new URLSearchParams(location.search).get('film'));
const film = Number.isInteger(requested) && requested >= 1 && requested <= films.length ? requested : 1;
const file = String(film).padStart(2, '0');
const storageKey = 'compiler-klausurfilme-completed-v1';
const player = document.getElementById('player');
const complete = document.getElementById('complete');
const kinds = {explain: 'Erklärung', task: 'Aufgabe', solve: 'Auflösung', memory: 'Merksatz'};
let scenes = [];
let active = -1;
let canSave = true;
let completed = readCompleted();

function readCompleted() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return new Set(Array.isArray(saved) ? saved.filter(n => Number.isInteger(n) && n >= 1 && n <= films.length) : []);
  } catch {
    return new Set();
  }
}

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function time(seconds) {
  const value = Math.max(0, Math.floor(seconds));
  return Math.floor(value / 60) + ':' + String(value % 60).padStart(2, '0');
}

function playlist() {
  const list = document.getElementById('playlist');
  list.replaceChildren();
  films.forEach((title, index) => {
    const n = index + 1;
    const link = el('a');
    link.href = '?film=' + n + '#film';
    if (n === film) link.setAttribute('aria-current', 'page');
    const name = el('span', title);
    if (completed.has(n)) name.append(el('span', '✓ Gesehen', 'watched'));
    link.append(el('span', String(n), 'disc'), name);
    const item = el('li');
    item.append(link);
    list.append(item);
  });
}

function updateProgress() {
  complete.checked = completed.has(film);
  document.getElementById('percent').textContent = Math.round(completed.size / films.length * 100) + ' %';
  document.getElementById('progress').value = completed.size;
  document.getElementById('status').textContent = completed.size + ' von 6 Filmen abgeschlossen' +
    (canSave ? '' : ' · Speichern ist in diesem Browser gesperrt.');
  playlist();
}

function setCompleted(value) {
  if (canSave) completed = readCompleted();
  if (value) completed.add(film);
  else completed.delete(film);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...completed]));
    canSave = true;
  } catch {
    canSave = false;
  }
  updateProgress();
}

function highlight() {
  const t = player.currentTime;
  let index = scenes.length - 1;
  while (index >= 0 && scenes[index].start > t) index--;
  if (active === index) return;
  active = index;
  document.querySelectorAll('#chapter-list button').forEach(button => {
    button.setAttribute('aria-current', String(Number(button.dataset.index) === index));
  });
}

function jump(scene) {
  function seek() {
    player.currentTime = scene.start;
    const play = player.play();
    if (play) play.catch(() => { /* The native play control remains available. */ });
  }
  if (player.readyState >= 1) seek();
  else player.addEventListener('loadedmetadata', seek, {once:true});
  player.scrollIntoView({block:'nearest'});
  player.focus({preventScroll:true});
}

function showChapters() {
  const filter = document.getElementById('filter').value;
  const list = document.getElementById('chapter-list');
  list.replaceChildren();
  scenes.forEach((scene, index) => {
    if (filter !== 'all' && scene.kind !== filter) return;
    const button = el('button');
    button.type = 'button';
    button.className = scene.kind;
    button.dataset.index = String(index);
    const text = el('span');
    text.append(el('small', kinds[scene.kind] || 'Kapitel'), document.createTextNode(scene.title));
    button.append(el('time', time(scene.start)), text);
    button.addEventListener('click', () => jump(scene));
    const li = el('li');
    li.append(button);
    list.append(li);
  });
  document.getElementById('chapter-status').textContent = list.children.length ? '' : 'Zu diesem Filter gibt es keine Kapitel.';
  active = -2;
  highlight();
}

function showTranscript() {
  const text = document.getElementById('transcript-content');
  text.replaceChildren();
  for (const scene of scenes) {
    const article = el('article');
    article.append(el('h3', time(scene.start) + ' · ' + scene.title), el('p', scene.voice));
    const steps = el('ol', undefined, 'notes');
    for (const step of scene.steps || []) {
      const row = el('li');
      const code = el('pre');
      code.append(el('code', step.line));
      row.append(code, el('small', step.note));
      steps.append(row);
    }
    article.append(steps);
    text.append(article);
  }
}

function showSources(sources) {
  const root = 'https://github.com/Compiler-CampusMinden/CB-Vorlesung-Bachelor-W26/blob/23e614e553adf9fdf4feb33326de7953aae756b4/';
  const list = document.getElementById('sources');
  for (const source of sources) {
    const path = source.replace(/^sources\/course\//, '');
    const link = el('a', path.split('/').pop().replace(/\.md$/, ''));
    link.href = root + path;
    const li = el('li');
    li.append(link);
    list.append(li);
  }
}

async function loadChapters() {
  try {
    const response = await fetch(file + '.json');
    if (!response.ok) throw new Error('Drehbuch fehlt');
    const data = await response.json();
    scenes = data.scenes;
    document.getElementById('subtitle').textContent = data.subtitle;
    showChapters();
    showTranscript();
    showSources(data.source || []);
  } catch {
    document.getElementById('chapter-status').textContent = 'Das Drehbuch konnte nicht geladen werden. Öffne den Kurs über seine Webadresse oder einen lokalen Webserver.';
    document.getElementById('filter').disabled = true;
    document.getElementById('transcript').hidden = true;
  }
}

document.title = films[film - 1] + ' · Klausurtraining';
document.getElementById('film-title').textContent = films[film - 1];
document.getElementById('film-number').textContent = 'Film ' + film + ' von ' + films.length;
document.getElementById('download').href = file + '.mp4';
document.getElementById('captions-link').href = file + '.vtt';
document.getElementById('script-link').href = file + '.json';
player.poster = file + '.jpg';
player.setAttribute('aria-label', films[film - 1]);
player.addEventListener('error', () => {
  const notice = document.getElementById('media-error');
  notice.textContent = 'Der Film konnte nicht geladen werden. Über „MP4 laden“ kannst du die Videodatei direkt öffnen.';
  notice.hidden = false;
});
const track = el('track');
track.kind = 'captions';
track.srclang = 'de';
track.label = 'Deutsch';
track.src = file + '.vtt';
player.append(track);
player.src = file + '.mp4';
complete.addEventListener('change', () => setCompleted(complete.checked));
player.addEventListener('ended', () => setCompleted(true));
player.addEventListener('timeupdate', highlight);
document.getElementById('rate').addEventListener('change', event => {
  player.playbackRate = Number(event.target.value);
});
document.getElementById('filter').addEventListener('change', showChapters);
window.addEventListener('storage', event => {
  if (event.key === storageKey || event.key === null) {
    completed = readCompleted();
    updateProgress();
  }
});
updateProgress();
loadChapters();
