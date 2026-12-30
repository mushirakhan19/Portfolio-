import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ZARIYAH_DECISIONS,
  ZARIYAH_DEFAULT_METRICS,
  ZARIYAH_DEFAULT_QUOTES,
  ZARIYAH_IMPACT_BUCKETS,
  ZARIYAH_LEARNINGS,
  ZARIYAH_META,
  ZARIYAH_SCREENSHOT_VIEWS,
} from '../data/zariyahCaseStudy';
import { parseCaseStudyRoute } from './portfolio';
import {
  calculateRiceScore,
  countMetricStatuses,
  getMetricRowStatus,
  getMetricStatusLabel,
  getSafeExternalHref,
  hasRicePartialInput,
  isValidImageFileType,
  updateMetricField,
} from './zariyah';

test('calculateRiceScore returns null when any input is missing, invalid, or out of range', () => {
  assert.equal(
    calculateRiceScore({ reach: '', impact: '', confidence: '', effort: '' }),
    null,
  );
  assert.equal(
    calculateRiceScore({ reach: '1000', impact: '2', confidence: '80', effort: '' }),
    null,
  );
  assert.equal(
    calculateRiceScore({ reach: '1000', impact: '2', confidence: '150', effort: '2' }),
    null,
  );
  assert.equal(
    calculateRiceScore({ reach: '0', impact: '2', confidence: '80', effort: '2' }),
    null,
  );
  assert.equal(
    calculateRiceScore({ reach: 'abc', impact: '2', confidence: '80', effort: '2' }),
    null,
  );
});

test('calculateRiceScore computes exact score only when all verified inputs are valid', () => {
  assert.equal(
    calculateRiceScore({ reach: '1200', impact: '2', confidence: '80', effort: '4' }),
    480,
  );
  assert.equal(
    calculateRiceScore({ reach: '500', impact: '1.5', confidence: '75', effort: '2.5' }),
    225,
  );
  assert.equal(
    hasRicePartialInput({ reach: '', impact: '', confidence: '', effort: '' }),
    false,
  );
  assert.equal(
    hasRicePartialInput({ reach: '500', impact: '', confidence: '', effort: '' }),
    true,
  );
});

test('default metrics contain all 7 requested items with zero fabricated numbers', () => {
  assert.equal(ZARIYAH_DEFAULT_METRICS.length, 7);
  assert.deepEqual(
    ZARIYAH_DEFAULT_METRICS.map((m) => m.name),
    [
      'Wishlist addition rate',
      'Wishlist revisit rate',
      'Wishlist-to-cart conversion',
      'Wishlist-to-purchase conversion',
      'Product discovery click-through rate',
      'Product page-to-add-to-cart conversion',
      'Overall purchase conversion',
    ],
  );
  const summary = countMetricStatuses(ZARIYAH_DEFAULT_METRICS);
  assert.deepEqual(summary, {
    total: 7,
    measured: 0,
    inProgress: 0,
    toMeasure: 7,
  });
});

test('metric status updates accurately as baseline and post-launch values are entered', () => {
  let updated = updateMetricField(
    ZARIYAH_DEFAULT_METRICS,
    'wishlist-addition-rate',
    'baseline',
    '4.2%',
  );
  assert.equal(getMetricRowStatus(updated[0]), 'in-progress');
  assert.equal(getMetricStatusLabel(getMetricRowStatus(updated[0])), 'In progress');

  updated = updateMetricField(
    updated,
    'wishlist-addition-rate',
    'postLaunch',
    '6.0%',
  );
  assert.equal(getMetricRowStatus(updated[0]), 'measured');
  assert.equal(getMetricStatusLabel(getMetricRowStatus(updated[0])), 'Recorded');

  assert.deepEqual(countMetricStatuses(updated), {
    total: 7,
    measured: 1,
    inProgress: 0,
    toMeasure: 6,
  });
});

test('Zariyah content maintains factual live metadata and placeholder integrity', () => {
  assert.equal(ZARIYAH_META.liveUrl, 'https://d2-c-jewellery-case-study.vercel.app/');
  assert.equal(ZARIYAH_META.projectType, 'Professional client project');
  assert.equal(ZARIYAH_META.role, 'Associate Product Manager');
  assert.equal(ZARIYAH_SCREENSHOT_VIEWS.length, 4);
  assert.equal(ZARIYAH_DECISIONS.length, 5);
  assert.equal(ZARIYAH_IMPACT_BUCKETS.length, 4);
  assert.equal(ZARIYAH_LEARNINGS.length, 6);
  assert.ok(ZARIYAH_DEFAULT_QUOTES.every((q) => q.isPlaceholder));
});

test('route alias #/work/zariyah resolves to jewellery without breaking existing routes', () => {
  assert.equal(parseCaseStudyRoute('#/work/zariyah'), 'jewellery');
  assert.equal(parseCaseStudyRoute('#/work/jewellery'), 'jewellery');
  assert.equal(parseCaseStudyRoute('#/work/stayscope'), 'stayscope');
  assert.equal(parseCaseStudyRoute('#/work/campusnest'), 'stayscope');
  assert.equal(parseCaseStudyRoute('#/work/scentaro'), 'scentaro');
});

test('image type and external URL validators reject unsafe inputs', () => {
  assert.equal(isValidImageFileType('image/png'), true);
  assert.equal(isValidImageFileType('image/jpeg'), true);
  assert.equal(isValidImageFileType('image/svg+xml'), false);
  assert.equal(getSafeExternalHref('https://d2-c-jewellery-case-study.vercel.app/'), 'https://d2-c-jewellery-case-study.vercel.app/');
  assert.equal(getSafeExternalHref('javascript:alert(1)'), null);
});
