import { readdir, readFile } from 'node:fs/promises';

const files = await readdir('dist', { recursive: true });

for (const file of files.filter((path) => path.endsWith('.html')).sort()) {
  const html = await readFile(`dist/${file}`, 'utf8');
  const visibleText = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|pre|code)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<(?:"[^"]*"|'[^']*'|[^'">])*>/g, '')
    .replace(/&(?:ast|#0*42|#x0*2a);/gi, '*');
  const marker = visibleText.indexOf('**');

  if (marker !== -1) {
    const excerpt = visibleText.slice(Math.max(0, marker - 30), marker + 40).trim();
    console.error(`dist/${file}: literal Markdown bold marker near "${excerpt}"`);
    process.exitCode = 1;
  }
}
