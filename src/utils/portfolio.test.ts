import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CONTACT_LINKS,
  PRODUCT_APPROACH,
  SELECTED_WORK,
  SITE_PROFILE,
} from '../data/portfolio';
import {
  CAMPUSNEST_CASE_STUDY,
  CAMPUSNEST_PROTOTYPE_LINK,
  JEWELLERY_CASE_STUDY,
  JOB_APP_CASE_STUDY,
  SCENTARO_CASE_STUDY,
} from '../data/caseStudies';
import {
  buildCaseStudyHash,
  clampStageIndex,
  formatApproachSequence,
  getAdjacentProjects,
  getProjectMetadata,
  getProjectStatusLabel,
  hasLiveWebsite,
  isPlaceholderContact,
  isValidHttpUrl,
  parseCaseStudyRoute,
} from './portfolio';

test('selected work contains exactly four requested projects', () => {
  assert.equal(SELECTED_WORK.length, 4);
  assert.deepEqual(
    SELECTED_WORK.map((project) => project.title),
    ['Jewellery', 'Stayscope', 'Scentaro', 'Job App'],
  );
});

test('live website links match brief exactly for all three projects', () => {
  const jewellery = SELECTED_WORK.find((p) => p.id === 'jewellery');
  const stayscope = SELECTED_WORK.find((p) => p.id === 'stayscope');
  const scentaro = SELECTED_WORK.find((p) => p.id === 'scentaro');

  assert.ok(jewellery && hasLiveWebsite(jewellery));
  assert.equal(jewellery.liveUrl, 'https://d2-c-jewellery-case-study.vercel.app/');
  assert.equal(getProjectStatusLabel(jewellery), 'Live Product');

  assert.ok(stayscope && hasLiveWebsite(stayscope));
  assert.equal(stayscope.liveUrl, 'https://stayscope11.vercel.app/');
  assert.equal(getProjectStatusLabel(stayscope), 'Live Product');

  assert.ok(scentaro && hasLiveWebsite(scentaro));
  assert.equal(scentaro.liveUrl, 'https://d2c-app-7bcq.vercel.app/');
  assert.equal(getProjectStatusLabel(scentaro), 'Live Product');

  const jobApp = SELECTED_WORK.find((p) => p.id === 'job-app');
  assert.ok(jobApp && !hasLiveWebsite(jobApp));
  assert.equal(getProjectStatusLabel(jobApp), 'Portfolio Project');
});

test('project metadata formatting uses unboxed typographic separator', () => {
  const stayscope = SELECTED_WORK[1];
  assert.equal(
    getProjectMetadata(stayscope),
    'Student Accommodation Platform · Live Product',
  );
});

test('product approach matches exact six-step sequence', () => {
  assert.equal(PRODUCT_APPROACH.length, 6);
  assert.equal(
    formatApproachSequence(PRODUCT_APPROACH),
    'Problem Solving → Prototype → One-page PRD → MVP → Development → Launch',
  );
});

test('contact links configure live LinkedIn and Email while keeping Resume editable', () => {
  assert.deepEqual(
    CONTACT_LINKS.map((link) => link.id),
    ['linkedin', 'email', 'resume'],
  );
  const linkedin = CONTACT_LINKS.find((link) => link.id === 'linkedin');
  const email = CONTACT_LINKS.find((link) => link.id === 'email');
  const resume = CONTACT_LINKS.find((link) => link.id === 'resume');

  assert.equal(linkedin?.href, 'https://www.linkedin.com/in/mushirakhan/');
  assert.equal(linkedin && isPlaceholderContact(linkedin), false);
  assert.equal(email?.href, 'mailto:mushirakhan070@gmail.com');
  assert.equal(email && isPlaceholderContact(email), false);
  assert.equal(resume?.href, '/assets/aistudio/Mushira_Khan_PM_CV1__5__03f49d01.pdf');
  assert.equal(resume && isPlaceholderContact(resume), false);
});

test('url validation and stage clamping handle edge cases safely', () => {
  assert.equal(isValidHttpUrl('https://d2-c-jewellery-case-study.vercel.app/'), true);
  assert.equal(isValidHttpUrl('javascript:alert(1)'), false);
  assert.equal(isValidHttpUrl('#placeholder'), false);
  assert.equal(isValidHttpUrl(undefined), false);

  assert.equal(clampStageIndex(-2, 6), 0);
  assert.equal(clampStageIndex(3, 6), 3);
  assert.equal(clampStageIndex(99, 6), 5);
  assert.equal(clampStageIndex(1, 0), 0);
});

test('site profile matches requested identity, B2B scope, and headline', () => {
  assert.equal(SITE_PROFILE.name, 'Mushira Khan');
  assert.equal(SITE_PROFILE.role, 'Associate Product Manager');
  assert.equal(SITE_PROFILE.specialisation.includes('B2B'), true);
  assert.equal(
    SITE_PROFILE.headline,
    'Turning User Problems into Meaningful Product Experiences.',
  );
});

test('case study hash routing parses valid routes and ignores homepage anchors', () => {
  assert.equal(parseCaseStudyRoute('#/work/jewellery'), 'jewellery');
  assert.equal(parseCaseStudyRoute('#/work/stayscope'), 'stayscope');
  assert.equal(parseCaseStudyRoute('#/work/campusnest'), 'stayscope');
  assert.equal(parseCaseStudyRoute('#/work/scentaro'), 'scentaro');
  assert.equal(parseCaseStudyRoute('#/work/job-app'), 'job-app');
  assert.equal(parseCaseStudyRoute('#/work/jobapp'), 'job-app');
  assert.equal(parseCaseStudyRoute('#work'), null);
  assert.equal(parseCaseStudyRoute('#about'), null);
  assert.equal(parseCaseStudyRoute('#/work/unknown'), null);
  assert.equal(buildCaseStudyHash('stayscope'), '#/work/stayscope');
  assert.equal(buildCaseStudyHash('job-app'), '#/work/job-app');
});

test('adjacent project helper cycles smoothly across all four projects', () => {
  const fromJewellery = getAdjacentProjects('jewellery', SELECTED_WORK);
  assert.equal(fromJewellery?.prev.id, 'job-app');
  assert.equal(fromJewellery?.next.id, 'stayscope');

  const fromStayscope = getAdjacentProjects('stayscope', SELECTED_WORK);
  assert.equal(fromStayscope?.prev.id, 'jewellery');
  assert.equal(fromStayscope?.next.id, 'scentaro');

  const fromJobApp = getAdjacentProjects('job-app', SELECTED_WORK);
  assert.equal(fromJobApp?.prev.id, 'scentaro');
  assert.equal(fromJobApp?.next.id, 'jewellery');
});

test('case studies preserve exact brief links, labels, and solution counts', () => {
  assert.equal(
    JEWELLERY_CASE_STUDY.liveUrl,
    'https://d2-c-jewellery-case-study.vercel.app/',
  );
  assert.equal(
    SCENTARO_CASE_STUDY.liveUrl,
    'https://d2c-app-7bcq.vercel.app/',
  );
  assert.equal(SCENTARO_CASE_STUDY.solutions.length, 5);
  assert.deepEqual(
    SCENTARO_CASE_STUDY.solutions.map((s) => s.title),
    [
      'Scent Quiz',
      'Wishlist',
      'Smart Replenishment',
      'Subscription Model',
      'UI/UX Redesign',
    ],
  );
  assert.equal(CAMPUSNEST_CASE_STUDY.title, 'Stayscope');
  assert.equal(CAMPUSNEST_CASE_STUDY.liveUrl, 'https://stayscope11.vercel.app/');
  assert.equal(
    CAMPUSNEST_CASE_STUDY.statusLabel,
    'Live Website Available',
  );
  assert.deepEqual(
    CAMPUSNEST_CASE_STUDY.competitors.map((c) => c.name),
    ['Uhome', 'University Living'],
  );
  assert.equal(JEWELLERY_CASE_STUDY.role.title, 'Associate Product Manager');
  assert.equal(CAMPUSNEST_CASE_STUDY.role.title, 'Associate Product Manager');
  assert.equal(SCENTARO_CASE_STUDY.role.title, 'Associate Product Manager');
  assert.equal(JOB_APP_CASE_STUDY.role.title, 'Associate Product Manager');
  assert.equal(JOB_APP_CASE_STUDY.subtitle, 'Native Mobile App · All States');
  assert.equal(CAMPUSNEST_PROTOTYPE_LINK.isPlaceholder, true);
  assert.deepEqual(
    CAMPUSNEST_CASE_STUDY.b2bLayers.map((layer) => layer.title),
    ['Supply-Side Onboarding', 'Demand & Channel Partnerships'],
  );
  assert.deepEqual(
    JEWELLERY_CASE_STUDY.competitors.map((c) => c.name),
    ['CaratLane', 'BlueStone', 'GIVA'],
  );
  assert.deepEqual(
    SCENTARO_CASE_STUDY.competitors.map((c) => c.name),
    ['Bella Vita Luxury', 'Skinn by Titan', 'House of EM5'],
  );
  assert.deepEqual(
    JOB_APP_CASE_STUDY.competitors.map((c) => c.name),
    ['Naukri', 'Apna', 'Indeed'],
  );
  assert.equal('screenshotSlots' in JOB_APP_CASE_STUDY, false);
});

