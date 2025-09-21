import { useState } from "react";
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

  const generateResponse = async (message: string, assistant: Assistant): Promise<string> => {
    // Simulate AI response based on personality
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate thinking time

    const responses: Record<string, string[]> = {
      "tech-bro": [
        `Dude, that's a solid question! 🔥 Here's the thing - we need to optimize your ${message.toLowerCase().includes('cost') ? 'cost structure' : 'revenue streams'}. Have you considered implementing automation? It's a game-changer for scalability!`,
        `Yo! 💪 That's exactly the kind of thinking that separates winners from wannabes! Let me break this down for you with some serious data-driven insights...`,
        `Boom! 🚀 I love where your head's at! This is totally doable with the right tech stack and growth strategy. Let's hack this problem together!`
      ],
      "financial-boss": [
        `Based on the financial metrics I've analyzed, here's my assessment: ${message.toLowerCase().includes('profit') ? 'Your profit margins need immediate attention' : 'This requires careful cost-benefit analysis'}. Let me give you the hard numbers.`,
        `I'll be direct with you - this situation requires decisive action. The data shows clear patterns that we cannot ignore. Here's what the numbers tell us...`,
        `Your question indicates you understand the importance of financial discipline. Good. Now, let's examine the actual performance indicators and develop a concrete action plan.`
      ],
      "sweet-lady": [
        `Oh, I completely understand your concern, honey! 💕 It's natural to feel this way when dealing with complex financial decisions. Let's take a step back and look at this holistically...`,
        `You're asking such thoughtful questions! 🌟 That shows you really care about doing the right thing for your business. Let me share some gentle guidance that might help...`,
        `I'm so proud of you for thinking through this carefully! 💖 Managing finances is challenging, but you're on the right track. Here's what I would suggest...`
      ]
    };

    const assistantResponses = responses[assistant.id] || responses["tech-bro"];
    return assistantResponses[Math.floor(Math.random() * assistantResponses.length)];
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
      }, 500);
    } catch (error) {
      setIsTyping(false);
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
                    
                    {isTyping && (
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
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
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
                    disabled={!currentMessage.trim() || isTyping}
                    variant="financial"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Press Enter to send • Each assistant has a unique personality and expertise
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