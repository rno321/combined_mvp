import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from 'next/link';
import NavButtons from './components/NavButtons';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Autoflows MVP",
  description: "Combined MVP with UI improvements",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white dark:bg-gray-900 text-gray-900 dark:text-white`}
      >
        <header className="border-b border-gray-200 dark:border-gray-700">
          <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
            <Link href="/" className="font-bold text-xl">
              Autoflows
            </Link>
            <div className="flex gap-4">
              <Link 
                href="/auth" 
                className="px-4 py-2 rounded bg-blue-500 hover:bg-blue-600 text-white"
              >
                Sign In / Integrations
              </Link>
              <Link 
                href="/dashboard" 
                className="px-4 py-2 rounded bg-green-500 hover:bg-green-600 text-white"
              >
                Datadog Dashboard
              </Link>
              <NavButtons />
            </div>
          </nav>
        </header>
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
