'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

// This will need to be installed with: npm install @unified-api/react-directory
const UnifiedDirectoryImport = dynamic(() => import('@unified-api/react-directory'), { 
  ssr: false,
  loading: () => (
    <div className="flex justify-center items-center h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  )
});

export default function AuthPage() {
  const [workspaceId, setWorkspaceId] = useState<string>('');
  
  useEffect(() => {
    // Get workspace ID from environment variables or use the one from the example
    setWorkspaceId(process.env.NEXT_PUBLIC_UNIFIED_WORKSPACE_ID || '67f705b3212a30be7e942a95');
  }, []);

  return (
    <div className="flex flex-col items-center min-h-screen p-4">
      <div className="w-full max-w-4xl p-6 bg-white rounded-lg shadow-md dark:bg-gray-800">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800 dark:text-white">
          Available Integrations
        </h1>
        
        {workspaceId ? (
          <div className="w-full">
            <UnifiedDirectoryImport workspace_id={workspaceId} environment={"Arno"} />
          </div>
        ) : (
          <div className="text-center text-gray-500 dark:text-gray-400">
            Please configure your Unified workspace ID.
          </div>
        )}
        
        <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-700 rounded-md text-sm">
          <p className="text-gray-600 dark:text-gray-300 mb-2">
            <strong>Note:</strong> Before using integrations, you need to:
          </p>
          <ol className="list-decimal pl-4 text-gray-600 dark:text-gray-300 space-y-1">
            <li>Create an account at <a href="https://unified.to" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">unified.to</a></li>
            <li>Set up your workspace and activate desired integrations</li>
            <li>Configure your workspace ID in the application</li>
          </ol>
        </div>
        
        <div className="mt-6 text-center">
          <Link href="/" className="text-blue-500 hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
} 