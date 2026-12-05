import type { Metadata } from 'next';
import ExperienceContent from './ExperienceContent';

export const metadata: Metadata = {
  title: 'Experiencia',
  description:
    'Experiencia profesional de Luis Lopez Huari (luislh) como desarrollador backend: Java y Spring en el sector financiero.',
  alternates: { canonical: '/experience' },
};

// La página es de servidor para poder exportar metadata; el contenido interactivo está en ExperienceContent
export default function Page() {
  return <ExperienceContent />;
}
