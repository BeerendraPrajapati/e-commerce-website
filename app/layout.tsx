import './globals.css';
import { ReactNode } from 'react';
export const metadata = {
  title: 'NextJS Assignment Shop',
  description: 'Tiny product catalog demonstrating SSG, ISR, SSR, CSR, and RSC'
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header style={{ padding: 20, borderBottom: '1px solid #ddd' }}>
          <a href="/">Home</a> {' | '}
          <a href="/dashboard">Dashboard</a> {' | '}
          <a href="/admin">Admin</a> {' | '}
          <a href="/recommendations">Recommendations</a>
        </header>
        <main style={{ padding: 20 }}>{children}</main>
      </body>
    </html>
  );
}