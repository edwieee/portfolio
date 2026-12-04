import { mkdir, writeFile } from 'node:fs/promises';
import { projects } from '../content/projects.mjs';
import { collection } from '../projects-2/collection.mjs';

const archive = new URL('../projects/', import.meta.url);
const currentSlugs = new Set(collection.map(project => project.slug));

async function redirect(folder, destination) {
  await mkdir(folder, { recursive: true });
  const page = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Projects — Edwin Biju</title><meta http-equiv="refresh" content="0;url=${destination}">
<link rel="canonical" href="${destination}"></head>
<body><p><a href="${destination}">Continue to projects</a></p></body></html>
`;
  await writeFile(new URL('index.html', folder), page);
}

await redirect(archive, '../index.html#projects-2');
for (const { slug } of projects) {
  const target = currentSlugs.has(slug) ? `../../projects-2/${slug}/index.html` : '../../index.html#projects-2';
  await redirect(new URL(slug + '/', archive), target);
}
