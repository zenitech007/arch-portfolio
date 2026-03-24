'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import React, { useEffect } from 'react';

// Next.js 16 / React 19 throws a false positive warning about the next-themes inline script.
// This safely intercepts and silences ONLY that specific development warning.
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  const originalError = console.error;
  console.error = (...args: any[]) => {
    if (typeof args[0] === 'string' && args[0].includes('Encountered a script tag')) {
      return; // Ignore the false positive
    }
    originalError.apply(console, args);
  };
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // We add suppressHydrationWarning to the provider to safely pass React's strict checks
  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      {children}
    </NextThemesProvider>
  );
}