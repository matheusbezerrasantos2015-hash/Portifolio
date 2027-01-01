import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const window = {};
runInNewContext(read('assets/js/i18n-en.js'), { window });
const dictionary = window.I18N_EN;
const keys = new Set();
const problems = [];
let count = 0;

function check(key, original, where) {
  count++;
  keys.add(key);
  const value = Object.hasOwn(dictionary, key) ? dictionary[key] : undefined;
  const parts = Array.isArray(value) ? value : [value];
  const source = original.split(/<[^>]+>/).map(part => part.trim()).filter(Boolean);

  if (parts.some(part => typeof part !== 'string' || !part.trim())) {
    problems.push(where + ': tradução ausente para ' + key);
  } else if (source.length && parts.length !== source.length) {
    problems.push(where + ': quantidade incorreta de segmentos em ' + key);
  } else if (source.length && parts.join(' ').trim() === source.join(' ').trim()) {
    problems.push(where + ': tradução igual ao original em ' + key);
  }
}

for (const file of ['index.html', 'obrigado/index.html']) {
  const html = read(file);
  const annotated = /<([\w-]+)\b(?=[^>]*\sdata-i18n(?:-|\s|=|>))([^>]+)>/g;
  for (const match of html.matchAll(annotated)) {
    const [tag, name, attributes] = match;
    const position = match.index + tag.length;
    const where = file + ':' + html.slice(0, match.index).split('\n').length;
    const markers = [...attributes.matchAll(/\bdata-i18n(?:-([\w-]+))?="([^"]+)"/g)];
    if (!markers.length || attributes.includes('data-i18n-attr=')) {
      problems.push(where + ': marcador sem chave ou no formato antigo');
    }
    for (const [, attribute, key] of markers) {
      const original = attribute
        ? attributes.match(new RegExp('(?:^|\\s)' + attribute + '="([^"]*)"'))?.[1]
        : html.slice(position, html.indexOf('</' + name + '>', position));
      if (!original) problems.push(where + ': texto de origem ausente para ' + key);
      else check(key, original, where);
    }
  }
}

const dynamic = {
  'assets/js/theme.js': ['theme-enable-light', 'theme-enable-dark'],
  'assets/js/main.js': ['menu-open', 'menu-close'],
  'assets/js/i18n.js': ['thanks-page-title'],
  'assets/js/contact.js': ['contact-error', 'contact-email-link', 'contact-email-subject', 'contact-required', 'contact-invalid-email']
};
for (const [file, list] of Object.entries(dynamic)) {
  const script = read(file);
  for (const key of list) {
    if (!script.includes("'" + key + "'")) problems.push(file + ': chave esperada ' + key);
    check(key, '', file);
  }
}

for (const key of Object.keys(dictionary)) {
  if (!keys.has(key)) problems.push('Tradução sem uso: ' + key);
}

if (problems.length) throw new Error('\n' + problems.join('\n'));
console.log(count + ' referências de tradução verificadas.');
