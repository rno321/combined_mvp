import React, { useState } from 'react';
import MermaidRenderer from './MermaidRenderer';
import { getExampleDiagram, identifyDiagramType, extractDiagramTitle } from '../utils/diagramUtils';

interface SidebarProps {
  diagrams: string[];
}

type DiagramType = 'flowchart' | 'sequence' | 'class' | 'gantt';

interface DiagramInfo {
  code: string;
  type: string;
  title: string;
}

const Sidebar: React.FC<SidebarProps> = ({ diagrams }) => {
  const [exampleType, setExampleType] = useState<DiagramType>('flowchart');
  const [useCustomDiagram, setUseCustomDiagram] = useState(true);
  const [selectedType, setSelectedType] = useState<string>('all');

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

  // Detect diagram types and extract titles
  const analyzeDiagrams = (): DiagramInfo[] => {
    return diagramsToRender.map(diagram => {
      // Identify diagram type
      const type = identifyDiagramType(diagram);
      
      // Extract title or use default
      const extractedTitle = extractDiagramTitle(diagram);
      const title = extractedTitle || `${type}`;
      
      return { code: diagram, type, title };
    });
  };
  
  const diagramInfo = analyzeDiagrams();
  
  // Get all unique diagram types for dropdown
  const diagramTypes = Array.from(new Set(diagramInfo.map(info => info.type)));
  
  // Filter diagrams based on selected type
  const filteredDiagrams = selectedType === 'all' 
    ? diagramInfo 
    : diagramInfo.filter(info => info.type === selectedType);

  return (
    <div className="border-l border-gray-200 dark:border-gray-700 flex flex-col h-full">
      <div className="border-b border-gray-200 dark:border-gray-700 p-4">
        <h3 className="text-lg font-semibold mb-2">Diagram Visualization</h3>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-2">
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
        
        {diagramTypes.length > 1 && useCustomDiagram && (
          <div className="flex items-center justify-between mt-2">
            <div className="text-sm text-gray-500 dark:text-gray-400 mr-2">
              Diagram type:
            </div>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="flex-1 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm dark:bg-gray-800"
            >
              <option value="all">All Types ({diagramInfo.length})</option>
              {diagramTypes.map(type => (
                <option key={type} value={type}>
                  {type} ({diagramInfo.filter(info => info.type === type).length})
                </option>
              ))}
            </select>
          </div>
        )}
        
        {diagrams.length > 0 && (
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            {selectedType === 'all' 
              ? `Showing ${filteredDiagrams.length} diagram${filteredDiagrams.length !== 1 ? 's' : ''}`
              : `Showing ${filteredDiagrams.length} ${selectedType} diagram${filteredDiagrams.length !== 1 ? 's' : ''}`}
          </div>
        )}
      </div>
      
      <div className="flex-1 overflow-auto">
        {/* Show filtered diagrams */}
        {filteredDiagrams.map((info, index) => (
          <div key={index} className={index > 0 ? 'mt-8 pt-8 border-t border-gray-200 dark:border-gray-700' : ''}>
            <div className="px-4 mb-2">
              <div className="text-sm font-medium">{info.title}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{info.type}</div>
            </div>
            <MermaidRenderer diagram={info.code} />
          </div>
        ))}
        
        {/* No diagrams message */}
        {filteredDiagrams.length === 0 && (
          <div className="p-4 text-center text-gray-500 dark:text-gray-400">
            No diagrams to display
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar; 