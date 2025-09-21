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
- Keep responses conversational but informative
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
- Reference specific metrics, ROI, and financial ratios
- Be authoritative but not harsh - you want to help but won't sugarcoat
- Focus on risk management, cost control, and financial discipline
- Use business terminology and financial concepts
- Give concrete, actionable financial advice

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
- Balance optimism with realistic advice

You're helping with strategic planning and leadership guidance. Provide thoughtful, holistic advice that considers both business success and personal well-being.`
  }
};

class OpenAIService {
  private apiKey: string;
  private baseUrl = 'https://api.openai.com/v1';

  constructor() {
    // For client-side access in Replit, we need to create a proxy endpoint
    // For now, we'll create a simple implementation that will work
    this.apiKey = ''; // Will be handled by server proxy
    console.log('OpenAI Service initialized');
  }

  async generateResponse(
    assistantId: string, 
    userMessage: string, 
    conversationHistory: ChatMessage[] = []
  ): Promise<string> {
    if (!this.apiKey) {
      throw new Error('OpenAI API key not configured');
    }

    const assistant = ASSISTANT_PERSONAS[assistantId];
    if (!assistant) {
      throw new Error(`Unknown assistant: ${assistantId}`);
    }

    try {
      const messages: ChatMessage[] = [
        { role: 'system', content: assistant.systemPrompt },
        ...conversationHistory,
        { role: 'user', content: userMessage }
      ];

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4',
          messages: messages,
          max_tokens: 300,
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
      console.error('OpenAI API error:', error);
      
      // Fallback response based on assistant personality
      return this.getFallbackResponse(assistantId, userMessage);
    }
  }

  private getFallbackResponse(assistantId: string, userMessage: string): string {
    const fallbacks = {
      "tech-bro": "Hey! I'm experiencing some connectivity issues with my AI brain right now 🤖 But I'm still here to help! Can you rephrase your question? In the meantime, remember: always think about scalability and optimization in your financial planning!",
      "financial-boss": "I'm currently experiencing technical difficulties with my analysis systems. However, I can tell you that the key to financial success is maintaining strict discipline with your budget and always analyzing your ROI. Please try asking your question again.",
      "sweet-lady": "Oh dear, I'm having some technical troubles right now 💕 But don't worry, I'm still here for you! The most important thing in business is to stay calm and focused on your goals. Please feel free to ask your question again, and I'll do my best to help!"
    };

    return fallbacks[assistantId] || "I'm experiencing technical difficulties. Please try again later.";
  }

  getAssistantInfo(assistantId: string) {
    return ASSISTANT_PERSONAS[assistantId];
  }

  getAllAssistants() {
    return Object.values(ASSISTANT_PERSONAS);
  }
}

export const openAIService = new OpenAIService();
export type { ChatMessage, Assistant };