import React, { useState } from 'react';
import MermaidRenderer from './MermaidRenderer';
import { getExampleDiagram } from '../utils/diagramUtils';

interface SidebarProps {
  diagramCode: string;
}

type DiagramType = 'flowchart' | 'sequence' | 'class' | 'gantt';

const Sidebar: React.FC<SidebarProps> = ({ diagramCode }) => {
  const [exampleType, setExampleType] = useState<DiagramType>('flowchart');
  const [useCustomDiagram, setUseCustomDiagram] = useState(true);

  // Switch between user's diagram and examples
  const currentDiagram = useCustomDiagram ? diagramCode : getExampleDiagram(exampleType);

  // When a new custom diagram comes in, switch to it
  React.useEffect(() => {
    setUseCustomDiagram(true);
  }, [diagramCode]);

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
            <label htmlFor="useCustom" className="text-sm">Use Custom Diagram</label>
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
      </div>
      <div className="flex-1 overflow-auto">
        <MermaidRenderer diagram={currentDiagram} />
      </div>
    </div>
  );
};

export default Sidebar; 