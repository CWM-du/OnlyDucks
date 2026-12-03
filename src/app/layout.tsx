import type { Metadata } from 'next';
import './globals.css';
import './feed-layout.css';
import './visual-refresh.css';
import { ThemeProvider } from '../components/theme-provider';
import { LocaleProvider, LocalizedContent } from '../components/locale-provider';

export const metadata: Metadata = {
  title: { default: 'OnlyDucks | Tu red profesional', template: '%s | OnlyDucks' },
  description: 'OnlyDucks conecta profesionales, aprendizaje y oportunidades.',
  icons: { icon: '/favicon.svg' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" data-theme="light" data-build-commit={process.env.VERCEL_GIT_COMMIT_SHA ?? "local"} suppressHydrationWarning>
      <body><ThemeProvider><LocaleProvider><LocalizedContent>{children}</LocalizedContent></LocaleProvider></ThemeProvider></body>
    </html>
  );
}
