import ClientMDXRemote from '@components/ClientMDXRemote';
import ProjectLayout from '@contents-layouts/project';
import { loadMDXContent } from '@lib/load-mdx-content';
import { getProjectFilePath, getProjectSlugs } from '@lib/projects';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Params = Promise<{ slug: string }>;

// Solo existen los proyectos generados en build; cualquier otro slug devuelve 404.
export const dynamicParams = false;

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

/** Carga el MDX del proyecto o lanza 404 si el slug no corresponde a ningún archivo. */
async function loadProject(slug: string) {
  const slugs = await getProjectSlugs();
  if (!slugs.includes(slug)) notFound();

  return loadMDXContent(getProjectFilePath(slug));
}

export async function generateMetadata(props: Readonly<{ params: Params }>): Promise<Metadata> {
  const { slug } = await props.params;
  const { frontmatter } = await loadProject(slug);

  return {
    title: frontmatter.title,
    description: frontmatter.description,
    alternates: { canonical: `/projects/${slug}` },
  };
}

export default async function ProjectPage(props: Readonly<{ params: Params }>) {
  const { slug } = await props.params;
  const { mdxSource, tableOfContents, frontmatter } = await loadProject(slug);

  return (
    <ProjectLayout frontMatter={frontmatter} tableOfContents={tableOfContents}>
      <ClientMDXRemote mdxSource={mdxSource} />
    </ProjectLayout>
  );
}
