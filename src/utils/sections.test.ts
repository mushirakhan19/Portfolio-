import assert from 'node:assert/strict';
import test from 'node:test';
import {
  AI_PRODUCT_WORKFLOWS,
  CONNECT_OPTIONS,
  CONTACT_FORM_ENDPOINT,
  PRODUCT_BUILDING_PROCESS,
} from '../data/sections';
import {
  hasContactFormErrors,
  isConnectPlaceholder,
  isFormEndpointConfigured,
  formatContactDraft,
  validateContactForm,
} from './sections';

test('product building process includes all six ordered stages and highlight statement', () => {
  assert.equal(PRODUCT_BUILDING_PROCESS.stages.length, 6);
  assert.deepEqual(
    PRODUCT_BUILDING_PROCESS.stages.map((s) => s.title),
    [
      'Problem Solving',
      'Rapid Prototyping',
      'One-Page PRD',
      'MVP Definition',
      'Development & Collaboration',
      'Validation & Improvement',
    ],
  );
  assert.equal(
    PRODUCT_BUILDING_PROCESS.highlightStatement,
    'Prototype First. Document Clearly. Build What Matters.',
  );
});

test('AI product workflows match both projects, exact stages, and tool list without banned backend claims', () => {
  assert.equal(AI_PRODUCT_WORKFLOWS.projects.length, 2);
  const interviewer = AI_PRODUCT_WORKFLOWS.projects[0];
  const studio = AI_PRODUCT_WORKFLOWS.projects[1];

  assert.deepEqual(interviewer.workflowSteps, [
    'Candidate Information',
    'Interview Workflow',
    'AI Prompt and Question Flow',
    'Candidate Responses',
    'Evaluation Logic',
    'Structured Assessment',
    'Human Review',
  ]);
  assert.deepEqual(studio.workflowSteps, [
    'User Input',
    'Preference Selection',
    'Prompt Workflow',
    'AI-Generated Output / Preview',
    'User Review and Refinement',
    'Final Personalised Experience',
  ]);
  assert.deepEqual(AI_PRODUCT_WORKFLOWS.tools, [
    'ChatGPT',
    'Claude',
    'Gemini',
    'Lovable',
    'Bolt.ai',
    'Figma',
  ]);

  const serialized = JSON.stringify(AI_PRODUCT_WORKFLOWS).toLowerCase();
  for (const forbidden of ['langchain', 'vector database', 'openai api', 'rag ', 'python']) {
    assert.equal(serialized.includes(forbidden), false, `unexpected term: ${forbidden}`);
  }
});

test('contact options configure live Email, Phone, LinkedIn, and GitHub with editable Resume', () => {
  assert.deepEqual(
    CONNECT_OPTIONS.map((o) => o.id),
    ['email', 'phone', 'linkedin', 'resume', 'github'],
  );
  const byId = Object.fromEntries(CONNECT_OPTIONS.map((o) => [o.id, o]));
  assert.equal(byId.email.href, 'mailto:mushirakhan070@gmail.com');
  assert.equal(isConnectPlaceholder(byId.email), false);
  assert.equal(byId.phone.href, 'tel:+917723833942');
  assert.equal(isConnectPlaceholder(byId.phone), false);
  assert.equal(byId.linkedin.href, 'https://www.linkedin.com/in/mushirakhan/');
  assert.equal(isConnectPlaceholder(byId.linkedin), false);
  assert.equal(byId.resume.href, '/assets/aistudio/Mushira_Khan_PM_CV1__5__03f49d01.pdf');
  assert.equal(isConnectPlaceholder(byId.resume), false);
  assert.equal(byId.github.href, 'https://github.com/mushirakhan19');
  assert.equal(isConnectPlaceholder(byId.github), false);
});

test('contact form validation rejects incomplete inputs and treats company as optional', () => {
  const invalid = validateContactForm({ name: 'A', email: 'not-an-email', message: 'Hi' });
  assert.equal(hasContactFormErrors(invalid), true);
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.message);

  const validWithoutCompany = validateContactForm({
    name: 'Aanya Sharma',
    email: 'aanya@studio.org',
    message: 'I would love to connect about a product management role.',
  });
  assert.equal(hasContactFormErrors(validWithoutCompany), false);

  const validWithCompany = validateContactForm({
    name: 'Aanya Sharma',
    email: 'aanya@studio.org',
    company: 'Northstar Studio',
    message: 'I would love to connect about a product management role.',
  });
  assert.equal(hasContactFormErrors(validWithCompany), false);
});

test('formatContactDraft includes company only when provided', () => {
  const plain = formatContactDraft({
    name: 'Aanya Sharma',
    email: 'aanya@studio.org',
    company: '   ',
    message: 'Hello Mushira!',
  });
  assert.equal(plain.includes('Company / Organisation'), false);

  const withCompany = formatContactDraft({
    name: 'Aanya Sharma',
    email: 'aanya@studio.org',
    company: 'Northstar Studio',
    message: 'Hello Mushira!',
  });
  assert.equal(withCompany.includes('Company / Organisation: Northstar Studio'), true);
});

test('form endpoint detection prevents fake success state when unconfigured', () => {
  assert.equal(isFormEndpointConfigured(CONTACT_FORM_ENDPOINT), false);
  assert.equal(isFormEndpointConfigured(''), false);
  assert.equal(isFormEndpointConfigured('not-a-url'), false);
  assert.equal(isFormEndpointConfigured('https://formspree.io/f/example123'), true);
});
