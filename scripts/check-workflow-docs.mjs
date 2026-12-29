import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const skillsDir = path.join(root, 'plugins/openindu-control-tower/skills');
const manifestPath = path.join(root, 'plugins/openindu-control-tower/reference/manifest.yaml');
const docs = ['README.md', 'README_ZH.md', 'AGENTS.md', 'plugins/openindu-control-tower/README.md'];
const errors = [];
const skillIds = [];

for (const entry of fs.readdirSync(skillsDir, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const skillPath = path.join(skillsDir, entry.name, 'SKILL.md');
  if (!fs.existsSync(skillPath)) {
    errors.push(`Missing SKILL.md: ${entry.name}`);
    continue;
  }
  const content = fs.readFileSync(skillPath, 'utf8');
  const name = content.match(/^name:\s*['"]?([^'"\r\n]+)['"]?\s*$/m)?.[1];
  if (!name) errors.push(`Missing frontmatter name: ${entry.name}`);
  else {
    skillIds.push(name);
    if (name !== entry.name) errors.push(`Directory/frontmatter mismatch: ${entry.name} != ${name}`);
  }
  if (entry.name !== 'principle' && !content.split(/\r?\n/).slice(0, 20).join('\n').includes('/principle')) {
    errors.push(`No /principle instruction in first 20 lines: ${entry.name}`);
  }
  // UTF-8 corruption gate: PR #116 shipped '→' arrows turned into literal '?'
  // (Windows codepage accident) unnoticed — 'research ? prod ? dev'. Prose with
  // a lowercase word, ' ? ', and a lowercase word is corruption until proven
  // otherwise. (Audit 2026-12-29.)
  content.split(/\r?\n/).forEach((line, i) => {
    if (/[a-z] \? [a-z]/.test(line)) {
      errors.push(
        `skills/${entry.name}/SKILL.md:${i + 1}: ' ? ' between words — likely UTF-8 arrow corruption`,
      );
    }
  });
}

const unique = (values) => [...new Set(values)].sort();
if (unique(skillIds).length !== skillIds.length) errors.push('Duplicate skill frontmatter names');

const manifest = fs.readFileSync(manifestPath, 'utf8');
const skillsSection = manifest.split(/# ---- Skills[^\n]*\n/)[1]?.split(/# ---- Escalation rules/)[0];
if (!skillsSection) errors.push('Could not locate skills section in reference/manifest.yaml');
else {
  const manifestIds = [...skillsSection.matchAll(/^\s*- id:\s*([a-z0-9_-]+)\s*$/gm)].map((match) => match[1]);
  if (JSON.stringify(unique(skillIds)) !== JSON.stringify(unique(manifestIds))) {
    errors.push(`Manifest skill IDs differ; dirs=${unique(skillIds).join(',')} manifest=${unique(manifestIds).join(',')}`);
  }
}

for (const relativePath of docs) {
  const content = fs.readFileSync(path.join(root, relativePath), 'utf8');
  const documentedIds = [...content.matchAll(/^\|\s*`\/([a-z0-9_-]+)(?=[\s<`])/gm)].map((match) => match[1]);
  if (JSON.stringify(unique(skillIds)) !== JSON.stringify(unique(documentedIds))) {
    errors.push(`${relativePath} command rows differ; missing=${unique(skillIds.filter((id) => !documentedIds.includes(id))).join(',')} extra=${unique(documentedIds.filter((id) => !skillIds.includes(id))).join(',')}`);
  }
}

// ---- Prose count claims must match reality (audit 2026-12-29) ----
// Command rows were reconciled; prose numbers never were — '25 skills' drifted
// through three skill additions while CI stayed green.
const agentsDir = path.join(root, 'plugins/openindu-control-tower/agents');
const agentCount = fs
  .readdirSync(agentsDir, { withFileTypes: true })
  .filter((e) => e.isFile() && e.name.endsWith('.md')).length;

const countClaims = [
  { re: /(\d+)\s+(?:workflow\s+|SDLC\s+role\s+)?skills\b/gi, want: skillIds.length },
  { re: /(\d+)\s*个\s*skill/g, want: skillIds.length },
  { re: /(\d+)\s+(?:SDLC\s+role\s+|maintainer\s+)?agents\b/gi, want: agentCount },
  { re: /(\d+)\s*个\s*agent/g, want: agentCount },
  { re: /(\d+)\s+canonical\s+workflows/gi, want: skillIds.length },
];
for (const relativePath of docs) {
  const content = fs.readFileSync(path.join(root, relativePath), 'utf8');
  for (const claim of countClaims) {
    for (const match of content.matchAll(claim.re)) {
      if (parseInt(match[1], 10) !== claim.want) {
        errors.push(
          `${relativePath}: prose count "${match[0]}" != actual (${claim.want})`,
        );
      }
    }
  }
}

// ---- Revision index must link every record file (audit 2026-12-29) ----
// The index stalled at 2026-11-02 (96 files vs 83 rows) with no gate noticing.
const revisionDir = path.join(root, 'revision');
const recordFiles = fs
  .readdirSync(revisionDir)
  .filter((f) => f.endsWith('.md') && f !== 'README.md' && f !== 'TEMPLATE.md');
const revisionIndex = fs.readFileSync(path.join(revisionDir, 'README.md'), 'utf8');
const indexed = new Set(
  [...revisionIndex.matchAll(/\]\(\.\/([^)]+\.md)\)/g)].map((m) => m[1]),
);
const unindexed = recordFiles.filter((f) => !indexed.has(f));
if (unindexed.length) {
  errors.push(
    `revision/README.md index is missing ${unindexed.length} record file(s): ${unindexed.join(', ')}`,
  );
}
const brokenIndexLinks = [...indexed].filter(
  (f) => !fs.existsSync(path.join(revisionDir, f)),
);
if (brokenIndexLinks.length) {
  errors.push(
    `revision/README.md index links to non-existent file(s): ${brokenIndexLinks.join(', ')}`,
  );
}

if (errors.length) {
  console.error(`Workflow documentation check failed (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exitCode = 1;
} else {
  console.log(`Workflow documentation consistent: ${skillIds.length} skills, manifest, 4 command inventories, /principle entry instructions, prose counts, and the revision index.`);
}
