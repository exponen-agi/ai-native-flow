const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('--- Validating AI-Native Flow Project ---');

// 1. Check required entrypoints & assets
const requiredFiles = [
  'index.html',
  'assets/css/app.css',
  'assets/js/profile.js',
  'assets/js/kb.js',
  'assets/js/kb-company.js',
  'assets/js/engine.js',
  'assets/js/engine-views.js',
  'assets/js/graph.js',
  'assets/js/network.js',
  'assets/js/activate.js',
  'assets/js/peek.js',
  'assets/js/app.js'
];

for (const file of requiredFiles) {
  if (!fs.existsSync(file)) {
    console.error(`[ERROR] Missing required file: ${file}`);
    process.exit(1);
  }
}
console.log(`[PASS] All ${requiredFiles.length} core files present.`);

// 2. Syntax check JS files
const jsFiles = fs.readdirSync('assets/js').filter(f => f.endsWith('.js'));
for (const f of jsFiles) {
  const fullPath = path.join('assets/js', f);
  try {
    execSync(`node --check "${fullPath}"`, { stdio: 'pipe' });
  } catch (err) {
    console.error(`[ERROR] Syntax error in ${fullPath}:`, err.message);
    process.exit(1);
  }
}
console.log(`[PASS] Syntax check passed on ${jsFiles.length} JavaScript files.`);

// 3. Engine verification test
try {
  const profile = fs.readFileSync('assets/js/profile.js', 'utf8');
  const kb = fs.readFileSync('assets/js/kb.js', 'utf8');
  const kbCompany = fs.readFileSync('assets/js/kb-company.js', 'utf8');
  const engine = fs.readFileSync('assets/js/engine.js', 'utf8');
  const engineViews = fs.readFileSync('assets/js/engine-views.js', 'utf8');

  // Evaluate in sandbox
  const vm = require('vm');
  const ctx = {
    console,
    Math,
    Date,
    Set,
    Map,
    Array,
    Object,
    String,
    Number,
    Boolean,
    parseInt,
    parseFloat
  };
  vm.createContext(ctx);
  vm.runInContext(profile + '\n' + kb + '\n' + kbCompany + '\n' + engine + '\n' + engineViews, ctx);

  const testCases = [
    { org: 'startup-seed', journey: 'product-fit', industry: 'software', domain: 'saas', goal: 'ship-faster', engineers: 'small', budget: 'to2k', constraints: [] },
    { org: 'enterprise-large', journey: 'established', industry: 'fintech', domain: 'services', goal: 'compliance', engineers: 'large', budget: 'over10k', constraints: ['regulated'] },
    { org: 'solo', journey: 'idea', industry: 'ecommerce', domain: 'ecommerce', goal: 'validate', engineers: 'none', budget: 'under200', constraints: [] }
  ];

  for (const tc of testCases) {
    const bp = ctx.buildFullBlueprint(tc);
    if (!bp || !bp.tier || !bp.metrics || bp.metrics.length === 0) {
      throw new Error(`Failed to generate full blueprint for ${tc.org}`);
    }
    const sc = ctx.computeOutcomeScorecard(bp);
    if (!sc || typeof sc.flowScore !== 'number') {
      throw new Error(`Failed to compute outcome scorecard for ${tc.org}`);
    }
    const rsc = ctx.computeRiskScorecard(bp.risks, tc, bp.tier);
    if (!rsc || typeof rsc.total !== 'number' || rsc.total === 0) {
      throw new Error(`Failed to compute risk scorecard for ${tc.org}`);
    }
    if (!bp.risks || bp.risks.length === 0 || !bp.risks[0].impact) {
      throw new Error(`Risks missing rich impact metadata for ${tc.org}`);
    }
  }

  // 4. Value simulator: more input never lowers value, zero stays zero, losses are not hidden
  const check = (ok, what) => { if (!ok) throw new Error(what); };
  const small = { budget: 'under200' }, big = { budget: 'over10k' };
  const roi = ctx.computeRoi(small, 5, 37, 1);
  check(roi.annualHrs === 250 && roi.annualDollars === 9250, 'ROI arithmetic is wrong');
  check(Math.abs(roi.multiple - 9250 / 1800) < 1e-9, 'ROI multiple is wrong');
  check(ctx.computeRoi(small, 5, 37, 0).annualDollars === 0, 'Zero hours must save nothing');
  check(/Costs more/.test(ctx.computeRoi(big, 5, 37, 1).roiLabel), 'A loss must be shown as a loss');

  // 5. A small service business with nobody technical gets no code tools, and a real team size
  const salon = ctx.buildFullBlueprint({ org: 'smb-small', stage: 'smb', journey: 'established', industry: 'personal-care', domain: 'services', goal: 'ops-cost', engineers: 'none', budget: 'under200', constraints: [] });
  ['tool-source-control', 'tool-agent-ide', 'tool-ci', 'implementer', 'branch-protection'].forEach(id =>
    check(!salon.index.has(id), `Code step ${id} in a plan with nobody technical`));
  check(ctx.computeOutcomeScorecard(salon).teamSize === 5, 'Team size must not come from technical headcount alone');

  // 6. Solo and startup plans name several coding tools; a no-code plan gets a spreadsheet
  const picks = bp => Object.fromEntries(bp.views.stack.picks.map(p => [p.category.id, p.best.name]));
  const startup = ctx.buildFullBlueprint({ org: 'startup-seed', stage: 'startup', journey: 'product-fit', industry: 'software', domain: 'saas', goal: 'ship-faster', engineers: 'small', budget: 'to2k', constraints: ['regulated'] });
  check(picks(startup)['agent-ide'] === 'OpenAI Codex, Claude Code, Replit or Antigravity', 'Coding tools must be named together: ' + picks(startup)['agent-ide']);
  check(picks(salon).warehouse === 'A shared spreadsheet', 'No-code plan needs a simple data store');

  // 7. The Risks tab promises one safeguard per risk
  [salon, startup].forEach(bp => check(bp.risks.every(r => r.guardrail), 'A risk has no safeguard'));

  console.log('[PASS] Blueprint engine, measurement, value simulator and risk simulations passed.');
} catch (err) {
  console.error('[ERROR] Engine validation failed:', err);
  process.exit(1);
}

console.log('--- All Build & Validation Checks Passed! ---');
