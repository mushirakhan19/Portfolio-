import assert from 'node:assert/strict';
import test from 'node:test';
import { PRD_MVP_BY_ID } from '../data/prdMvp';
import {
  clampScore,
  normalizeStringArray,
  parseJsonObject,
  sanitizeText,
  validateEvaluationInput,
  validateQuestionInput,
  validateScentaroInput,
  validateStudioInput,
} from './ai';

test('sanitizeText trims and enforces maxLength', () => {
  assert.equal(sanitizeText('  Product Manager  ', 20), 'Product Manager');
  assert.equal(sanitizeText('abcdefghij', 4), 'abcd');
  assert.equal(sanitizeText(123, 10), '');
});

test('clampScore bounds scores cleanly between 1 and 5', () => {
  assert.equal(clampScore(0), 1);
  assert.equal(clampScore(3.6), 4);
  assert.equal(clampScore(9), 5);
  assert.equal(clampScore('invalid'), 1);
});

test('parseJsonObject handles raw JSON, fenced JSON, and invalid inputs safely', () => {
  assert.deepEqual(parseJsonObject('{"headline":"Hi"}'), { headline: 'Hi' });
  assert.deepEqual(parseJsonObject('```json\n{"a":1}\n```'), { a: 1 });
  assert.equal(parseJsonObject('[1,2,3]'), null);
  assert.equal(parseJsonObject('not json'), null);
  assert.equal(parseJsonObject(undefined), null);
});

test('AI route validators reject short/missing inputs and accept valid payloads', () => {
  assert.equal(validateQuestionInput({ role: 'A' }).ok, false);
  assert.equal(validateQuestionInput({ role: 'Associate PM', level: 'Fresher' }).ok, true);

  assert.equal(
    validateEvaluationInput({ role: 'PM', question: 'Short', answer: 'Too short' }).ok,
    false,
  );
  assert.equal(
    validateEvaluationInput({
      role: 'PM',
      level: '1–3 years',
      question: 'How would you prioritise features for a v1 MVP?',
      answer: 'I would map user impact against engineering effort and align on one core metric.',
    }).ok,
    true,
  );

  assert.equal(validateStudioInput({ idea: 'Hi' }).ok, false);
  assert.equal(
    validateStudioInput({
      idea: 'Guided perfume quiz with sample pack recommendations',
      audience: 'Gen Z Shoppers',
      tone: 'Minimal Editorial',
    }).ok,
    true,
  );

  assert.equal(validateScentaroInput({ query: 'hi' }).ok, false);
  const validScentaro = validateScentaroInput({
    query: 'Suggest a fresh perfume for office',
    mode: 'occasion',
  });
  assert.equal(validScentaro.ok, true);
  if (validScentaro.ok) {
    assert.equal(validScentaro.mode, 'occasion');
  }
  const fallbackMode = validateScentaroInput({
    query: 'Clean citrus gift under calm aesthetic',
    mode: 'unknown-mode',
  });
  assert.equal(fallbackMode.ok, true);
  if (fallbackMode.ok) {
    assert.equal(fallbackMode.mode, 'chat');
  }
});

test('normalizeStringArray trims, removes blanks, and caps items', () => {
  assert.deepEqual(normalizeStringArray(['  a ', '', 'b', 'c', 'd'], 3), ['a', 'b', 'c']);
  assert.deepEqual(normalizeStringArray('not-array', 3), []);
});

test('PRD_MVP_BY_ID provides complete One-Page PRD & MVP specs for all six products', () => {
  const expectedIds = [
    'jewellery',
    'stayscope',
    'scentaro',
    'job-app',
    'ai-interviewer',
    'ai-studio',
  ] as const;

  for (const id of expectedIds) {
    const doc = PRD_MVP_BY_ID[id];
    assert.ok(doc, `missing PRD/MVP for ${id}`);
    assert.ok(doc.objective.length > 20);
    assert.ok(doc.userStories.length >= 3);
    assert.ok(doc.successMetrics.length >= 3);
    assert.ok(doc.mvpMustHave.length >= 3);
    assert.ok(doc.postMvpNext.length >= 2);
  }
});
