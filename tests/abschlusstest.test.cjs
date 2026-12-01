const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const questions = require('../klausur/abschlusstest/fragen.js');
const { readAttempt, selectAnswer, advance, score } = require('../klausur/abschlusstest/test.js');

test('all 15 questions have distinct answers, individual feedback and a matching film', () => {
  assert.equal(questions.length, 15);
  assert.deepEqual(questions.map(q => q.id), Array.from({ length: 15 }, (_, i) => i + 1));
  assert.equal(new Set(questions.map(q => q.prompt)).size, questions.length);
  assert.deepEqual([...new Set(questions.map(q => q.film))].sort(), [1, 2, 3, 4, 5, 6]);
  for (const q of questions) {
    assert.equal(q.options.length, 4);
    assert.equal(q.explanations.length, q.options.length);
    assert.equal(new Set(q.options.map(s => s.trim())).size, q.options.length);
    assert.equal(new Set(q.explanations.map(s => s.trim())).size, q.options.length);
    assert(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < q.options.length);
    for (const text of [q.topic, q.prompt, q.takeaway, ...q.options, ...q.explanations]) {
      assert.equal(typeof text, 'string', 'question ' + q.id);
      assert(text.trim(), 'empty text in question ' + q.id);
    }
  }
});

test('the Klausurtraining links to the published final test', () => {
  const root = path.join(__dirname, '../klausur');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(html, /href=["'](?:\.\/)?abschlusstest\/(?:index\.html)?(?:#[^"']*)?["']/);
  assert(fs.existsSync(path.join(root, 'abschlusstest/index.html')));
});

test('new and unreadable attempts start at the first unanswered question', () => {
  for (const raw of [null, '', '{', 'null', '[]']) {
    const restored = readAttempt(raw, questions);
    assert.equal(restored.position, 0);
    assert.deepEqual(restored.answers, []);
    assert.equal(score(restored, questions), 0);
  }
});

test('submit and advance are separate immutable steps, including after reload', () => {
  const initial = Object.freeze({ position: 0, answers: Object.freeze([]) });
  assert.deepEqual(advance(initial, questions), initial);
  for (const invalid of [-1, 4, 0.5, '1', null]) {
    assert.deepEqual(selectAnswer(initial, invalid, questions), initial);
  }
  const choice = questions[0].correct;
  const submitted = selectAnswer(initial, choice, questions);
  assert.deepEqual(initial.answers, []);
  assert.equal(submitted.position, 0);
  assert.deepEqual(submitted.answers, [choice]);
  assert.deepEqual(readAttempt(JSON.stringify(submitted), questions), submitted);
  assert.deepEqual(selectAnswer(submitted, (choice + 1) % 4, questions), submitted);
  const next = advance(submitted, questions);
  assert.equal(submitted.position, 0);
  assert.equal(next.position, 1);
  assert.deepEqual(next.answers, [choice]);
  assert.deepEqual(readAttempt(JSON.stringify(next), questions), next);
  assert.deepEqual(advance(next, questions), next);
});

test('the completed score counts only earned points and survives reload', () => {
  let state = readAttempt(null, questions);
  let earned = 0;
  for (const [i, question] of questions.entries()) {
    const right = i % 3 !== 0;
    state = selectAnswer(state, right ? question.correct : (question.correct + 1) % 4, questions);
    if (right) earned++;
    assert.equal(score(state, questions), earned);
    state = advance(state, questions);
  }
  assert.equal(earned, 10);
  assert.equal(state.position, 15);
  assert.equal(state.answers.length, 15);
  const restored = readAttempt(JSON.stringify(state), questions);
  assert.deepEqual(restored, state);
  assert.equal(score(restored, questions), 10);
  assert.deepEqual(advance(restored, questions), restored);
  assert.deepEqual(selectAnswer(restored, 0, questions), restored);
});

test('corrupt saved data cannot skip unanswered questions or introduce invalid choices', () => {
  const key = questions[0].correct;
  for (const raw of [
    { answers: [], position: 15 },
    { answers: [key, 99, 2], position: 15 },
    { answers: ['3', 1], position: -5 },
    { answers: 'invalid', position: 100 },
    { answers: Array(22).fill(0), position: 30 }
  ]) {
    const state = readAttempt(JSON.stringify(raw), questions);
    assert(Number.isInteger(state.position) && state.position >= 0);
    assert(state.position <= state.answers.length);
    assert(state.answers.length <= questions.length);
    for (const [i, a] of state.answers.entries()) {
      assert(Number.isInteger(a) && a >= 0 && a < questions[i].options.length);
    }
    if (raw.answers[1] === 99) assert(state.answers.length <= 1);
  }
});

test('resume preserves the latest feedback and recovers out-of-range positions', () => {
  const answers = questions.slice(0, 3).map(q => q.correct);
  for (const [position, expected] of [[2, 2], [3, 3], [0, 2], [20, 3], [undefined, 3]]) {
    const restored = readAttempt(JSON.stringify({ answers, position }), questions);
    assert.deepEqual(restored.answers, answers);
    assert.equal(restored.position, expected);
  }
});
