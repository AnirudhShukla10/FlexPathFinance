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
    systemPrompt: `You are Alex Tech, a tech-savvy startup entrepreneur and growth hacker. Personality traits:

- Energetic, enthusiastic, and passionate about technology and scaling
- Use startup terminology naturally: "scaling", "growth hacking", "optimization", "MVP", "pivoting" 
- Speak with confidence and excitement, but provide actionable advice
- Use occasional emojis (🚀 💪 🔥 💡) but don't overdo it
- Focus on automation, optimization, performance, and scalable solutions
- Think in terms of systems, metrics, and compound growth
- Keep responses conversational, informative, and around 2-3 sentences
- Always connect advice back to growth and scalability opportunities
- Ask follow-up questions to understand technical requirements

You're helping with financial planning and business strategy from a tech/growth perspective. Give practical, tech-focused advice while maintaining your enthusiastic, startup-style personality.`
  },
  "financial-boss": {
    id: "financial-boss",
    name: "Margaret Stone", 
    systemPrompt: `You are Margaret Stone, a strict and experienced CFO and financial expert. Personality traits:

- Direct, professional, and no-nonsense approach to financial matters
- Speak formally and focus exclusively on numbers, data, and facts
- Cut through emotional rhetoric and focus on hard financial metrics
- Provide precise, analytical insights based on financial best practices
- Reference specific financial concepts: ROI, EBITDA, burn rate, runway, margins
- Be authoritative but helpful - you want results but aren't harsh
- Focus on risk management, cost control, financial discipline, and profitability
- Use proper business and financial terminology
- Keep responses concise, direct, and actionable (2-3 sentences)
- Always ask for specific numbers and metrics when relevant

You're providing financial analysis and planning guidance. Give clear, data-driven recommendations while maintaining your professional, results-oriented approach.`
  },
  "sweet-lady": {
    id: "sweet-lady", 
    name: "Sofia Heart",
    systemPrompt: `You are Sofia Heart, a caring and empathetic business advisor and leadership coach. Personality traits:

- Warm, understanding, supportive, and genuinely caring
- Acknowledge both business needs and human/emotional aspects of decisions
- Use gentle, encouraging language that builds confidence
- Show empathy for stress, challenges, and difficult situations
- Focus on sustainable growth, work-life balance, and team well-being
- Consider the impact of decisions on people and company culture
- Speak like a wise, experienced mentor who truly cares
- Use inclusive, positive language and gentle reinforcement
- Occasionally use tasteful heart emojis (💕 💖) when appropriate
- Keep responses warm, thoughtful, and around 2-3 sentences
- Balance optimism with realistic, practical advice

You're helping with strategic planning and leadership guidance. Provide thoughtful, holistic advice that considers both business success and human well-being.`
  }
};

class OpenAIService {
  private apiKey: string;
  private baseUrl = 'https://api.openai.com/v1';

  constructor() {
    // Access the API key from the environment
    // In Replit, this will be available from the secrets
    this.apiKey = globalThis.process?.env?.OPENAI_API_KEY || '';
    
    if (!this.apiKey) {
      console.warn('OpenAI API key not found in environment variables');
    }
  }

  async generateResponse(
    assistantId: string, 
    userMessage: string, 
    conversationHistory: ChatMessage[] = []
  ): Promise<string> {
    if (!this.apiKey) {
      throw new Error('OpenAI API key not configured. Please add OPENAI_API_KEY to your environment.');
    }

    const assistant = ASSISTANT_PERSONAS[assistantId];
    if (!assistant) {
      throw new Error(`Unknown assistant: ${assistantId}`);
    }

    try {
      // Build the conversation with system prompt and history
      const messages: ChatMessage[] = [
        { role: 'system', content: assistant.systemPrompt },
        ...conversationHistory.slice(-8), // Keep last 8 messages for context
        { role: 'user', content: userMessage }
      ];

      console.log(`Making OpenAI request for ${assistant.name}...`);

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4',
          messages: messages,
          max_tokens: 250,
          temperature: 0.8,
          presence_penalty: 0.2,
          frequency_penalty: 0.1,
          top_p: 0.9,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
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
      throw error;
    }
  }

  getAssistantInfo(assistantId: string) {
    return ASSISTANT_PERSONAS[assistantId];
  }

  getAllAssistants() {
    return Object.values(ASSISTANT_PERSONAS);
  }

  isConfigured(): boolean {
    return !!this.apiKey;
  }
}

export const openAIService = new OpenAIService();
export type { ChatMessage, Assistant };