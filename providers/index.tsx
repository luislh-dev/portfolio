'use client';

import type { PropsWithChildren } from 'react';
import FocusModeProvider from './FocusModeProvider';
import FramerMotionProvider from './FramerMotionProvider';
import GlobalStateProvider from './GlobalStateProvider';
import { ThemeProvider } from './ThemeProvider';

function Provider({ children }: Readonly<PropsWithChildren>) {
  return (
    <FramerMotionProvider>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <FocusModeProvider>
          <GlobalStateProvider>{children}</GlobalStateProvider>
        </FocusModeProvider>
      </ThemeProvider>
    </FramerMotionProvider>
  );
}

export default Provider;
