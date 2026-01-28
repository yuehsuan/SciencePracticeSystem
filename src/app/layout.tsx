import type { Metadata } from 'next';
import { Noto_Sans_TC } from 'next/font/google';
import './globals.css';

const notoSansTC = Noto_Sans_TC({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: '自然202題：AI互動挑戰地圖',
  description: '國中自然科學互動題庫學習系統 - 快速選題即時解析',
  keywords: '自然科學, 題庫, 學習系統, 國中, 互動練習',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW">
      <body className={`${notoSansTC.className} antialiased bg-gray-50`}>
        {children}
      </body>
    </html>
  );
}
