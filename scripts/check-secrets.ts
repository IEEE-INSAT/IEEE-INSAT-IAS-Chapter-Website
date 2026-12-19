// Blocks a commit when staged changes contain something that looks like a secret.
// Runs from the git pre-commit hook (.githooks/pre-commit). Bypass only if you are sure:
//   git commit --no-verify
import { execSync } from 'node:child_process';

const FORBIDDEN_FILES: readonly RegExp[] = [/(^|\/)\.env($|\.(?!example$)[^/]*$)/, /\.(pem|key|p12|pfx)$/i];

const PATTERNS: readonly (readonly [string, RegExp])[] = [
  ['Supabase secret key', /sb_secret_[A-Za-z0-9_-]{10,}/],
  ['JWT (Supabase service_role / anon legacy key)', /eyJ[A-Za-z0-9_-]{15,}\.eyJ[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{10,}/],
  ['Private key block', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['Cloudinary URL with credentials', /cloudinary:\/\/\d+:[^@\s]+@/],
  ['GitHub token', /\b(ghp|gho|ghs|github_pat)_[A-Za-z0-9_]{20,}/],
  ['AWS access key', /\bAKIA[0-9A-Z]{16}\b/],
  ['Google API key', /\bAIza[0-9A-Za-z_-]{30,}/],
  ['Hard-coded secret assignment', /\b(SERVICE_ROLE_KEY|API_SECRET|CRON_SECRET|PASSWORD|PASSWD)\s*[=:]\s*['"]?[A-Za-z0-9+/_-]{12,}/i],
];

const git = (cmd: string): string => execSync(`git ${cmd}`, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

const files: string[] = git('diff --cached --name-only --diff-filter=ACMR').split('\n').filter(Boolean);
const problems: string[] = [];

for (const file of files) {
  if (FORBIDDEN_FILES.some((re) => re.test(file))) {
    problems.push(`${file}: this file must never be committed`);
    continue;
  }
}

let current = '';
for (const line of git('diff --cached -U0 --no-color --diff-filter=ACMR').split('\n')) {
  if (line.startsWith('+++ ')) { current = line.replace(/^\+\+\+ b\//, ''); continue; }
  if (!line.startsWith('+') || line.startsWith('+++')) continue;
  if (current === 'scripts/check-secrets.ts') continue;
  for (const [label, re] of PATTERNS) {
    if (re.test(line)) problems.push(`${current}: ${label}`);
  }
}

if (problems.length) {
  console.error('\n✖ Commit blocked: possible secret in staged changes\n');
  for (const p of [...new Set(problems)]) console.error(`  • ${p}`);
  console.error('\nMove the value to .env.local (git-ignored) and read it through process.env.\n');
  process.exit(1);
}
