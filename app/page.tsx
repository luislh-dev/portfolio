import IndexContents from '@contents/index';
import type { Metadata } from 'next';

// Usa el título y la descripción por defecto del layout
export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return <IndexContents />;
}
