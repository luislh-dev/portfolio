import { readFile } from 'node:fs/promises';
import { generateSlug } from '@helpers/mdx';
import type { TProjectFrontMatter } from '@types';
import matter from 'gray-matter';
import { toString as convertString } from 'mdast-util-to-string';
import { remark } from 'remark';
import { visit } from 'unist-util-visit';

/**
 * Lee el frontmatter y genera la tabla de contenidos de un archivo MDX.
 * El contenido se compila con @next/mdx al importar el archivo (ver app/projects/[slug]/page.tsx).
 */
export async function loadMDXMetadata(fileRelativePath: string) {
  // Leer archivo MDX
  const fileContent = await readFile(fileRelativePath, 'utf8');

  // Extraer frontmatter y contenido
  const { content, data } = matter(fileContent);
  const frontmatter = data as TProjectFrontMatter;

  // Generar tabla de contenidos a partir del contenido Markdown
  const tableOfContents: Array<{ title: string; depth: number; slug: string }> = [];
  const tocProcessor = remark().use(() => (tree) => {
    visit(tree, 'heading', (node: { depth: number }) => {
      const title = convertString(node);
      const headingSlug = generateSlug(title);
      tableOfContents.push({
        title,
        depth: node.depth - 1,
        slug: headingSlug,
      });
    });
  });
  tocProcessor.processSync(content);

  return { tableOfContents, frontmatter };
}
