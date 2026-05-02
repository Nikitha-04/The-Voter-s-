const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const root = join(__dirname, '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
const appJs = readFileSync(join(root, 'js', 'app.js'), 'utf8');
const registrationJs = readFileSync(join(root, 'js', 'registration.js'), 'utf8');

function test(name, fn) {
  try {
    fn();
    console.log(`PASS ${name}`);
  } catch (error) {
    console.error(`FAIL ${name}`);
    throw error;
  }
}

test('assistant UI and behavior are present', () => {
  assert.match(html, /id="assistant-panel"/);
  assert.match(appJs, /function initAssistant\(\)/);
  assert.match(appJs, /Use Form 8 for shifting residence/);
});

test('external blank links use noopener noreferrer', () => {
  const blankLinks = html.match(/<a\b[^>]*target="_blank"[^>]*>/g) || [];
  assert.ok(blankLinks.length > 0, 'expected at least one external link');
  for (const link of blankLinks) {
    assert.match(link, /rel="noopener noreferrer"/);
  }
});

test('outdated voter form guidance is removed', () => {
  assert.doesNotMatch(html, /Form 8A|Form 6 \+ Form 7/);
  assert.doesNotMatch(registrationJs, /Form 8A|Form 6 \+ Form 7/);
  assert.match(registrationJs, /Form 8/);
});

test('accessibility landmarks for modal and live updates exist', () => {
  assert.match(html, /role="dialog"/);
  assert.match(html, /aria-modal="true"/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /aria-label="Open navigation menu"/);
});

test('demo data is clearly disclosed', () => {
  assert.match(html, /Demo mode:/);
  assert.match(html, /demo purposes/);
});

test('polling process education stepper is present', () => {
  assert.match(html, /id="polling-process"/);
  assert.match(html, /Queueing/);
  assert.match(html, /Verification/);
  assert.match(html, /Voting/);
  assert.match(html, /Why it matters/);
  assert.match(appJs, /function initPollingProcess\(\)/);
});
