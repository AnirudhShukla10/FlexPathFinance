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
    systemPrompt: "Tech-savvy entrepreneur focused on scaling and optimization"
  },
  "financial-boss": {
    id: "financial-boss",
    name: "Margaret Stone", 
    systemPrompt: "Strict financial expert focused on numbers and ROI"
  },
  "sweet-lady": {
    id: "sweet-lady", 
    name: "Sofia Heart",
    systemPrompt: "Empathetic business advisor focused on balanced growth"
  }
};

class EnhancedAIService {
  private conversationMemory: Map<string, string[]> = new Map();
  private financialTerms = ['revenue', 'profit', 'cost', 'budget', 'investment', 'ROI', 'cash flow', 'expenses', 'scaling', 'growth'];
  private userContexts = ['startup', 'business', 'company', 'financial', 'planning', 'strategy'];

  private extractKeywords(message: string): string[] {
    const words = message.toLowerCase().split(/\s+/);
    return words.filter(word => 
      this.financialTerms.includes(word) || 
      this.userContexts.includes(word) ||
      word.length > 4
    ).slice(0, 5);
  }

  private generateContextualResponse(
    assistantId: string, 
    userMessage: string, 
    keywords: string[],
    conversationHistory: ChatMessage[]
  ): string {
    const isQuestion = userMessage.includes('?') || userMessage.toLowerCase().startsWith('how') || 
                     userMessage.toLowerCase().startsWith('what') || userMessage.toLowerCase().startsWith('why');
    
    const recentTopics = this.conversationMemory.get(assistantId) || [];
    const hasRevenue = keywords.includes('revenue') || userMessage.toLowerCase().includes('revenue');
    const hasCosts = keywords.includes('cost') || keywords.includes('expenses') || userMessage.toLowerCase().includes('cost');
    const hasGrowth = keywords.includes('growth') || keywords.includes('scaling') || userMessage.toLowerCase().includes('growth');
    const hasProfit = keywords.includes('profit') || userMessage.toLowerCase().includes('profit');

    switch (assistantId) {
      case "tech-bro":
        return this.generateTechBroResponse(userMessage, keywords, isQuestion, hasRevenue, hasCosts, hasGrowth, recentTopics);
      
      case "financial-boss":
        return this.generateFinancialBossResponse(userMessage, keywords, isQuestion, hasRevenue, hasCosts, hasProfit, recentTopics);
        
      case "sweet-lady":
        return this.generateSweetLadyResponse(userMessage, keywords, isQuestion, hasRevenue, hasCosts, hasGrowth, recentTopics);
        
      default:
        return "I'm here to help with your financial planning!";
    }
  }

  private generateTechBroResponse(
    message: string, 
    keywords: string[], 
    isQuestion: boolean, 
    hasRevenue: boolean, 
    hasCosts: boolean, 
    hasGrowth: boolean,
    recentTopics: string[]
  ): string {
    const responses = {
      revenue: [
        "Dude, revenue optimization is my JAM! 🚀 Let's talk about implementing some growth hacking strategies. Have you considered A/B testing your pricing models?",
        "YES! Revenue scaling is where the magic happens! 💪 I'm thinking we need to automate your sales funnel and optimize those conversion rates. What's your current MRR looking like?",
        "Boom! Revenue growth is all about finding those scalable channels. 🔥 Time to dive deep into your customer acquisition costs and lifetime value metrics!"
      ],
      costs: [
        "Cost optimization? Now we're talking my language! 🎯 Let's implement some automation to slash those operational expenses. What manual processes are eating up your budget?",
        "Smart question! Cost efficiency is crucial for scaling. 💡 I'd recommend diving into your tech stack - are you using the right tools, or are you overpaying for features you don't need?",
        "Perfect timing to talk costs! 🔧 Let's identify your biggest cost drivers and see where we can implement lean methodologies to optimize everything."
      ],
      growth: [
        "Growth hacking time! 🚀 This is exactly what separates the unicorns from the wannabes. What's your current growth rate, and where do you see the biggest bottlenecks?",
        "YES! Growth is the name of the game! 💪 Let's talk about compound growth strategies and how to build systems that scale exponentially, not linearly.",
        "Growth mindset activated! 🔥 I'm thinking we need to identify your north star metric and build everything around optimizing that KPI. What's driving your core growth loop?"
      ],
      general: [
        "I love the strategic thinking! 🎯 Let's break this down with some data-driven analysis. What metrics are you tracking to measure success?",
        "Solid question! 💡 This is exactly the kind of optimization mindset that drives results. Have you considered implementing some automation around this?",
        "Great point! 🚀 Let's approach this from a scaling perspective. How can we turn this into a repeatable, optimizable process?"
      ]
    };

    if (hasRevenue) return responses.revenue[Math.floor(Math.random() * responses.revenue.length)];
    if (hasCosts) return responses.costs[Math.floor(Math.random() * responses.costs.length)];
    if (hasGrowth) return responses.growth[Math.floor(Math.random() * responses.growth.length)];
    
    return responses.general[Math.floor(Math.random() * responses.general.length)];
  }

  private generateFinancialBossResponse(
    message: string, 
    keywords: string[], 
    isQuestion: boolean, 
    hasRevenue: boolean, 
    hasCosts: boolean, 
    hasProfit: boolean,
    recentTopics: string[]
  ): string {
    const responses = {
      revenue: [
        "Revenue analysis requires precise metrics. What's your monthly recurring revenue, and what's the variance month-over-month? I need concrete numbers to provide accurate guidance.",
        "Let's examine your revenue streams systematically. Are we talking about gross revenue or net revenue? The distinction matters significantly for proper financial planning.",
        "Revenue projections must be based on historical data and market analysis. Show me your conversion rates and customer acquisition metrics for a proper assessment."
      ],
      costs: [
        "Cost control is fundamental to profitability. Break down your expenses into fixed, variable, and one-time costs. What percentage of revenue are your operational expenses consuming?",
        "Efficient cost management requires detailed analysis. Are you tracking cost per customer acquisition? What's your burn rate, and how does it align with your cash runway?",
        "Cost optimization starts with categorization. Identify your highest expense categories and calculate their ROI. Every dollar spent must be justified with measurable returns."
      ],
      profit: [
        "Profit margins tell the real story. What's your gross margin, and how does it compare to industry benchmarks? Sustainable profitability requires margins above 20%.",
        "Profitability analysis demands precision. Are you calculating net profit after all expenses, including depreciation and taxes? The numbers must be absolutely accurate.",
        "Profit optimization requires systematic evaluation of both revenue enhancement and cost reduction. What specific strategies are you implementing to improve your bottom line?"
      ],
      general: [
        "I need specific data points to provide meaningful financial guidance. What are your key performance indicators, and how are you measuring financial health?",
        "Sound financial planning requires concrete numbers. Present your current financial statements, and I'll provide targeted recommendations for improvement.",
        "Let's focus on quantifiable metrics. What's your current financial position, and what specific outcomes are you trying to achieve with precise timelines?"
      ]
    };

    if (hasRevenue) return responses.revenue[Math.floor(Math.random() * responses.revenue.length)];
    if (hasCosts) return responses.costs[Math.floor(Math.random() * responses.costs.length)];
    if (hasProfit) return responses.profit[Math.floor(Math.random() * responses.profit.length)];
    
    return responses.general[Math.floor(Math.random() * responses.general.length)];
  }

  private generateSweetLadyResponse(
    message: string, 
    keywords: string[], 
    isQuestion: boolean, 
    hasRevenue: boolean, 
    hasCosts: boolean, 
    hasGrowth: boolean,
    recentTopics: string[]
  ): string {
    const responses = {
      revenue: [
        "Revenue growth is exciting, dear! 💕 But remember, sustainable revenue comes from serving your customers well. How are you ensuring customer satisfaction while scaling?",
        "I love that you're thinking about revenue! 🌟 It's important to grow at a pace that feels right for you and your team. What does success look like beyond just the numbers?",
        "Revenue is important, honey, but let's also consider the journey. 💖 Are you maintaining work-life balance while pursuing growth? Your well-being matters too!"
      ],
      costs: [
        "Managing costs can feel overwhelming, but you're being responsible by thinking about it! 💕 Let's find ways to optimize spending without compromising on quality or team morale.",
        "Cost management is part of being a caring leader. 🌸 Are there areas where you can reduce expenses while still supporting your team and maintaining excellent service?",
        "It's wise to watch your expenses, dear! 💖 Remember, some investments in your team and culture pay dividends in ways that aren't immediately measurable. Balance is key."
      ],
      growth: [
        "Growth is wonderful when it feels authentic and sustainable! 🌟 How are you ensuring that expansion doesn't come at the cost of your values or team culture?",
        "I'm so proud of your growth mindset! 💕 Remember that the best growth happens when everyone feels supported and valued. How is your team handling the changes?",
        "Growing a business is like nurturing a garden - it takes patience and care. 🌸 What steps are you taking to ensure growth doesn't disrupt the foundation you've built?"
      ],
      general: [
        "That's such a thoughtful question! 💖 It shows you really care about doing things right. Let's explore this together and find a solution that feels good for everyone involved.",
        "I appreciate you sharing this with me, dear. 🌟 Business decisions can be challenging, but remember that your intuition and values are just as important as the numbers.",
        "You're asking all the right questions! 💕 It's clear you want to succeed while also being mindful of the impact on others. That's the mark of a truly great leader."
      ]
    };

    if (hasRevenue) return responses.revenue[Math.floor(Math.random() * responses.revenue.length)];
    if (hasCosts) return responses.costs[Math.floor(Math.random() * responses.costs.length)];
    if (hasGrowth) return responses.growth[Math.floor(Math.random() * responses.growth.length)];
    
    return responses.general[Math.floor(Math.random() * responses.general.length)];
  }

  async generateResponse(
    assistantId: string, 
    userMessage: string, 
    conversationHistory: ChatMessage[] = []
  ): Promise<string> {
    // Simulate API delay for realism
    await new Promise(resolve => setTimeout(resolve, 1200 + Math.random() * 800));

    const keywords = this.extractKeywords(userMessage);
    
    // Update conversation memory
    const memory = this.conversationMemory.get(assistantId) || [];
    memory.push(...keywords);
    if (memory.length > 20) memory.splice(0, memory.length - 20); // Keep last 20 keywords
    this.conversationMemory.set(assistantId, memory);

    const response = this.generateContextualResponse(assistantId, userMessage, keywords, conversationHistory);
    
    return response;
  }

  getAssistantInfo(assistantId: string) {
    return ASSISTANT_PERSONAS[assistantId];
  }

  getAllAssistants() {
    return Object.values(ASSISTANT_PERSONAS);
  }
}

export const enhancedAIService = new EnhancedAIService();
export type { ChatMessage, Assistant };