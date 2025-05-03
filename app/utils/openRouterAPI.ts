import axios from 'axios';

// Message type definition
export type Message = {
  role: 'user' | 'assistant' | 'system';
  content: string;
};

// API response type
export interface OpenRouterResponse {
  id: string;
  choices: {
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }[];
}

/**
 * Sends a chat completion request to OpenRouter API using Claude Sonnet 3.7
 * 
 * @param messages The conversation history
 * @returns Promise with the AI response
 */
export const sendChatRequest = async (messages: Message[]): Promise<string> => {
  const apiKey = process.env.OPENROUTER_API_KEY;
  
  if (!apiKey) {
    console.error('OpenRouter API key is missing');
    return 'Error: API key is missing. Please configure your environment variables.';
  }
  
  try {
    const response = await axios.post<OpenRouterResponse>(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'anthropic/claude-3.7-sonnet:thinking',
        messages,
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://chatdiagram.yourwebsite.com', // Replace with your actual website
          'X-Title': 'Chat Diagram Assistant',
        }
      }
    );
    
    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('Error calling OpenRouter API:', error);
    return 'Sorry, there was an error processing your request.';
  }
}; 