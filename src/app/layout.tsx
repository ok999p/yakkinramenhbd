import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'สุขสันต์วันเกิด',
  description: 'เว็บไซต์อวยพรวันเกิดดีไซน์สดใส รองรับมือถือ',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
