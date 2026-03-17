'use client';

import { createContext, useContext, ReactNode } from 'react';

interface ThemeContextType {
  useMaterialUI: boolean;
}

const ConditionalThemeContext = createContext<ThemeContextType>({
  useMaterialUI: true,
});

interface ConditionalThemeProviderProps {
  children: ReactNode;
  useMaterialUI?: boolean;
}

export default function ConditionalThemeProvider({ 
  children, 
  useMaterialUI = true 
}: ConditionalThemeProviderProps) {
  return (
    <ConditionalThemeContext.Provider value={{ useMaterialUI }}>
      {children}
    </ConditionalThemeContext.Provider>
  );
}

export function useConditionalTheme() {
  return useContext(ConditionalThemeContext);
}
