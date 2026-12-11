import type { Metadata } from "next";
import "./globals.css";
import { Open_Sans, DM_Sans } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const openSans = Open_Sans({
    subsets: ['latin'],
    weight: ['400', '700'],
    variable: '--font-open-sans'
});

const dmSans = DM_Sans({
    subsets: ['latin'],
    weight: ['400', '600', '700'],
    variable: '--font-dm-sans'
});

export const metadata: Metadata = {
  title: "A Spark to Inspire",
  description: "Bringing light to the lives of terminally ill child patients across NYC.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} ${openSans.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
