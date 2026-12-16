// Runs the regression and writes regression-report.md (passed/failed + failure reasons)
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const target = process.argv[2] || './tests/salesforceUITests.spec.js';
const jsonFile = path.join(root, 'test-results', 'results.json');
fs.mkdirSync(path.dirname(jsonFile), { recursive: true });

const run = spawnSync('npx', ['playwright', 'test', target, '--reporter=json'], {
  cwd: root,
  shell: true,
  encoding: 'utf8',
  maxBuffer: 1024 * 1024 * 200,
  env: { ...process.env, PLAYWRIGHT_JSON_OUTPUT_NAME: jsonFile },
});

const strip = (s = '') => s.replace(/\u001b\[[0-9;]*m/g, '').trim();
let data;
try {
  data = JSON.parse(fs.readFileSync(jsonFile, 'utf8'));
} catch {
  const md = `# Regression Report\n\nCould not parse Playwright output.\n\n\`\`\`\n${strip(run.stdout)}\n${strip(run.stderr)}\n\`\`\`\n`;
  fs.writeFileSync(path.join(root, 'regression-report.md'), md);
  console.log(md);
  process.exit(1);
}

const results = [];
const walk = (suite, file) => {
  for (const spec of suite.specs || []) {
    for (const t of spec.tests) {
      const last = t.results[t.results.length - 1] || {};
      const err = (last.errors && last.errors[0]) || last.error;
      results.push({
        file: spec.file || file,
        title: spec.title,
        status: t.status === 'expected' ? 'passed' : t.status === 'skipped' ? 'skipped' : t.status === 'flaky' ? 'flaky' : 'failed',
        duration: last.duration || 0,
        reason: err ? strip(err.message) : '',
        line: spec.line,
      });
    }
  }
  for (const s of suite.suites || []) walk(s, suite.file || file);
};
for (const s of data.suites) walk(s, s.file);

const by = (st) => results.filter((r) => r.status === st);
const failed = by('failed');
const passed = by('passed');
const other = results.filter((r) => !['failed', 'passed'].includes(r.status));

let md = `# Regression Report\n\n- Command: \`npx playwright test ${target}\`\n- Date: ${new Date().toISOString()}\n`;
md += `- Total: ${results.length} | Passed: ${passed.length} | Failed: ${failed.length} | Other: ${other.length}\n\n`;
md += `## Failed\n\n`;
md += failed.length
  ? failed.map((r) => `### ❌ ${r.title}\n- File: \`${r.file}:${r.line}\`\n- Duration: ${r.duration} ms\n- Reason:\n\n\`\`\`\n${r.reason || 'No error message captured'}\n\`\`\`\n`).join('\n')
  : 'None 🎉\n';
md += `\n## Passed\n\n`;
md += passed.length ? passed.map((r) => `- ✅ ${r.title} (${r.duration} ms)`).join('\n') : 'None';
if (other.length) md += `\n\n## Skipped / Flaky\n\n` + other.map((r) => `- ⚠️ ${r.title} — ${r.status}`).join('\n');
md += '\n';

fs.writeFileSync(path.join(root, 'regression-report.md'), md);
console.log(`Report written: regression-report.md (passed ${passed.length}, failed ${failed.length})`);
process.exit(failed.length ? 1 : 0);
