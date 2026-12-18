// Log secret redactor: exact spec order token -> email -> card.
import fs from 'node:fs';
export function redact(text) {
  return text
    .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
    .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
}
function main() {
  let files = [];
  try { files = fs.readdirSync('/input').filter(f => f.endsWith('.in')).sort(); } catch {}
  if (files.length) {
    fs.mkdirSync('/output', { recursive: true });
    for (const f of files)
      fs.writeFileSync('/output/' + f.slice(0, -3) + '.out',
        redact(fs.readFileSync('/input/' + f, 'utf8')));
  } else process.stdout.write(redact(fs.readFileSync(0, 'utf8')));
}
main();
