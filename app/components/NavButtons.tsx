'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavButtons() {
  const pathname = usePathname();
  const isCodeServer = pathname.startsWith('/code-server');

  return isCodeServer ? (
    <Link
      href="/"
      className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap"
    >
      Back to Chat
    </Link>
  ) : (
    <Link
      href="/code-server"
      className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap"
    >
      Open VS Code
    </Link>
  );
} 