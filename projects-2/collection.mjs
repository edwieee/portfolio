import { concepts } from './concepts.mjs';
import { projects } from '../content/projects.mjs';

export const collection = projects
  .filter(project => project.coverStyle || ['lore', 'pulse-study', 'passage-index', 'meter-book'].includes(project.slug))
  .map(project => ({ ...project, cover: (project.coverStyle || project.slug) + '.webp' }))
  .concat(concepts);

export const homepageProjects = collection.filter(project => project.showOnHomepage);
