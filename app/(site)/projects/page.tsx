import ProjectsContents from '@contents/projects';
import PageLayout from '@contents-layouts/Page';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Proyectos',
  description:
    'Proyectos de Luis Lopez Huari (luislh): aplicaciones web y backend desarrolladas con Java, Spring, React y Next.js.',
  alternates: { canonical: '/projects' },
};

export default function Page() {
  return (
    <PageLayout
      frontMatter={{
        title: 'Proyectos',
        description: 'Algunos de los proyectos en los que he trabajado.',
      }}
    >
      <ProjectsContents />
    </PageLayout>
  );
}
