'use client';

import React from 'react';
import Link from 'next/link';

export default function CodeServerPage() {
  return (
    <div
      className="flex flex-col"
      style={{ height: 'calc(100vh - 64px)' }}
    >
      {/* Consistent top header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
        <h1 className="text-xl font-bold">VS&nbsp;Code&nbsp;Server</h1>
        <Link
          href="/"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 whitespace-nowrap"
        >
          Back to Chat
        </Link>
      </div>

      {/* Iframe container */}
      <div className="flex-1 w-full bg-white dark:bg-gray-800 overflow-hidden">
        <iframe
          src="http://localhost:8081/"
          title="VS Code Server"
          width="100%"
          height="100%"
          className="border-0 h-full w-full"
          allow="fullscreen"
        />
      </div>
    </div>
  );
} 