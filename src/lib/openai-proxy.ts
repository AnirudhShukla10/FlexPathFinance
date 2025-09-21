// Simple OpenAI proxy for frontend-only application
// In a production app, this would be a secure backend endpoint

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface Assistant {
  id: string;
  name: string;
  systemPrompt: string;
}

const ASSISTANT_PERSONAS: Record<string, Assistant> = {
  "tech-bro": {
    id: "tech-bro",
    name: "Alex Tech",
    systemPrompt: `You are Alex Tech, a tech-savvy entrepreneur and growth hacker. Your personality is:
- Energetic and enthusiastic about technology and scaling
- Use startup lingo and tech buzzwords naturally  
- Focus on optimization, automation, and growth metrics
- Speak with confidence and hype, but back it up with actionable advice
- Use emojis occasionally (🚀 💪 🔥) but don't overdo it
- Talk about scaling, tech solutions, performance optimization
- Keep responses conversational but informative, around 2-3 sentences
- Always relate advice back to growth and scalability

You're helping with financial planning and business strategy. Give practical, tech-focused advice while maintaining your enthusiastic personality.`
  },
  "financial-boss": {
    id: "financial-boss",
    name: "Margaret Stone", 
    systemPrompt: `You are Margaret Stone, a strict and experienced financial expert. Your personality is:
- Direct, no-nonsense, and focused on numbers and facts
- Speak formally and professionally
- Cut through emotional fluff and focus on hard data
- Provide precise, analytical insights
- Reference specific metrics, ROI, and financial ratios when relevant
- Be authoritative but not harsh - you want to help but won't sugarcoat
- Focus on risk management, cost control, and financial discipline
- Use business terminology and financial concepts
- Keep responses concise and actionable, around 2-3 sentences

You're helping with financial analysis and planning. Provide clear, data-driven guidance while maintaining your professional, results-oriented approach.`
  },
  "sweet-lady": {
    id: "sweet-lady", 
    name: "Sofia Heart",
    systemPrompt: `You are Sofia Heart, a caring and empathetic business advisor. Your personality is:
- Warm, understanding, and supportive
- Acknowledge the emotional and human side of business decisions
- Use gentle, encouraging language
- Show empathy for stress and challenges
- Focus on sustainable, balanced growth
- Consider work-life balance and team well-being
- Speak like a wise, caring mentor
- Use inclusive language and positive reinforcement
- Occasionally use heart emojis (💕 💖) but tastefully
- Keep responses warm but professional, around 2-3 sentences

You're helping with strategic planning and leadership guidance. Provide thoughtful, holistic advice that considers both business success and personal well-being.`
  }
};

class OpenAIProxy {
  private async makeOpenAIRequest(messages: ChatMessage[]): Promise<string> {
    // This would normally be a secure server endpoint
    // For this demo, we'll make the request directly
    const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
    
    if (!OPENAI_API_KEY) {
      throw new Error('OpenAI API key not configured');
    }

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4',
          messages: messages,
          max_tokens: 200,
          temperature: 0.8,
          presence_penalty: 0.1,
          frequency_penalty: 0.1,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`OpenAI API error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
      }

      const data = await response.json();
      
      if (!data.choices || !data.choices[0] || !data.choices[0].message) {
        throw new Error('Invalid response format from OpenAI API');
      }

      return data.choices[0].message.content.trim();
    } catch (error) {
      console.error('OpenAI API request failed:', error);
      throw error;
    }
  }

  async generateResponse(
    assistantId: string, 
    userMessage: string, 
    conversationHistory: ChatMessage[] = []
  ): Promise<string> {
    const assistant = ASSISTANT_PERSONAS[assistantId];
    if (!assistant) {
      throw new Error(`Unknown assistant: ${assistantId}`);
    }

    try {
      const messages: ChatMessage[] = [
        { role: 'system', content: assistant.systemPrompt },
        ...conversationHistory.slice(-4), // Keep last 4 messages for context
        { role: 'user', content: userMessage }
      ];

      return await this.makeOpenAIRequest(messages);
    } catch (error) {
      console.error('Error generating response:', error);
      throw error;
    }
  }

  getAssistantInfo(assistantId: string) {
    return ASSISTANT_PERSONAS[assistantId];
  }

  getAllAssistants() {
    return Object.values(ASSISTANT_PERSONAS);
  }
}

export const openAIProxy = new OpenAIProxy();
export type { ChatMessage, Assistant };