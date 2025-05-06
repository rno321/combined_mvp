'use client';

import React from 'react';
import Link from 'next/link';

export default function CodeServerPage() {
  return (
    <div
      className="flex flex-col"
      style={{ height: 'calc(100vh - 64px)' }}
    >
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