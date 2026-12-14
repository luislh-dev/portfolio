import WithNavigationFooter from '@layouts/WithNavigationFooter';
import type { PropsWithChildren } from 'react';

// Layout de las páginas del sitio: navegación, accesos rápidos y footer.
// La página 404 queda fuera de este grupo para ocupar toda la pantalla.
export default function SiteLayout({ children }: Readonly<PropsWithChildren>) {
  return <WithNavigationFooter>{children}</WithNavigationFooter>;
}
