import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface ChatMessageProps {
  message: {
    role: 'user' | 'assistant' | 'system';
    content: string;
  };
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const isSystem = message.role === 'system';
  
  // Don't render system messages
  if (isSystem) return null;
  
  // Format content to highlight code blocks
  const formatContent = (content: string) => {
    // Split by code blocks
    const parts = content.split(/(```mermaid[\s\S]*?```|```[\s\S]*?```)/g);
    
    return parts.map((part, index) => {
      // Check if this part is a mermaid code block
      if (part.startsWith('```mermaid') || 
          (part.startsWith('```') && 
           /^```\s*\n(graph|flowchart|sequenceDiagram|classDiagram|stateDiagram|erDiagram|journey|gantt|pie)/i.test(part))) {
        
        // Extract just the code without the backticks
        const codeContent = part.replace(/```mermaid?\s*\n|```/g, '');
        
        return (
          <div key={index} className="my-2">
            <div className="text-xs font-medium text-blue-500 dark:text-blue-400 mb-1">Mermaid Diagram Code:</div>
            <SyntaxHighlighter
              language="javascript"
              style={tomorrow}
              customStyle={{
                backgroundColor: isUser ? 'rgba(0, 0, 0, 0.2)' : '#1e293b',
                borderRadius: '4px',
                fontSize: '0.75rem',
                padding: '0.5rem',
                marginTop: '0.25rem',
                marginBottom: '0.25rem',
                overflowX: 'auto',
              }}
            >
              {codeContent}
            </SyntaxHighlighter>
          </div>
        );
      } else if (part.startsWith('```')) {
        // Regular code block
        const codeContent = part.replace(/```(\w*)\s*\n|```/g, '');
        const language = part.match(/```(\w*)\s*\n/) ? part.match(/```(\w*)\s*\n/)?.[1] || 'text' : 'text';
        
        return (
          <SyntaxHighlighter
            key={index}
            language={language}
            style={tomorrow}
            customStyle={{
              backgroundColor: isUser ? 'rgba(0, 0, 0, 0.2)' : '#1e293b',
              borderRadius: '4px',
              fontSize: '0.75rem',
              padding: '0.5rem',
              marginTop: '0.5rem',
              marginBottom: '0.5rem',
              overflowX: 'auto',
            }}
          >
            {codeContent}
          </SyntaxHighlighter>
        );
      } else {
        // Regular text
        return <span key={index}>{part}</span>;
      }
    });
  };
  
  return (
    <div className={`flex w-full my-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`px-4 py-3 rounded-lg max-w-[80%] ${
        isUser 
          ? 'bg-blue-600 text-white rounded-tr-none' 
          : 'bg-gray-200 dark:bg-gray-700 dark:text-white rounded-tl-none'
      }`}>
        <div className="text-sm whitespace-pre-wrap">
          {formatContent(message.content)}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage; 