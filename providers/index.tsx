'use client';

import type { PropsWithChildren } from 'react';
import FocusModeProvider from './FocusModeProvider';
import FramerMotionProvider from './FramerMotionProvider';
import GlobalStateProvider from './GlobalStateProvider';
import { ThemeProvider } from './ThemeProvider';

function Provider({ children }: Readonly<PropsWithChildren>) {
  return (
    <FramerMotionProvider>
      {/* Sin elección guardada, sigue el modo claro/oscuro del sistema operativo */}
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <FocusModeProvider>
          <GlobalStateProvider>{children}</GlobalStateProvider>
        </FocusModeProvider>
      </ThemeProvider>
    </FramerMotionProvider>
  );
}

export default Provider;
