import type { Metadata } from 'next';
import './globals.css';
import settings from '../content/settings/global.json';
export const metadata: Metadata = {
  title: settings.siteTitle,
  description: settings.seoDescription,
  openGraph: { title: settings.siteTitle, description: settings.seoDescription },
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
 return <html lang="en"><body>{children}</body></html>;
}
