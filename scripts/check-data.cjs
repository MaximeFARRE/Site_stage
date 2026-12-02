/* eslint-disable @typescript-eslint/no-require-imports -- TypeScript data is loaded through a local CommonJS hook. */
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

// Load the project's TypeScript data without adding a runtime dependency.
require.extensions['.ts'] = (module, filename) => {
  const source = fs.readFileSync(filename, 'utf8');
  module._compile(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, filename);
};
const { projects, projectCategories } = require('../src/data/projects.ts');
const { projectTranslationsEn } = require('../src/data/project-i18n.ts');
const errors = [];
const slugs = new Set();
const categories = new Set(['finance', 'data', 'automation', 'operations', 'academic']);
const routes = new Set(['/', '/about', '/projects', '/experiences', '/cv', '/contact']);
for (const project of projects) {
  if (slugs.has(project.slug)) errors.push(`Duplicate slug: ${project.slug}`);
  slugs.add(project.slug);
  routes.add(`/projects/${project.slug}`);
}
function checkAsset(value, context) {
  if (typeof value === 'string' && value.startsWith('/images/')) {
    if (!fs.existsSync(path.join(process.cwd(), 'public', value))) errors.push(`Missing asset ${value} (${context})`);
  }
}
function walk(value, context) {
  if (Array.isArray(value)) value.forEach((v) => walk(v, context));
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => walk(v, context));
  else checkAsset(value, context);
}
for (const project of projects) {
  const translation = projectTranslationsEn[project.slug];
  if (!translation) errors.push(`Missing English translation: ${project.slug}`);
  else {
    for (const key of ['title', 'category', 'shortDescription', 'longDescription', 'whatItShows', 'context', 'objective', 'role', 'challenges', 'outcomes']) {
      if (!translation[key]) errors.push(`Missing English ${key}: ${project.slug}`);
    }
    if (project.deepDive && !translation.deepDive) errors.push(`Missing English deepDive: ${project.slug}`);
    walk(translation, `${project.slug} en`);
  }
  if (!projectCategories[project.slug]?.length || projectCategories[project.slug].some((c) => !categories.has(c))) errors.push(`Invalid categories: ${project.slug}`);
  walk(project, `${project.slug} fr`);
  for (const link of [...(project.links ?? []), ...(translation?.links ?? [])]) {
    if (!link.href.startsWith('/')) continue;
    if (link.href.startsWith('/images/') || link.href.startsWith('/files/')) {
      if (!fs.existsSync(path.join(process.cwd(), 'public', link.href))) errors.push(`Missing file ${link.href}`);
    } else {
      const normalized = link.href.replace(/^\/projets(?=\/|$)/, '/projects');
      if (!routes.has(normalized)) errors.push(`Unknown internal route ${link.href}`);
    }
  }
}
for (const slug of Object.keys(projectTranslationsEn)) if (!slugs.has(slug)) errors.push(`Orphan English translation: ${slug}`);
for (const slug of Object.keys(projectCategories)) if (!slugs.has(slug)) errors.push(`Orphan category mapping: ${slug}`);
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(`Data OK: ${projects.length} projects, translations, categories, media and internal links.`);
