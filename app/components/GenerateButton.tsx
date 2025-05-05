'use client';

import React, { useState } from 'react';
import html2canvas from 'html2canvas';

interface GenerateButtonProps {
  messages: Array<{ role: string; content: string }>;
  diagramRefs: React.RefObject<HTMLDivElement>[];
}

const GenerateButton: React.FC<GenerateButtonProps> = ({ messages, diagramRefs }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const collectDiagramImages = async (): Promise<string[]> => {
    const images: string[] = [];
    
    // Loop through all diagram refs and capture each as an image
    for (const ref of diagramRefs) {
      if (ref.current) {
        try {
          const canvas = await html2canvas(ref.current, {
            backgroundColor: null,
            scale: 2, // Higher quality
          });
          const imageData = canvas.toDataURL('image/png');
          images.push(imageData);
        } catch (err) {
          console.error('Failed to capture diagram:', err);
        }
      }
    }
    
    return images;
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    setStatus('Capturing diagrams...');
    
    try {
      // Get API endpoint from environment variable
      const apiEndpoint = process.env.NEXT_PUBLIC_GENERATION_API_ENDPOINT;
      
      if (!apiEndpoint) {
        throw new Error('API endpoint not configured. Please set NEXT_PUBLIC_GENERATION_API_ENDPOINT in your environment variables.');
      }
      
      // Collect all diagram images
      const diagramImages = await collectDiagramImages();
      setStatus('Processing chat history...');
      
      // Prepare the data to send
      const payload = {
        chatHistory: messages,
        diagramImages: diagramImages,
        timestamp: new Date().toISOString(),
      };
      
      // Send to API
      setStatus('Sending to API...');
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      
      // Handle response
      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }
      
      const result = await response.json();
      setStatus('Success! Data sent to API.');
      
      // Optional: Reset status after a delay
      setTimeout(() => {
        setStatus(null);
      }, 3000);
    } catch (error) {
      console.error('Generation failed:', error);
      setStatus(`Error: ${error instanceof Error ? error.message : 'Unknown error occurred'}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="generate-button-container">
      <button
        onClick={handleGenerate}
        disabled={isLoading}
        className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processing...
          </>
        ) : (
          'Generate'
        )}
      </button>
      
      {status && (
        <div className={`mt-2 text-sm ${status.includes('Error') ? 'text-red-500' : 'text-green-500'}`}>
          {status}
        </div>
      )}
    </div>
  );
};

export default GenerateButton; 