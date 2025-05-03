'use client';

import React, { useState } from 'react';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import Sidebar from './components/Sidebar';
import { extractMermaidCode, getExampleDiagram } from './utils/diagramUtils';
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
  Help users create diagrams using Mermaid syntax. When users send Mermaid code, acknowledge it 
  and provide helpful feedback. If users ask questions about Mermaid diagrams, provide clear explanations 
  and examples when appropriate. If the user message contains valid Mermaid syntax, it will be rendered 
  in the sidebar automatically.`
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
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (message: string) => {
    // Add user message
    const userMessage: Message = { role: 'user', content: message };
    setMessages([...messages, userMessage]);
    setIsLoading(true);
    
    // Extract Mermaid code if present
    const mermaidCode = extractMermaidCode(message);
    if (mermaidCode) {
      setDiagramCode(mermaidCode);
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
      
      // Check if response contains Mermaid code
      const responseMermaidCode = extractMermaidCode(response);
      if (responseMermaidCode && !mermaidCode) {
        setDiagramCode(responseMermaidCode);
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
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-xl font-bold">Chat with Diagram Assistant (Claude Sonnet 3.7)</h1>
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
      
      {/* Sidebar with diagram */}
      <div className="w-2/5 h-full">
        <Sidebar diagramCode={diagramCode} />
      </div>
    </div>
  );
}
