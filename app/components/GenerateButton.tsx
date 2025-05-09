'use client';

import React, { useState } from 'react';
// @ts-ignore
import html2canvas from 'html2canvas';

interface GenerateButtonProps {
  messages: Array<{ role: string; content: string }>;
  diagramRefs: React.RefObject<HTMLDivElement>[];
}

const GenerateButton: React.FC<GenerateButtonProps> = ({ messages, diagramRefs }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const collectDiagramImages = async (): Promise<{images: string[], debug: any}> => {
    const images: string[] = [];
    const debug: any = {
      totalRefs: diagramRefs.length,
      validRefs: 0,
      captureAttempts: 0,
      captureSuccesses: 0,
      errors: []
    };
    
    // Loop through all diagram refs and capture each as an image
    for (let i = 0; i < diagramRefs.length; i++) {
      const ref = diagramRefs[i];
      debug.captureAttempts++;
      
      if (ref && ref.current) {
        debug.validRefs++;
        try {
          console.log(`Capturing diagram ${i+1}/${diagramRefs.length}`);
          
          // Ensure the element is fully rendered
          await new Promise(resolve => setTimeout(resolve, 100));
          
          const canvas = await html2canvas(ref.current, {
            backgroundColor: null,
            scale: 2, // Higher quality
            logging: true,
            useCORS: true,
            allowTaint: true
          });
          
          const imageData = canvas.toDataURL('image/png');
          images.push(imageData);
          debug.captureSuccesses++;
          console.log(`Successfully captured diagram ${i+1}`);
        } catch (err) {
          console.error(`Failed to capture diagram ${i+1}:`, err);
          debug.errors.push({
            index: i,
            error: err instanceof Error ? err.message : String(err)
          });
        }
      } else {
        debug.errors.push({
          index: i,
          error: ref ? 'Ref exists but current is null' : 'Ref is null'
        });
      }
    }
    
    // If we have no diagram images but we do have refs, try a fallback method
    if (images.length === 0 && diagramRefs.length > 0) {
      debug.usingFallback = true;
      try {
        // Try to get all mermaid diagrams by class
        const diagramElements = document.querySelectorAll('.mermaid-container');
        debug.fallbackElements = diagramElements.length;
        
        for (let i = 0; i < diagramElements.length; i++) {
          const element = diagramElements[i] as HTMLElement;
          debug.fallbackAttempts = (debug.fallbackAttempts || 0) + 1;
          
          try {
            const canvas = await html2canvas(element, {
              backgroundColor: null,
              scale: 2,
              logging: true,
              useCORS: true,
              allowTaint: true
            });
            
            const imageData = canvas.toDataURL('image/png');
            images.push(imageData);
            debug.fallbackSuccesses = (debug.fallbackSuccesses || 0) + 1;
          } catch (err) {
            debug.fallbackErrors = debug.fallbackErrors || [];
            debug.fallbackErrors.push({
              index: i,
              error: err instanceof Error ? err.message : String(err)
            });
          }
        }
      } catch (fallbackErr) {
        debug.fallbackMainError = fallbackErr instanceof Error ? fallbackErr.message : String(fallbackErr);
      }
    }
    
    return { images, debug };
  };
  
  // Function to save data to a file
  const saveToFile = (data: any, images: string[]) => {
    // Convert the data to JSON string
    const jsonString = JSON.stringify(data, null, 2);
    // Create a blob from the JSON string
    const blob = new Blob([jsonString], { type: 'application/json' });
    // Create a URL for the blob
    const url = URL.createObjectURL(blob);
    // Create a temporary link element
    const link = document.createElement('a');
    link.href = url;
    // Set the filename with timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    link.download = `diagram-export-${timestamp}.json`;
    // Append the link to the body
    document.body.appendChild(link);
    // Trigger the download
    link.click();
    // Clean up
    URL.revokeObjectURL(url);
    document.body.removeChild(link);

    // Download each diagram as PNG
    images.forEach((img, i) => {
      const pngLink = document.createElement('a');
      pngLink.href = img;
      pngLink.download = `diagram-${timestamp}-${i + 1}.png`;
      document.body.appendChild(pngLink);
      pngLink.click();
      document.body.removeChild(pngLink);
    });
    return true;
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    setStatus('Capturing diagrams...');
    
    try {
      // Get API endpoint from environment variable
      const apiEndpoint = process.env.NEXT_PUBLIC_GENERATION_API_ENDPOINT;
      
      // Collect all diagram images
      const { images, debug } = await collectDiagramImages();
      setStatus('Processing chat history...');
      
      // Prepare the data to send
      const payload = {
        chatHistory: messages,
        diagrams: {
          count: images.length,
          images: images.map((img, i) => ({ 
            index: i,
            dataUrl: img 
          })),
        },
        timestamp: new Date().toISOString(),
        debug: debug,
      };
      
      // If API endpoint is configured, send data to API
      if (apiEndpoint) {
        setStatus('Sending to API...');
        try {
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
        } catch (apiError) {
          console.error('API request failed:', apiError);
          setStatus('API request failed. Saving to file instead...');
          
          // Fall back to saving to file
          const saved = saveToFile(payload, images);
          if (saved) {
            setStatus('Data saved to file successfully!');
          }
        }
      } else {
        // No API endpoint configured, save to file
        setStatus('No API endpoint configured. Saving to file...');
        const saved = saveToFile(payload, images);
        if (saved) {
          setStatus('Data saved to file successfully!');
        }
      }
      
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
        <div className={`mt-2 text-sm ${status.includes('Error') ? 'text-red-500' : status.includes('Success') || status.includes('saved') ? 'text-green-500' : 'text-blue-500'}`}>
          {status}
        </div>
      )}
    </div>
  );
};

export default GenerateButton; 