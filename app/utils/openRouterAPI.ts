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
    // Set timeout to 15 seconds
    const response = await axios.post<OpenRouterResponse>(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'anthropic/claude-3-sonnet-20240229',
        messages,
        temperature: 0.7,
        max_tokens: 4000,
        top_p: 1,
        frequency_penalty: 0,
        presence_penalty: 0,
        // Claude-specific parameters
        anthropic_version: "bedrock-2023-05-31",
        system: "thinking",  // Enable thinking mode for detailed diagram creation
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://chatdiagram.yourwebsite.com', // Replace with your actual website
          'X-Title': 'Chat Diagram Assistant',
        },
        timeout: 15000 // 15 seconds timeout
      }
    );
    
    return response.data.choices[0].message.content;
  } catch (error) {
    // Check if it's a timeout error
    if (axios.isAxiosError(error) && error.code === 'ECONNABORTED') {
      console.error('API request timed out:', error);
      return 'Sorry, the request timed out. Please try again.';
    }
    
    console.error('Error calling OpenRouter API:', error);
    return 'Sorry, there was an error processing your request.';
  }
}; 