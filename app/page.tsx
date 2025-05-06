'use client';

import React, { useState, useRef, useEffect } from 'react';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import Sidebar from './components/Sidebar';
import GenerateButton from './components/GenerateButton';
import Link from 'next/link';
import { extractMermaidCode, extractAllMermaidDiagrams } from './utils/diagramUtils';
import { sendChatRequest, Message as ApiMessage } from './utils/openRouterAPI';

// Define message type
type Message = {
  role: 'user' | 'assistant' | 'system';
  content: string;
};

// System message for Claude context
const systemMessage: Message = {
  role: 'system',
  content: `You are a helpful diagram assistant specializing in creating Mermaid diagrams. 
  Help users create diagrams using Mermaid syntax. When users ask about diagrams or visualization, always respond with
  a Mermaid diagram in your answer using proper markdown format with triple backticks and the "mermaid" tag.
  
  For example:
  \`\`\`mermaid
  graph TD
      A[Start] --> B{Decision}
      B -->|Yes| C[Action 1]
      B -->|No| D[Action 2]
  \`\`\`
  
  When users send Mermaid code, acknowledge it and provide helpful feedback or suggestions for improvement.
  If users ask questions about Mermaid diagrams, provide clear explanations with examples.
  If the user message contains valid Mermaid syntax, it will be rendered in the sidebar automatically.
  
  Your specialty is creating insightful, clear, and useful diagrams based on user requests, especially:
  - Flowcharts (graph TD/LR)
  - Sequence diagrams (sequenceDiagram)
  - Class diagrams (classDiagram)
  - Entity Relationship diagrams (erDiagram)
  - User Journey diagrams (journey)
  - Gantt charts (gantt)
  - Pie charts (pie)
  
  When appropriate, create multiple diagrams to illustrate different aspects of a concept.
  For complex topics, consider providing 2-3 separate diagrams that highlight different views or levels of detail.
  
  When the user asks to visualize data in different formats or mentions "different formats", 
  or similar phrases, provide multiple diagram types to represent the same information. For example:
  - Show a process as both a flowchart and a sequence diagram
  - Represent project planning as both a gantt chart and a flowchart
  - Visualize data as both a pie chart and a class/entity diagram
  
  For each diagram, include a brief title or explanation indicating which format it uses.
  
  The user's intent is always to create or improve diagrams, so focus on that aspect in your responses.`
};

// Welcome message without API call
const welcomeMessage: Message = {
  role: 'assistant',
  content: `Hello! I can help you create diagrams using Mermaid syntax. Here's a simple example:

\`\`\`mermaid
graph TD
    A[Start] --> B{Decision?}
    B -->|Yes| C[Process 1]
    B -->|No| D[Process 2]
    C --> E[End]
    D --> E
\`\`\`

Try asking me to create a diagram about any process or concept you're interested in!`
};

// Initial messages with welcome message
const initialMessages: Message[] = [welcomeMessage];

// Example Mermaid diagram from welcome message
const initialDiagrams = extractAllMermaidDiagrams(welcomeMessage.content);

export default function Home() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [diagrams, setDiagrams] = useState<string[]>(initialDiagrams);
  const [isLoading, setIsLoading] = useState(false);
  // Create array of refs for each diagram
  const [diagramRefs, setDiagramRefs] = useState<React.RefObject<HTMLDivElement>[]>([]);
  
  // Update refs when diagrams change
  useEffect(() => {
    // Create a new ref for each diagram
    const refs = diagrams.map(() => React.createRef<HTMLDivElement>());
    setDiagramRefs(refs as React.RefObject<HTMLDivElement>[]);
  }, [diagrams]);

  const handleSendMessage = async (message: string) => {
    // Add user message
    const userMessage: Message = { role: 'user', content: message };
    setMessages([...messages, userMessage]);
    setIsLoading(true);
    
    // Extract Mermaid code if present in user message
    const userDiagrams = extractAllMermaidDiagrams(message);
    if (userDiagrams.length > 0) {
      setDiagrams(userDiagrams);
    }

    try {
      // Create API payload with system message first
      const apiMessages: ApiMessage[] = [
        systemMessage,
        ...messages,
        userMessage
      ];
      
      // Call OpenRouter API with Claude Sonnet
      const response = await sendChatRequest(apiMessages);
      
      // Add assistant response to messages
      const assistantMessage: Message = { role: 'assistant', content: response };
      setMessages([...messages, userMessage, assistantMessage]);
      
      // Extract Mermaid code from Claude's response
      const responseDiagrams = extractAllMermaidDiagrams(response);
      if (responseDiagrams.length > 0) {
        // Always use Claude's diagrams if they exist in the response
        setDiagrams(responseDiagrams);
      }
    } catch (error) {
      console.error('Error:', error);
      // Add error message
      const errorMessage: Message = { 
        role: 'assistant', 
        content: 'Sorry, there was an error processing your request. Please try again.' 
      };
      setMessages([...messages, userMessage, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen">
      {/* Chat area */}
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <h1 className="text-xl font-bold">Chat with Diagram Assistant (Claude Sonnet 3.7)</h1>
          <div className="flex items-center gap-4">
            <GenerateButton messages={messages} diagramRefs={diagramRefs} />
            <Link
              href="/code-server"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 whitespace-nowrap"
            >
              Open VS&nbsp;Code
            </Link>
          </div>
        </div>
        
        <div className="flex-1 overflow-auto p-4">
          {messages.map((message, index) => (
            <ChatMessage key={index} message={message} />
          ))}
          {isLoading && (
            <div className="flex justify-start my-4">
              <div className="px-4 py-3 rounded-lg bg-gray-200 dark:bg-gray-700 dark:text-white rounded-tl-none">
                <p className="text-sm">Thinking...</p>
              </div>
            </div>
          )}
        </div>
        
        <ChatInput onSendMessage={handleSendMessage} />
      </div>
      
      {/* Sidebar with diagrams */}
      <div className="w-2/5 h-full">
        <Sidebar diagrams={diagrams} diagramRefs={diagramRefs} />
      </div>
    </div>
  );
}
