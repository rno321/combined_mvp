import React from 'react';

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
  
  return (
    <div className={`flex w-full my-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`px-4 py-3 rounded-lg max-w-[80%] ${
        isUser 
          ? 'bg-blue-600 text-white rounded-tr-none' 
          : 'bg-gray-200 dark:bg-gray-700 dark:text-white rounded-tl-none'
      }`}>
        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
      </div>
    </div>
  );
};

export default ChatMessage; 