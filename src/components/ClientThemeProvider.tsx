'use client';

import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import theme from '@/lib/theme';
import { usePathname } from 'next/navigation';

interface ClientThemeProviderProps {
  children: React.ReactNode;
}

export default function ClientThemeProvider({ children }: ClientThemeProviderProps) {
  const pathname = usePathname();
  const isSuccessPage = pathname?.includes('/form/success');

  // If we're on the success page, don't apply Material UI theme
  if (isSuccessPage) {
    return <>{children}</>;
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
