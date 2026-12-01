import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Al Asar Islamic Centre | Domeli',
  description: 'An integrated vision of Islamic learning, contemporary education, intellectual growth and character development at Al Asar Islamic Centre, Domeli.',
  applicationName: 'Al Asar Islamic Centre',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
