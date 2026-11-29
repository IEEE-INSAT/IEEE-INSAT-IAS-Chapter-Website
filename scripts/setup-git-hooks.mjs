// Points git at the versioned hooks in .githooks/ (runs automatically on `npm install`).
// Silently does nothing where there is no git checkout (e.g. a CI build from a tarball).
import { execSync } from 'node:child_process';

try {
  execSync('git rev-parse --is-inside-work-tree', { stdio: 'ignore' });
  execSync('git config core.hooksPath .githooks', { stdio: 'ignore' });
} catch {
  // not a git checkout: nothing to do
}
