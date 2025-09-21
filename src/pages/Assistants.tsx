import { useState } from "react";
import { openAIService, type ChatMessage } from "@/lib/openai-service";
import { Navigation } from "@/components/ui/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Send, MessageSquare, Zap, TrendingUp, Heart } from "lucide-react";
import { motion } from "framer-motion";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
}

interface Assistant {
  id: string;
  name: string;
  emoji: string;
  personality: string;
  description: string;
  color: string;
  expertise: string[];
}

const assistants: Assistant[] = [
  {
    id: "tech-bro",
    name: "Alex Tech",
    emoji: "🧑‍💻",
    personality: "Technical & Energetic",
    description: "The tech-savvy hustler who's all about scaling, optimization, and growth hacking your way to success!",
    color: "chart-1",
    expertise: ["Scalability", "Tech Solutions", "Growth Hacking", "Automation", "Performance"]
  },
  {
    id: "financial-boss",
    name: "Margaret Stone",
    emoji: "💼",
    personality: "Strict & Number-Focused",
    description: "The no-nonsense financial expert who cuts through the fluff and focuses on what really matters: the numbers.",
    color: "chart-2",
    expertise: ["Financial Analysis", "Risk Management", "Cost Control", "ROI Optimization", "Budget Planning"]
  },
  {
    id: "sweet-lady",
    name: "Sofia Heart",
    emoji: "🌸",
    personality: "Empathetic & Advisory",
    description: "The caring advisor who understands the human side of business and helps you make balanced decisions.",
    color: "chart-3",
    expertise: ["Strategic Planning", "Team Management", "Work-Life Balance", "Sustainable Growth", "Leadership"]
  }
];

export default function Assistants() {
  const [activeAssistant, setActiveAssistant] = useState<Assistant>(assistants[0]);
  const [messages, setMessages] = useState<Record<string, Message[]>>({
    "tech-bro": [
      {
        id: "1",
        text: "Hey there! 🚀 Ready to optimize your financial game? Let's talk growth metrics, scaling strategies, and how to 10x your revenue! What's your biggest challenge right now?",
        sender: "assistant",
        timestamp: new Date()
      }
    ],
    "financial-boss": [
      {
        id: "1",
        text: "Good day. I'm here to analyze your financial data with precision. No sugar-coating, just facts and actionable insights. Show me your numbers, and I'll tell you exactly where you stand and what needs to be done.",
        sender: "assistant",
        timestamp: new Date()
      }
    ],
    "sweet-lady": [
      {
        id: "1",
        text: "Hello, dear! 💕 I'm so glad you're here. Managing finances can be overwhelming, but remember - every successful business started somewhere. Let's work together to find solutions that work for both your business and your peace of mind. How are you feeling about your current situation?",
        sender: "assistant",
        timestamp: new Date()
      }
    ]
  });
  const [currentMessage, setCurrentMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  const generateResponse = async (message: string, assistant: Assistant): Promise<string> => {
    try {
      // Convert current conversation to ChatMessage format for context
      const conversationHistory: ChatMessage[] = (messages[assistant.id] || [])
        .slice(-6) // Last 6 messages for context (3 exchanges)
        .map(msg => ({
          role: msg.sender === 'user' ? 'user' : 'assistant',
          content: msg.text
        }));

      // Get response from OpenAI with conversation context
      const response = await openAIService.generateResponse(
        assistant.id,
        message,
        conversationHistory
      );

      return response;
    } catch (error) {
      console.error('Error generating AI response:', error);
      
      // Enhanced fallback responses that match personality
      const fallbacks = {
        "tech-bro": "Yo! 🤖 My AI brain is having some connectivity issues right now, but I'm still pumped to help you scale! The key is always thinking about optimization and growth metrics. Try asking again in a sec!",
        "financial-boss": "I'm experiencing technical difficulties with my analysis systems. However, I can tell you that sound financial planning requires precise data and disciplined execution. Please try your question again for detailed guidance.",
        "sweet-lady": "Oh dear, I'm having some technical troubles connecting to my AI systems right now 💕 But don't worry - the most important thing is to stay focused on your goals while being kind to yourself. Please try asking again!"
      };
      
      return fallbacks[assistant.id] || "I'm experiencing technical difficulties. Please try again.";
    }
  };

  const sendMessage = async () => {
    if (!currentMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: currentMessage,
      sender: 'user',
      timestamp: new Date()
    };

    // Add user message
    setMessages(prev => ({
      ...prev,
      [activeAssistant.id]: [...(prev[activeAssistant.id] || []), userMessage]
    }));

    setCurrentMessage("");
    setIsTyping(true);

    // Generate and add assistant response
    try {
      setIsConnecting(true);
      const response = await generateResponse(currentMessage, activeAssistant);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'assistant',
        timestamp: new Date()
      };

      setTimeout(() => {
        setMessages(prev => ({
          ...prev,
          [activeAssistant.id]: [...(prev[activeAssistant.id] || []), assistantMessage]
        }));
        setIsTyping(false);
        setIsConnecting(false);
      }, 800);
    } catch (error) {
      console.error('Error in sendMessage:', error);
      setIsTyping(false);
      setIsConnecting(false);
      
      // Add error message to chat
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I'm having trouble connecting right now. Please try again in a moment.",
        sender: 'assistant',
        timestamp: new Date()
      };
      
      setMessages(prev => ({
        ...prev,
        [activeAssistant.id]: [...(prev[activeAssistant.id] || []), errorMessage]
      }));
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const switchAssistant = (assistant: Assistant) => {
    setActiveAssistant(assistant);
    // Initialize conversation if it doesn't exist
    if (!messages[assistant.id]) {
      setMessages(prev => ({
        ...prev,
        [assistant.id]: [
          {
            id: "1",
            text: assistant.id === "tech-bro" 
              ? "Hey there! 🚀 Ready to optimize your financial game? Let's talk growth metrics, scaling strategies, and how to 10x your revenue! What's your biggest challenge right now?"
              : assistant.id === "financial-boss"
              ? "Good day. I'm here to analyze your financial data with precision. No sugar-coating, just facts and actionable insights. Show me your numbers, and I'll tell you exactly where you stand and what needs to be done."
              : "Hello, dear! 💕 I'm so glad you're here. Managing finances can be overwhelming, but remember - every successful business started somewhere. Let's work together to find solutions that work for both your business and your peace of mind. How are you feeling about your current situation?",
            sender: "assistant",
            timestamp: new Date()
          }
        ]
      }));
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
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            AI Financial Assistants
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get personalized financial advice from three unique AI personalities, each with their own expertise and approach
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {/* Assistant Selection Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <Card className="financial-card">
              <CardHeader>
                <CardTitle className="text-lg">Choose Your Advisor</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {assistants.map((assistant) => (
                  <motion.div
                    key={assistant.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      variant={activeAssistant.id === assistant.id ? "financial" : "outline"}
                      className="w-full p-4 h-auto flex flex-col items-start space-y-2"
                      onClick={() => switchAssistant(assistant)}
                    >
                      <div className="flex items-center space-x-2 w-full">
                        <span className="text-2xl">{assistant.emoji}</span>
                        <div className="text-left flex-1">
                          <div className="font-semibold">{assistant.name}</div>
                          <div className="text-xs opacity-75">{assistant.personality}</div>
                        </div>
                      </div>
                      <div className="text-xs text-left opacity-75 line-clamp-2">
                        {assistant.description}
                      </div>
                      <div className="flex flex-wrap gap-1 w-full">
                        {assistant.expertise.slice(0, 2).map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </Button>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Chat Interface */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <Card className="financial-card h-[600px] flex flex-col">
              {/* Chat Header */}
              <CardHeader className="border-b border-border">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="text-2xl">
                      {activeAssistant.emoji}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <CardTitle className="flex items-center space-x-2">
                      <span>{activeAssistant.name}</span>
                      <Badge variant="outline">{activeAssistant.personality}</Badge>
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {activeAssistant.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {activeAssistant.expertise.slice(0, 3).map((skill) => (
                      <Badge key={skill} className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardHeader>

              {/* Chat Messages */}
              <CardContent className="flex-1 p-0">
                <ScrollArea className="h-full p-6">
                  <div className="space-y-4">
                    {(messages[activeAssistant.id] || []).map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`flex items-start space-x-2 max-w-[80%] ${
                          message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                        }`}>
                          <Avatar className="h-8 w-8 flex-shrink-0">
                            <AvatarFallback className="text-sm">
                              {message.sender === 'user' ? '👤' : activeAssistant.emoji}
                            </AvatarFallback>
                          </Avatar>
                          <div
                            className={`p-3 rounded-lg ${
                              message.sender === 'user'
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-muted'
                            }`}
                          >
                            <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                            <p className="text-xs opacity-70 mt-1">
                              {message.timestamp.toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                    
                    {(isTyping || isConnecting) && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex justify-start"
                      >
                        <div className="flex items-start space-x-2">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="text-sm">
                              {activeAssistant.emoji}
                            </AvatarFallback>
                          </Avatar>
                          <div className="bg-muted p-3 rounded-lg">
                            <div className="flex items-center space-x-2">
                              <div className="flex space-x-1">
                                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                              </div>
                              {isConnecting && (
                                <span className="text-xs text-muted-foreground">
                                  OpenAI thinking...
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>

              {/* Chat Input */}
              <div className="border-t border-border p-4">
                <div className="flex space-x-2">
                  <Input
                    placeholder={`Ask ${activeAssistant.name} anything about your finances...`}
                    value={currentMessage}
                    onChange={(e) => setCurrentMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    disabled={isTyping}
                    className="flex-1"
                  />
                  <Button 
                    onClick={sendMessage} 
                    disabled={!currentMessage.trim() || isTyping || isConnecting}
                    variant="financial"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Press Enter to send • {isConnecting ? 'OpenAI is thinking...' : `Powered by OpenAI GPT-4 • ${openAIService.isConfigured() ? 'Connected' : 'Not configured'}`}
                </p>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Assistant Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12"
        >
          <Card className="financial-card">
            <CardHeader>
              <CardTitle className="text-center">Why Choose AI Financial Assistants?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <Zap className="h-12 w-12 text-chart-1 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Instant Responses</h3>
                  <p className="text-muted-foreground">Get immediate answers to your financial questions, 24/7 availability</p>
                </div>
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 text-chart-2 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Expert Knowledge</h3>
                  <p className="text-muted-foreground">Each assistant specializes in different aspects of financial management</p>
                </div>
                <div className="text-center">
                  <Heart className="h-12 w-12 text-chart-3 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Personalized Advice</h3>
                  <p className="text-muted-foreground">Get advice tailored to your unique situation and business goals</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}