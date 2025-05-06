'use client';

import React from 'react';
import Link from 'next/link';

export default function CodeServerPage() {
  return (
    <div className="flex flex-col min-h-screen p-4">
      {/* Header */}
      <div className="w-full mb-6">
        <h1 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">
          VS&nbsp;Code&nbsp;Server
        </h1>
        <Link href="/" className="text-blue-500 hover:underline">
          Back to Home
        </Link>
      </div>

      {/* Iframe container */}
      <div className="flex-1 w-full bg-white rounded-lg shadow-md overflow-hidden dark:bg-gray-800">
        <iframe
          src="http://localhost:8081/"
          title="VS Code Server"
          width="100%"
          height="100%"
          className="border-0 min-h-[800px]"
          allow="fullscreen"
        />
      </div>
    </div>
  );
} 