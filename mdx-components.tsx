import customComponents from '@components/mdx/custom-components';
import type { MDXComponents } from 'mdx/types';

// Componentes disponibles en todos los archivos MDX (contacto y proyectos)
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...customComponents,
    ...components,
  };
}
