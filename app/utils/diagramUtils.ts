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