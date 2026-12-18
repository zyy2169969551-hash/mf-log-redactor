// Mask secrets in log text: API keys first, then emails, then card numbers.
// Order matters: a key or address must never be half-eaten by a later rule.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const RULES: Array<[RegExp, string]> = [
  [/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]'],
  [/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]'],
  [/\b\d{4}(?:[- ]?\d{4}){3}\b/g, '[CARD]'],
];

export function redact(input: string): string {
  let result = input;
  for (const [pattern, mask] of RULES) result = result.replace(pattern, mask);
  return result;
}

function inputFiles(): string[] {
  try {
    return readdirSync('/input').filter((name) => name.endsWith('.in')).sort();
  } catch {
    return [];
  }
}

const files = inputFiles();
if (files.length === 0) {
  process.stdout.write(redact(readFileSync(0, 'utf8')));
} else {
  mkdirSync('/output', { recursive: true });
  for (const name of files) {
    const cleaned = redact(readFileSync(`/input/${name}`, 'utf8'));
    writeFileSync(`/output/${name.replace(/\.in$/, '.out')}`, cleaned);
  }
}
