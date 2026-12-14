import Error404Contents from '@contents/404';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Page Not Found', robots: 'noindex' };

// Se renderiza solo con el layout raíz (sin navegación ni footer)
export default function NotFound() {
  return (
    <main>
      <Error404Contents />
    </main>
  );
}
