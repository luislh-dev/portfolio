import { readdir } from 'node:fs/promises';
import path from 'node:path';

export const PROJECTS_DIR = path.join(process.cwd(), 'markdown/projects');

/** Devuelve los slugs de los proyectos (nombre de cada archivo .mdx en markdown/projects). */
export async function getProjectSlugs(): Promise<string[]> {
  const files = await readdir(PROJECTS_DIR);

  return files
    .filter((file) => path.extname(file) === '.mdx')
    .map((file) => path.basename(file, '.mdx'));
}

export function getProjectFilePath(slug: string): string {
  return path.join(PROJECTS_DIR, `${slug}.mdx`);
}
