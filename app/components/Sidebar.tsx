import React, { useState } from 'react';
import MermaidRenderer from './MermaidRenderer';
import { getExampleDiagram } from '../utils/diagramUtils';

interface SidebarProps {
  diagrams: string[];
}

type DiagramType = 'flowchart' | 'sequence' | 'class' | 'gantt';

const Sidebar: React.FC<SidebarProps> = ({ diagrams }) => {
  const [exampleType, setExampleType] = useState<DiagramType>('flowchart');
  const [useCustomDiagram, setUseCustomDiagram] = useState(true);

  // Get example diagrams when needed
  const exampleDiagram = getExampleDiagram(exampleType);
  
  // Switch between user's diagrams and examples
  const diagramsToRender = useCustomDiagram ? diagrams : [exampleDiagram];

  // When new custom diagrams come in, switch to them
  React.useEffect(() => {
    if (diagrams.length > 0) {
      setUseCustomDiagram(true);
    }
  }, [diagrams]);

  return (
    <div className="border-l border-gray-200 dark:border-gray-700 flex flex-col h-full">
      <div className="border-b border-gray-200 dark:border-gray-700 p-4">
        <h3 className="text-lg font-semibold mb-2">Diagram Visualization</h3>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="useCustom"
              checked={useCustomDiagram}
              onChange={() => setUseCustomDiagram(!useCustomDiagram)}
              className="mr-2"
            />
            <label htmlFor="useCustom" className="text-sm">Use Custom Diagram{diagrams.length > 1 ? 's' : ''}</label>
          </div>
          
          {!useCustomDiagram && (
            <select
              value={exampleType}
              onChange={(e) => setExampleType(e.target.value as DiagramType)}
              className="px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm dark:bg-gray-800"
            >
              <option value="flowchart">Flowchart</option>
              <option value="sequence">Sequence</option>
              <option value="class">Class</option>
              <option value="gantt">Gantt</option>
            </select>
          )}
        </div>
        
        {diagrams.length > 1 && useCustomDiagram && (
          <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Showing {diagrams.length} diagrams
          </div>
        )}
      </div>
      
      <div className="flex-1 overflow-auto">
        {diagramsToRender.map((diagram, index) => (
          <div key={index} className={index > 0 ? 'mt-8 pt-8 border-t border-gray-200 dark:border-gray-700' : ''}>
            {diagrams.length > 1 && useCustomDiagram && (
              <div className="px-4 pb-2 text-sm font-medium">Diagram {index + 1}</div>
            )}
            <MermaidRenderer diagram={diagram} />
          </div>
        ))}
        
        {diagramsToRender.length === 0 && (
          <div className="p-4 text-center text-gray-500 dark:text-gray-400">
            No diagrams to display
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar; 