import type { Metadata } from 'next';
import ContributionsContent from './ContributionsContent';

export const metadata: Metadata = {
  title: 'Contribuciones',
  description:
    'Contribuciones de Luis Lopez Huari (luislh) a proyectos de código abierto en GitHub.',
  alternates: { canonical: '/contributions' },
};

// La página es de servidor para poder exportar metadata; el contenido interactivo está en ContributionsContent
export default function Page() {
  return <ContributionsContent />;
}
