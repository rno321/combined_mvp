import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';
import MermaidTheme from './MermaidTheme';

interface MermaidRendererProps {
  diagram: string;
}

const MermaidRenderer: React.FC<MermaidRendererProps> = ({ diagram }) => {
  const mermaidRef = useRef<HTMLDivElement>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Detect dark mode
  useEffect(() => {
    const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDarkMode(darkModeQuery.matches);

    const handleDarkModeChange = (e: MediaQueryListEvent) => {
      setIsDarkMode(e.matches);
    };

    darkModeQuery.addEventListener('change', handleDarkModeChange);
    return () => darkModeQuery.removeEventListener('change', handleDarkModeChange);
  }, []);

  // Render diagram with current theme
  useEffect(() => {
    if (mermaidRef.current) {
      const theme = isDarkMode ? MermaidTheme.dark : MermaidTheme.light;
      
      mermaid.initialize({
        startOnLoad: true,
        securityLevel: 'loose',
        ...theme
      });

      // Clear previous diagram
      mermaidRef.current.innerHTML = '';

      // Generate a unique ID
      const id = `mermaid-${Math.random().toString(36).substring(2, 11)}`;
      
      try {
        mermaid.render(id, diagram).then(({ svg }) => {
          if (mermaidRef.current) {
            mermaidRef.current.innerHTML = svg;
          }
        });
      } catch (error) {
        console.error('Failed to render mermaid diagram:', error);
        if (mermaidRef.current) {
          mermaidRef.current.innerHTML = '<div class="p-4 text-red-500">Failed to render diagram</div>';
        }
      }
    }
  }, [diagram, isDarkMode]);

  return (
    <div className="w-full h-full overflow-auto mermaid-container">
      <div ref={mermaidRef} className="p-4 w-full h-full"></div>
    </div>
  );
};

export default MermaidRenderer; 