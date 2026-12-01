'use strict';

function validOption(question, index) {
  return Number.isInteger(index) && index >= 0 && index < question.options.length;
}

function readAttempt(raw, questions) {
  let saved;
  try { saved = JSON.parse(raw); } catch { /* Start again with an empty attempt. */ }
  const answers = [];
  if (Array.isArray(saved?.answers)) {
    for (const answer of saved.answers) {
      const question = questions[answers.length];
      if (!question || !validOption(question, answer)) break;
      answers.push(answer);
    }
  }
  const last = Math.max(0, answers.length - 1);
  const position = Number.isInteger(saved?.position)
    ? Math.max(last, Math.min(saved.position, answers.length))
    : answers.length;
  return {answers, position};
}

function selectAnswer(state, optionIndex, questions) {
  const question = questions[state.position];
  if (!question || state.position !== state.answers.length || !validOption(question, optionIndex)) return state;
  return {answers: [...state.answers, optionIndex], position: state.position};
}

function advance(state, questions) {
  if (state.position >= questions.length || state.position >= state.answers.length) return state;
  return {answers: state.answers, position: state.position + 1};
}

function score(state, questions) {
  return state.answers.reduce((points, answer, index) => points + Number(answer === questions[index].correct), 0);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {readAttempt, selectAnswer, advance, score};
}

function startExam(questions) {
  const storageKey = 'compiler-klausur-abschlusstest-v1';
  const byId = id => document.getElementById(id);
  const choices = byId('choices');
  const check = byId('check');
  const next = byId('next');
  const feedback = byId('feedback');
  let stored;
  try { stored = localStorage.getItem(storageKey); } catch { byId('storage-note').hidden = false; }
  let state = readAttempt(stored, questions);

  function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function makeReview() {
    const points = score(state, questions);
    byId('result-title').textContent = points + ' von ' + questions.length + ' Punkten · ' + Math.round(100 * points / questions.length) + ' %';
    byId('result-message').textContent = points === questions.length
      ? 'Du hast alle Fragen richtig beantwortet. Hier kannst du die Lösungswege noch einmal nachlesen.'
      : 'Öffne eine Frage, um deine Antwort mit der Lösung zu vergleichen. Der Filmlink führt dich zur passenden Erklärung.';
    const list = byId('review');
    list.replaceChildren();
    questions.forEach((question, index) => {
      const answer = state.answers[index];
      const correct = answer === question.correct;
      const row = element('li', '');
      const detail = element('details', '');
      const summary = element('summary', (index + 1) + '. ' + question.topic + ' · ');
      summary.append(element('span', correct ? 'Richtig' : 'Wiederholen', correct ? 'review-status' : 'review-status missed'));
      detail.append(summary, element('strong', question.prompt));
      if (question.code) detail.append(element('pre', question.code, 'review-code'));
      detail.append(element('p', 'Deine Antwort: ' + question.options[answer]), element('p', question.explanations[answer]));
      if (!correct) {
        detail.append(element('p', 'Richtige Antwort: ' + question.options[question.correct]), element('p', question.explanations[question.correct]));
      }
      const link = element('a', 'Film ' + question.film + ' wiederholen →');
      link.href = '../index.html?film=' + question.film + '#film';
      detail.append(element('p', 'Merksatz: ' + question.takeaway), link);
      row.append(detail);
      list.append(row);
    });
  }

  function render(focusId) {
    const count = questions.length;
    const finished = state.position === count;
    byId('step').textContent = finished ? 'Test abgeschlossen' : 'Frage ' + (state.position + 1) + ' von ' + count;
    byId('percent').textContent = Math.round(100 * state.answers.length / count) + ' % bearbeitet';
    byId('progress').max = count;
    byId('progress').value = state.answers.length;
    byId('question').hidden = finished;
    byId('result').hidden = !finished;
    if (finished) {
      makeReview();
    } else {
      const question = questions[state.position];
      const submitted = state.position < state.answers.length;
      const answer = state.answers[state.position];
      byId('topic').textContent = question.topic;
      byId('question-title').textContent = question.prompt;
      byId('code').hidden = !question.code;
      byId('code').firstElementChild.textContent = question.code || '';
      choices.replaceChildren();
      question.options.forEach((option, index) => {
        const label = element('label', '', 'choice');
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'answer';
        radio.value = String(index);
        radio.disabled = submitted;
        radio.checked = submitted && index === answer;
        if (submitted && index === question.correct) label.classList.add('correct');
        if (submitted && index === answer && answer !== question.correct) label.classList.add('wrong');
        label.append(radio, element('span', option));
        choices.append(label);
      });
      check.hidden = submitted;
      check.disabled = true;
      next.hidden = !submitted;
      next.textContent = state.position === count - 1 ? 'Zur Auswertung →' : 'Weiter zur nächsten Frage →';
      feedback.hidden = !submitted;
      if (submitted) {
        const correct = question.correct === answer;
        feedback.classList.toggle('missed', !correct);
        byId('verdict').textContent = correct ? 'Richtig!' : 'Deine Antwort ist falsch.';
        byId('reason').textContent = question.explanations[answer];
        byId('correction').hidden = correct;
        byId('right-answer').textContent = question.options[question.correct];
        byId('solution').textContent = question.explanations[question.correct];
        byId('takeaway').textContent = question.takeaway;
      }
    }
    if (focusId) byId(focusId).focus();
  }

  function save(updated, focusId) {
    if (state === updated) return;
    state = updated;
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      byId('storage-note').hidden = true;
    } catch { byId('storage-note').hidden = false; }
    render(focusId);
  }

  choices.addEventListener('change', () => { check.disabled = !choices.querySelector('input:checked'); });
  byId('form').addEventListener('submit', event => {
    event.preventDefault();
    const selected = choices.querySelector('input:checked');
    if (selected) save(selectAnswer(state, Number(selected.value), questions), 'verdict');
  });
  next.addEventListener('click', () => {
    const updated = advance(state, questions);
    save(updated, updated.position === questions.length ? 'result-title' : 'question-title');
  });
  byId('restart').addEventListener('click', () => save(readAttempt(null, questions), 'question-title'));
  window.addEventListener('storage', event => {
    if (event.key !== storageKey && event.key !== null) return;
    state = readAttempt(event.newValue, questions);
    render();
  });
  byId('test-view').hidden = false;
  render();
}

if (typeof document !== 'undefined') startExam(abschlussFragen);
