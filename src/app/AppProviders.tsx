import { PropsWithChildren } from 'react';
import { AuthProvider } from './auth/useAuth';
import { ThemeProvider } from '../shared/theme/useTheme';
import '../shared/i18n/index';

export const AppProviders = ({ children }: PropsWithChildren) => {
  return (
    <ThemeProvider>
      <AuthProvider>{children}</AuthProvider>
    </ThemeProvider>
  );
};









