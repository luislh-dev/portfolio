import type { Metadata } from 'next';
import ContactContent from './ContactContent';

export const metadata: Metadata = {
  title: 'Contacto',
  description:
    'Contacta con Luis Lopez Huari (luislh): correo electrónico, LinkedIn, GitHub y redes sociales.',
  alternates: { canonical: '/contact' },
};

// La página es de servidor para poder exportar metadata; el contenido interactivo está en ContactContent
export default function Page() {
  return <ContactContent />;
}
