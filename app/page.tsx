'use client';

import React, { useState } from 'react';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import Sidebar from './components/Sidebar';
import { extractMermaidCode, getExampleDiagram } from './utils/diagramUtils';

// Define message type
type Message = {
  role: 'user' | 'assistant';
  content: string;
};

// Example messages
const initialMessages: Message[] = [
  {
    role: 'assistant',
    content: 'Hello! I can help you create diagrams using Mermaid syntax. Try sending a message with a Mermaid diagram code!'
  }
];

// Example Mermaid diagram from our utility
const initialDiagram = getExampleDiagram('flowchart');

export default function Home() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [diagramCode, setDiagramCode] = useState(initialDiagram);

  const handleSendMessage = (message: string) => {
    // Add user message
    const userMessage: Message = { role: 'user', content: message };
    setMessages([...messages, userMessage]);

    // Extract Mermaid code if present
    const mermaidCode = extractMermaidCode(message);
    if (mermaidCode) {
      setDiagramCode(mermaidCode);
    }

    // Simulate AI response
    setTimeout(() => {
      let responseContent = '';
      
      if (mermaidCode) {
        responseContent = 'I\'ve rendered your diagram in the sidebar!';
      } else if (message.toLowerCase().includes('diagram') || message.toLowerCase().includes('mermaid')) {
        responseContent = `To create a diagram, send a message with Mermaid syntax wrapped in triple backticks with the "mermaid" tag. For example:

\`\`\`mermaid
graph TD
    A[Start] --> B{Decision}
    B -->|Yes| C[Option 1]
    B -->|No| D[Option 2]
\`\`\``;
      } else {
        responseContent = 'How can I help you create a diagram today? You can send Mermaid syntax to visualize it in the sidebar.';
      }

      const assistantMessage: Message = { role: 'assistant', content: responseContent };
      setMessages([...messages, userMessage, assistantMessage]);
    }, 1000);
  };

  return (
    <div className="flex h-screen">
      {/* Chat area */}
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-xl font-bold">Chat with Diagram Assistant</h1>
        </div>
        
        <div className="flex-1 overflow-auto p-4">
          {messages.map((message, index) => (
            <ChatMessage key={index} message={message} />
          ))}
        </div>
        
        <ChatInput onSendMessage={handleSendMessage} />
      </div>
      
      {/* Sidebar with diagram */}
      <div className="w-2/5 h-full">
        <Sidebar diagramCode={diagramCode} />
      </div>
    </div>
  );
}
