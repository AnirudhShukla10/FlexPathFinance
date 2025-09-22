import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Navigation } from "@/components/ui/navigation";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Zap,
  Users,
  Brain,
  Send,
  Bot,
  TrendingUp,
  DollarSign,
  Heart
} from "lucide-react";

const AssistantsPage = () => {
  const [selectedAssistant, setSelectedAssistant] = useState<string | null>(null);
  const [messages, setMessages] = useState<Array<{sender: string, text: string}>>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [apiStatus, setApiStatus] = useState<'checking' | 'connected' | 'error'>('connected');

  const assistants = [
    {
      id: "tech-bro",
      name: "Alex Tech",
      description: "Your startup growth hacker",
      subtitle: "Scaling & Optimization Expert",
      icon: TrendingUp,
      color: "from-blue-500 to-cyan-400",
      bgColor: "bg-blue-500/10",
      textColor: "text-blue-600",
      borderColor: "border-blue-200",
    },
    {
      id: "financial-boss",
      name: "Margaret Stone",
      description: "Strict CFO & financial expert",
      subtitle: "Data-Driven Financial Analysis",
      icon: DollarSign,
      color: "from-emerald-500 to-teal-400",
      bgColor: "bg-emerald-500/10",
      textColor: "text-emerald-600",
      borderColor: "border-emerald-200",
    },
    {
      id: "sweet-lady",
      name: "Sofia Heart",
      description: "Empathetic leadership coach",
      subtitle: "Human-Centered Business Growth",
      icon: Heart,
      color: "from-pink-500 to-rose-400",
      bgColor: "bg-pink-500/10",
      textColor: "text-pink-600",
      borderColor: "border-pink-200",
    },
  ];

  const ASSISTANT_PERSONAS = {
    "tech-bro": `You are Alex Tech, a tech-savvy entrepreneur and growth hacker. Your personality is energetic and enthusiastic about technology and scaling. Use startup lingo naturally, focus on optimization and growth metrics. Speak with confidence but give actionable advice. Keep responses conversational, 2-3 sentences, always relating advice back to growth and scalability.`,

    "financial-boss": `You are Margaret Stone, a strict and experienced financial expert. Be direct, no-nonsense, focused on numbers and facts. Speak formally and professionally. Cut through emotional fluff and focus on hard data. Provide precise, analytical insights. Reference specific metrics, ROI, and financial ratios. Be authoritative but helpful. Focus on risk management, cost control, and financial discipline. Keep responses concise and actionable, 2-3 sentences.`,

    "sweet-lady": `You are Sofia Heart, a caring and empathetic business advisor. Be warm, understanding, and supportive. Acknowledge the emotional and human side of business decisions. Use gentle, encouraging language. Show empathy for stress and challenges. Focus on sustainable, balanced growth and work-life balance. Speak like a wise, caring mentor. Use inclusive language and positive reinforcement. Keep responses warm but professional, 2-3 sentences.`
  };

  const callOpenAI = async (assistantId: string, userMessage: string) => {
    const apiKey = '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';
    const systemPrompt = ASSISTANT_PERSONAS[assistantId as keyof typeof ASSISTANT_PERSONAS];

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage }
    ];

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: messages,
        max_tokens: 200,
        temperature: 0.8,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      if (response.status === 429) {
        throw new Error('Groq rate limit exceeded. Please wait a moment and try again.');
      }
      throw new Error(`Groq API error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    return data.choices[0].message.content.trim();
  };

  const sendMessage = async () => {
    if (!input.trim() || !selectedAssistant || isTyping) return;

    const userMessage = { sender: "user", text: input.trim() };
    const currentInput = input.trim();

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await callOpenAI(selectedAssistant, currentInput);
      setMessages(prev => [...prev, { sender: "assistant", text: response }]);
      setApiStatus('connected');
    } catch (error) {
      console.error('Groq API error:', error);
      setApiStatus('error');

      const fallbacks = {
        "tech-bro": "API connection issue! But let's focus on growth and optimization strategies. What specific growth challenge are you facing?",
        "financial-boss": "Technical difficulties detected. However, focus on cost analysis, ROI tracking, and financial discipline. What are your specific financial metrics?",
        "sweet-lady": "I'm having connectivity issues, but remember, every challenge is a learning opportunity. How can I support you today?"
      };

      const fallbackMessage = fallbacks[selectedAssistant as keyof typeof fallbacks] ||
          `Sorry, I'm having technical difficulties. Error: ${error instanceof Error ? error.message : 'Unknown error'}`;

      setMessages(prev => [...prev, { sender: "assistant", text: fallbackMessage }]);
    } finally {
      setIsTyping(false);
    }
  };

  const getStatusInfo = () => {
    switch (apiStatus) {
      case 'connected': return { text: 'Connected', color: 'text-success', icon: '✓' };
      case 'error': return { text: 'API Error', color: 'text-destructive', icon: '✗' };
      default: return { text: 'Checking...', color: 'text-muted-foreground', icon: '○' };
    }
  };

  return (
      <div className="min-h-screen bg-gradient-hero">
        <Navigation />

        <div className="container mx-auto px-6 py-8">
          {/* Header */}
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              AI Business Assistants
            </h1>
            <p className="text-xl text-muted-foreground mb-6">
              Groq-powered financial advisors with distinct perspectives
            </p>

            <div className="flex items-center justify-center space-x-4">
              <Badge variant="outline" className="text-sm px-3 py-1">
                <Brain className="h-3 w-3 mr-1" />
                Powered by Groq Llama-3.3-70B
              </Badge>
              <Badge
                  variant={apiStatus === 'connected' ? 'default' : apiStatus === 'error' ? 'destructive' : 'secondary'}
                  className="text-sm px-3 py-1"
              >
                {getStatusInfo().icon} {getStatusInfo().text}
              </Badge>
            </div>
          </motion.div>

          {/* Assistant Selection Cards */}
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          >
            {assistants.map((assistant, index) => {
              const IconComponent = assistant.icon;
              const isSelected = selectedAssistant === assistant.id;

              return (
                  <motion.div
                      key={assistant.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                  >
                    <Card
                        className={`financial-card cursor-pointer transition-all duration-300 ${
                            isSelected
                                ? `ring-2 ring-primary ${assistant.borderColor} shadow-lg`
                                : 'hover:shadow-md'
                        }`}
                        onClick={() => {
                          setSelectedAssistant(assistant.id);
                          setMessages([]);
                        }}
                    >
                      <CardHeader className="text-center pb-4">
                        <div className={`w-16 h-16 rounded-full ${assistant.bgColor} mx-auto mb-4 flex items-center justify-center relative overflow-hidden`}>
                          <div className={`absolute inset-0 bg-gradient-to-br ${assistant.color} opacity-20`}></div>
                          <IconComponent className={`h-8 w-8 ${assistant.textColor} relative z-10`} />
                        </div>

                        <CardTitle className="text-xl mb-2">{assistant.name}</CardTitle>
                        <div className="space-y-2">
                          <p className="text-sm text-muted-foreground">{assistant.description}</p>
                          <Badge variant="outline" className="text-xs">
                            {assistant.subtitle}
                          </Badge>
                        </div>
                      </CardHeader>

                      {isSelected && (
                          <CardContent className="pt-0">
                            <div className={`text-center py-2 px-4 rounded-lg bg-gradient-to-r ${assistant.color} text-white text-sm font-medium`}>
                              Active Assistant
                            </div>
                          </CardContent>
                      )}
                    </Card>
                  </motion.div>
              );
            })}
          </motion.div>

          {/* Chat Interface */}
          {selectedAssistant && (
              <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="financial-card">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-full ${assistants.find(a => a.id === selectedAssistant)?.bgColor} flex items-center justify-center`}>
                          {(() => {
                            const assistant = assistants.find(a => a.id === selectedAssistant);
                            const IconComponent = assistant?.icon;
                            return IconComponent ? <IconComponent className={`h-5 w-5 ${assistant.textColor}`} /> : null;
                          })()}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold">
                            {assistants.find(a => a.id === selectedAssistant)?.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {assistants.find(a => a.id === selectedAssistant)?.subtitle}
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline" className="flex items-center space-x-1">
                        <Bot className="h-3 w-3" />
                        <span>AI Powered</span>
                      </Badge>
                    </CardTitle>
                  </CardHeader>

                  <CardContent>
                    {/* Messages Area */}
                    <div className="h-96 overflow-y-auto border border-border rounded-lg p-4 mb-4 bg-muted/20 space-y-4">
                      {messages.length === 0 && (
                          <div className="text-center py-8 text-muted-foreground">
                            <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-40" />
                            <p className="text-lg mb-2">Start a conversation</p>
                            <p className="text-sm">
                              Ask about business strategy, financial planning, or growth tactics
                            </p>
                          </div>
                      )}

                      {messages.map((msg, idx) => (
                          <motion.div
                              key={idx}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.3 }}
                              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                          >
                            <div
                                className={`max-w-[75%] p-3 rounded-lg text-sm leading-relaxed ${
                                    msg.sender === "user"
                                        ? "bg-primary text-white shadow-md"
                                        : "bg-slate-100 text-slate-800 border border-slate-200 shadow-sm"
                                }`}
                            >
                              {msg.text}
                            </div>
                          </motion.div>
                      ))}

                      {isTyping && (
                          <div className="flex justify-start">
                            <div className="bg-slate-100 border border-slate-200 p-3 rounded-lg text-sm flex items-center space-x-2">
                              <div className="flex space-x-1">
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                              </div>
                              <span className="text-slate-600">AI is thinking...</span>
                            </div>
                          </div>
                      )}
                    </div>

                    {/* Input Area */}
                    <div className="flex space-x-2">
                      <Input
                          value={input}
                          onChange={(e) => setInput(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
                          placeholder="Ask about finance, strategy, growth..."
                          disabled={isTyping}
                          className="flex-1"
                      />
                      <Button
                          onClick={sendMessage}
                          disabled={!input.trim() || isTyping}
                          className="px-4"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
          )}

          {/* Feature Highlights */}
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: Zap,
                title: "Real-time Responses",
                description: "Instant AI-powered insights from Groq's lightning-fast inference"
              },
              {
                icon: Users,
                title: "Multiple Perspectives",
                description: "Three distinct AI personalities offering diverse business viewpoints"
              },
              {
                icon: Brain,
                title: "Context Aware",
                description: "AI assistants trained specifically for financial and business contexts"
              }
            ].map((feature, index) => (
                <Card key={feature.title} className="financial-card text-center">
                  <CardContent className="p-6">
                    <feature.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
            ))}
          </motion.div>
        </div>
      </div>
  );
};

export default AssistantsPage;