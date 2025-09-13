import type { ReactNode } from 'react';
import Link from 'next/link';
import './globals.css';
import Image from 'next/image';
import NavLink from '@/components/NavLink';

export const metadata = {
  title: 'File Explorer',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="h-full flex">
        <aside className="fixed bottom-0 flex flex-row w-[100%]    sm:relative      sm:w-32 bg-gray-100 p-2 sm:flex-col gap-2 justify-center">
          <NavLink href="/" exact text="My Files" icon="/Icons/MyFiles.svg" />
          <NavLink
            href="/recent"
            exact
            text="Recent"
            icon="/Icons/Recent.svg"
          />
        </aside>
        <main className="flex-1 p-4">{children}</main>
      </body>
    </html>
  );
}
