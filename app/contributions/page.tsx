import MyContributions from '@components/MyContributions';
import PageLayout from '@contents-layouts/Page';
import { getMyContributions } from '@lib/contributions';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contribuciones',
  description:
    'Contribuciones de Luis Lopez Huari (luislh) a proyectos de código abierto en GitHub.',
  alternates: { canonical: '/contributions' },
};

// La página se genera en el servidor y se regenera en segundo plano cada hora (ISR)
export const revalidate = 3600;

export default async function Page() {
  const data = await getMyContributions();

  return (
    <PageLayout
      frontMatter={{
        title: 'Contribuciones',
        description:
          'Mis contribuciones a proyectos de código abierto y mis participaciones en comunidades de desarrollo de software.',
      }}
    >
      <MyContributions data={data} />
    </PageLayout>
  );
}
