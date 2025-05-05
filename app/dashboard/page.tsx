'use client';

import React from 'react';
import Link from 'next/link';

export default function DatadogDashboard() {
  return (
    <div className="flex flex-col min-h-screen p-4">
      <div className="w-full mb-6">
        <h1 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">
          Datadog Dashboard
        </h1>
        <Link href="/" className="text-blue-500 hover:underline">
          Back to Home
        </Link>
      </div>
      
      <div className="flex-1 w-full bg-white rounded-lg shadow-md overflow-hidden dark:bg-gray-800">
        <iframe 
          src="https://p.us5.datadoghq.com/sb/embed/5b5d44ac-28f9-11f0-bfff-36ec5b95059a-62ecd7c6214e66d0bca109cf09d3c981"
          title="Dashboard"
          width="100%" 
          height="100%" 
          className="border-0 min-h-[800px]"
          allow="fullscreen"
        ></iframe>
      </div>
    </div>
  );
} 