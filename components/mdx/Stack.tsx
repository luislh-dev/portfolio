import type { PropsWithChildren } from 'react';

interface StackProps {
  /** Espacio en px. En MDX se pasa como texto (spacing='12') porque next-mdx-remote v6 bloquea las expresiones JS. */
  spacing: number | string;
  direction?: 'horizontal' | 'vertical';
}

export function Stack({
  spacing,
  direction = 'vertical',
  children,
}: PropsWithChildren<StackProps>) {
  const flexDirection = direction === 'horizontal' ? 'flex-row' : 'flex-col';

  return (
    <div
      className={`flex ${flexDirection} flex-wrap`}
      style={{
        gap: Number(spacing),
      }}
    >
      {children}
    </div>
  );
}
