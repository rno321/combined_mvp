'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function AuthCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [verificationStatus, setVerificationStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [error, setError] = useState<string>('');
  
  useEffect(() => {
    // Get JWT token from URL params
    const jwt = searchParams.get('jwt');
    
    if (!jwt) {
      setVerificationStatus('error');
      setError('No authentication token received');
      return;
    }
    
    // In a real app, you would send this JWT to your backend for verification
    // with your Workspace Secret
    const verifyToken = async () => {
      try {
        // This is just for demonstration
        // In a real application, you would send the JWT to your server
        // The server would verify the JWT using your Workspace Secret
        // const response = await fetch('/api/verify-jwt', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify({ jwt })
        // });
        
        // Mock successful verification
        setTimeout(() => {
          // Store the JWT in localStorage or cookies for future use
          localStorage.setItem('auth_token', jwt);
          
          // Update status
          setVerificationStatus('success');
          
          // In a real app, you might also store user info
          // const userData = await response.json();
          // localStorage.setItem('user_info', JSON.stringify(userData));
        }, 1500);
      } catch (err) {
        console.error('Error verifying token:', err);
        setVerificationStatus('error');
        setError('Failed to verify authentication token');
      }
    };
    
    verifyToken();
  }, [searchParams]);
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-md dark:bg-gray-800">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800 dark:text-white">
          Authentication {verificationStatus === 'loading' ? 'in Progress' : verificationStatus === 'success' ? 'Successful' : 'Failed'}
        </h1>
        
        {verificationStatus === 'loading' && (
          <div className="flex flex-col items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
            <p className="text-gray-600 dark:text-gray-300">Verifying your authentication...</p>
          </div>
        )}
        
        {verificationStatus === 'success' && (
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <svg className="h-16 w-16 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              You have been successfully authenticated!
            </p>
            <Link 
              href="/"
              className="inline-block px-6 py-2.5 bg-blue-500 text-white font-medium text-xs leading-tight uppercase rounded shadow-md hover:bg-blue-600 hover:shadow-lg focus:bg-blue-600 focus:shadow-lg focus:outline-none focus:ring-0 active:bg-blue-700 active:shadow-lg transition duration-150 ease-in-out"
            >
              Go to Dashboard
            </Link>
          </div>
        )}
        
        {verificationStatus === 'error' && (
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <svg className="h-16 w-16 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <p className="text-red-500 mb-2">Authentication Failed</p>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              {error || 'There was an error authenticating your account.'}
            </p>
            <Link 
              href="/auth"
              className="inline-block px-6 py-2.5 bg-blue-500 text-white font-medium text-xs leading-tight uppercase rounded shadow-md hover:bg-blue-600 hover:shadow-lg focus:bg-blue-600 focus:shadow-lg focus:outline-none focus:ring-0 active:bg-blue-700 active:shadow-lg transition duration-150 ease-in-out"
            >
              Try Again
            </Link>
          </div>
        )}
      </div>
    </div>
  );
} 