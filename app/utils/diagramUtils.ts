/**
 * Extracts Mermaid diagram code from a message
 * 
 * @param message The message to extract the diagram from
 * @returns The diagram code or null if no valid diagram was found
 */
export const extractMermaidCode = (message: string): string | null => {
  // Look for Mermaid code blocks in markdown format (with or without the mermaid tag)
  const mermaidRegex = /```(?:mermaid)?\s*\n([\s\S]*?)```/g;
  const matches = [];
  let match;
  
  while ((match = mermaidRegex.exec(message)) !== null) {
    const potentialCode = match[1].trim();
    // Basic validation - check if it starts with common mermaid keywords
    const mermaidKeywords = [
      'graph', 'flowchart', 'sequenceDiagram', 'classDiagram', 
      'stateDiagram', 'erDiagram', 'journey', 'gantt', 'pie'
    ];
    
    if (mermaidKeywords.some(keyword => 
      potentialCode.startsWith(keyword) || 
      potentialCode.startsWith(`${keyword} `) ||
      potentialCode.startsWith(`${keyword}\n`)
    )) {
      matches.push(potentialCode);
    }
  }
  
  // Return the first valid match (if any)
  return matches.length > 0 ? matches[0] : null;
};

/**
 * Extracts all Mermaid diagrams from a message
 * 
 * @param message The message to extract diagrams from
 * @returns Array of valid Mermaid diagram codes
 */
export const extractAllMermaidDiagrams = (message: string): string[] => {
  // Look for Mermaid code blocks in markdown format (with or without the mermaid tag)
  const mermaidRegex = /```(?:mermaid)?\s*\n([\s\S]*?)```/g;
  const diagrams = [];
  let match;
  
  while ((match = mermaidRegex.exec(message)) !== null) {
    const potentialCode = match[1].trim();
    // Basic validation - check if it starts with common mermaid keywords
    const mermaidKeywords = [
      'graph', 'flowchart', 'sequenceDiagram', 'classDiagram', 
      'stateDiagram', 'erDiagram', 'journey', 'gantt', 'pie'
    ];
    
    if (mermaidKeywords.some(keyword => 
      potentialCode.startsWith(keyword) || 
      potentialCode.startsWith(`${keyword} `) ||
      potentialCode.startsWith(`${keyword}\n`)
    )) {
      diagrams.push(potentialCode);
    }
  }
  
  return diagrams;
};

/**
 * Checks if a message contains a Mermaid diagram
 * 
 * @param message The message to check
 * @returns True if the message contains a Mermaid diagram
 */
export const containsMermaidDiagram = (message: string): boolean => {
  return extractMermaidCode(message) !== null;
};

/**
 * Get an example Mermaid diagram
 * 
 * @param type The type of diagram to generate (default: flowchart)
 * @returns A string with example Mermaid code
 */
export const getExampleDiagram = (type: 'flowchart' | 'sequence' | 'class' | 'gantt' = 'flowchart'): string => {
  switch (type) {
    case 'flowchart':
      return `graph TD
    A[Start] --> B{Is it a Mermaid diagram?}
    B -->|Yes| C[Render it!]
    B -->|No| D[Ask for valid syntax]
    C --> E[Display in sidebar]
    D --> F[Provide example]
    F --> B`;
      
    case 'sequence':
      return `sequenceDiagram
    participant User
    participant App
    participant API
    
    User->>App: Enter message
    App->>API: Send request
    API-->>App: Return response
    App-->>User: Display result`;
      
    case 'class':
      return `classDiagram
    class Animal {
        +name: string
        +eat(): void
        +sleep(): void
    }
    class Dog {
        +breed: string
        +bark(): void
    }
    class Cat {
        +color: string
        +meow(): void
    }
    Animal <|-- Dog
    Animal <|-- Cat`;
      
    case 'gantt':
      return `gantt
    title Project Timeline
    dateFormat  YYYY-MM-DD
    section Planning
    Requirements: 2023-01-01, 10d
    Design: 2023-01-11, 5d
    section Development
    Coding: 2023-01-16, 15d
    Testing: 2023-01-31, 10d
    section Deployment
    Release: 2023-02-10, 1d`;
      
    default:
      return getExampleDiagram('flowchart');
  }
};

/**
 * Identifies the type of Mermaid diagram based on the code
 * 
 * @param code The diagram code to analyze
 * @returns The type of diagram as a string
 */
export const identifyDiagramType = (code: string): string => {
  // Start by checking the first line/keyword
  const firstLine = code.trim().split("\n")[0].trim();
  
  if (firstLine.startsWith('graph') || firstLine.startsWith('flowchart')) {
    return 'Flowchart';
  } else if (firstLine.startsWith('sequenceDiagram')) {
    return 'Sequence Diagram';
  } else if (firstLine.startsWith('classDiagram')) {
    return 'Class Diagram';
  } else if (firstLine.startsWith('erDiagram')) {
    return 'Entity Relationship';
  } else if (firstLine.startsWith('gantt')) {
    return 'Gantt Chart';
  } else if (firstLine.startsWith('pie')) {
    return 'Pie Chart';
  } else if (firstLine.startsWith('journey')) {
    return 'User Journey';
  } else if (firstLine.startsWith('stateDiagram')) {
    return 'State Diagram';
  }
  
  // Check more generally
  if (code.includes('-->') || code.includes('---')) {
    return 'Flowchart';
  }
  
  // Default
  return 'Unknown Diagram';
};

/**
 * Extracts a title from diagram code
 * 
 * @param code The diagram code to extract title from
 * @returns The title or null if none found
 */
export const extractDiagramTitle = (code: string): string | null => {
  const lines = code.split('\n');
  
  // Look for explicit title comment
  for (const line of lines) {
    if (line.trim().startsWith('%% Title:')) {
      return line.trim().replace('%% Title:', '').trim();
    }
  }
  
  // Look for title in diagram code
  for (const line of lines) {
    // Check for diagram title
    if (line.includes('title') && !line.startsWith('%%')) {
      const titleMatch = line.match(/title\s+(.*)/i);
      if (titleMatch && titleMatch[1]) {
        return titleMatch[1].trim();
      }
    }
    
    // Check for named node that might be the title (for flowcharts)
    if (code.startsWith('graph') || code.startsWith('flowchart')) {
      const titleNodeMatch = line.match(/\[(.+?)\]/);
      if (titleNodeMatch && titleNodeMatch[1] && (line.includes('title') || line.includes('Title'))) {
        return titleNodeMatch[1].trim();
      }
    }
  }
  
  return null;
}; 