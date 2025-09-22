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

class OpenAIService {
  private baseUrl = 'https://api.openai.com/v1';

  // Get API key from environment - this will work in Node.js environments like Replit
  private getApiKey(): string {
    // Try different ways to access the environment variable
    const apiKey =
        process?.env?.OPENAI_API_KEY ||
        globalThis?.process?.env?.OPENAI_API_KEY ||
        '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';

    return apiKey || '';
  }

  async generateResponse(
      assistantId: string,
      userMessage: string,
      conversationHistory: ChatMessage[] = []
  ): Promise<string> {
    const apiKey = this.getApiKey();

    if (!apiKey) {
      throw new Error('OpenAI API key not configured. Please check your environment variables.');
    }

    const assistant = ASSISTANT_PERSONAS[assistantId];
    if (!assistant) {
      throw new Error(`Unknown assistant: ${assistantId}`);
    }

    try {
      // Build the conversation with system prompt and history
      const messages: ChatMessage[] = [
        { role: 'system', content: assistant.systemPrompt },
        ...conversationHistory.slice(-6), // Keep last 6 messages for context
        { role: 'user', content: userMessage }
      ];

      console.log(`Making OpenAI request for ${assistant.name}...`);

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini', // Using the more cost-effective model
          messages: messages,
          max_tokens: 250,
          temperature: 0.8,
          presence_penalty: 0.2,
          frequency_penalty: 0.1,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        let errorData;
        try {
          errorData = JSON.parse(errorText);
        } catch {
          errorData = { error: { message: errorText } };
        }

        const errorMessage = errorData.error?.message || `HTTP ${response.status}`;
        console.error('OpenAI API error:', errorMessage);
        throw new Error(`OpenAI API error: ${errorMessage}`);
      }

      const data = await response.json();

      if (!data.choices || !data.choices[0] || !data.choices[0].message) {
        throw new Error('Invalid response format from OpenAI API');
      }

      const aiResponse = data.choices[0].message.content.trim();
      console.log(`OpenAI response received for ${assistant.name}`);

      return aiResponse;
    } catch (error) {
      console.error('OpenAI service error:', error);

      // Provide fallback responses based on assistant personality
      return this.getFallbackResponse(assistantId, userMessage);
    }
  }

  private getFallbackResponse(assistantId: string, userMessage: string): string {
    const fallbacks = {
      "tech-bro": "Hey! I'm experiencing some connectivity issues with my AI brain right now 🤖 But I'm still here to help! The core principle is always: automate, optimize, and scale. What specific growth challenge are you facing?",
      "financial-boss": "I'm currently experiencing technical difficulties with my analysis systems. However, I can tell you that sound financial planning requires: clear budgeting, regular cash flow analysis, and ROI tracking. Please try asking your question again.",
      "sweet-lady": "Oh dear, I'm having some technical troubles right now 💕 But don't worry, I'm still here for you! Remember, the most important thing is taking care of yourself while building your business. Please feel free to ask again!"
    };

    return fallbacks[assistantId] || "I'm experiencing technical difficulties. Please try again later.";
  }

  getAssistantInfo(assistantId: string): Assistant | undefined {
    return ASSISTANT_PERSONAS[assistantId];
  }

  getAllAssistants(): Assistant[] {
    return Object.values(ASSISTANT_PERSONAS);
  }

  isConfigured(): boolean {
    return !!this.getApiKey();
  }
}

export const openAIService = new OpenAIService();
export type { ChatMessage, Assistant };