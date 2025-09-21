import { Navigation } from "@/components/ui/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Code, 
  Database, 
  Brain, 
  Zap, 
  BarChart3, 
  CreditCard,
  Globe,
  Github,
  ExternalLink,
  Users,
  Trophy,
  Sparkles
} from "lucide-react";
import { motion } from "framer-motion";

const techStack = [
  { name: "React + TypeScript", description: "Modern frontend framework with type safety", icon: Code },
  { name: "Three.js", description: "3D visualizations and interactive charts", icon: BarChart3 },
  { name: "Pathway", description: "Real-time financial calculations and modeling", icon: Database },
  { name: "OpenAI API", description: "Powering our intelligent AI assistants", icon: Brain },
  { name: "Flexprice", description: "Flexible billing and usage tracking", icon: CreditCard },
  { name: "Anime.js", description: "Smooth animations and transitions", icon: Sparkles },
];

const apiIntegrations = [
  { name: "Finhub API", description: "Live stock market data", endpoint: "d37bkthr01qskrefgho0d37bkthr01qskrefghog" },
  { name: "MarketAux API", description: "Financial news feed", endpoint: "HgiODqTnRZ02U7z1WMMJ4U9R8TvH3T1lg1jrBGOc" },
  { name: "OpenAI API", description: "AI assistant conversations", endpoint: "sk-proj-vpBG7AH7C..." },
  { name: "AIML API", description: "Advanced AI capabilities", endpoint: "c638b794d0cf48e2..." },
  { name: "Stripe", description: "Payment processing", endpoint: "sk_test_51S9flnPN..." },
];

const teamMembers = [
  { name: "Alex Rodriguez", role: "Full Stack Developer", expertise: "React, Three.js, Backend APIs" },
  { name: "Sarah Chen", role: "AI/ML Engineer", expertise: "OpenAI Integration, Financial Models" },
  { name: "Michael Kumar", role: "3D Graphics Specialist", expertise: "Three.js, Data Visualization" },
  { name: "Emily Watson", role: "UX Designer", expertise: "Financial UX, Interactive Design" },
];

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navigation />
      
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            About CFO Helper
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Built by DeepFriedLearning team for HackWithHyderabad Hackathon
          </p>
        </motion.div>

        {/* Team Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <Card className="financial-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-primary" />
                <span>Team DeepFriedLearning</span>
                <Badge className="ml-2">HackWithHyderabad 2024</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {teamMembers.map((member, index) => (
                  <motion.div
                    key={member.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    className="text-center"
                  >
                    <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <h3 className="font-semibold">{member.name}</h3>
                    <p className="text-sm text-primary mb-2">{member.role}</p>
                    <p className="text-xs text-muted-foreground">{member.expertise}</p>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-8 text-center">
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <Trophy className="h-5 w-5 text-primary" />
                  <span className="font-semibold">Built for HackWithHyderabad</span>
                </div>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  This comprehensive CFO Helper application was developed during the HackWithHyderabad hackathon, 
                  showcasing advanced 3D visualizations, AI integration, and real-time financial modeling capabilities.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <Card className="financial-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Code className="h-5 w-5 text-primary" />
                <span>Technology Stack</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {techStack.map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    className="p-4 bg-muted/20 rounded-lg border border-border hover:border-primary/50 transition-colors"
                  >
                    <div className="flex items-center space-x-3 mb-3">
                      <tech.icon className="h-6 w-6 text-primary" />
                      <h3 className="font-semibold">{tech.name}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">{tech.description}</p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* API Integrations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <Card className="financial-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Globe className="h-5 w-5 text-primary" />
                <span>API Integrations</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {apiIntegrations.map((api, index) => (
                  <motion.div
                    key={api.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    className="flex items-center justify-between p-4 bg-muted/20 rounded-lg border border-border"
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold flex items-center space-x-2">
                        <Zap className="h-4 w-4 text-chart-1" />
                        <span>{api.name}</span>
                      </h3>
                      <p className="text-sm text-muted-foreground">{api.description}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="font-mono text-xs">
                        {api.endpoint}
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Features Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <Card className="financial-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <span>Key Features</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4">🎯 Core Functionality</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>Real-time financial simulations with interactive sliders</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>3D interactive charts using Three.js and React Three Fiber</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>Comprehensive PDF report generation</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>Live stock market data integration</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>Financial news feed with real-time updates</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4">🤖 AI & Intelligence</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-chart-2 rounded-full"></div>
                      <span>Three AI assistants with unique personalities</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-chart-2 rounded-full"></div>
                      <span>Advanced financial calculations using Pathway</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-chart-2 rounded-full"></div>
                      <span>Intelligent recommendations and insights</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-chart-2 rounded-full"></div>
                      <span>Natural language conversation interface</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-chart-2 rounded-full"></div>
                      <span>Personalized financial guidance</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Architecture Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-12"
        >
          <Card className="financial-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Database className="h-5 w-5 text-primary" />
                <span>System Architecture</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="inline-block p-8 bg-muted/20 rounded-lg border border-border">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-chart-1 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Code className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="font-semibold mb-2">Frontend</h3>
                      <p className="text-sm text-muted-foreground">React + TypeScript<br />Three.js + Anime.js</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-chart-2 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Brain className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="font-semibold mb-2">AI Layer</h3>
                      <p className="text-sm text-muted-foreground">OpenAI API<br />AIML API</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-chart-3 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Database className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="font-semibold mb-2">Backend</h3>
                      <p className="text-sm text-muted-foreground">Pathway + Flask<br />Flexprice + Stripe</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Links and Resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Card className="financial-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <ExternalLink className="h-5 w-5 text-primary" />
                <span>Resources & Links</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-4">Project Information</h3>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <a href="https://hackwithhyderabad.com" target="_blank" rel="noopener noreferrer">
                        <Trophy className="h-4 w-4 mr-2" />
                        HackWithHyderabad Official Site
                      </a>
                    </Button>
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <a href="https://github.com/deepfriedlearning" target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        Team GitHub Organization
                      </a>
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-4">Technology Documentation</h3>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <a href="https://pathway.com" target="_blank" rel="noopener noreferrer">
                        <Database className="h-4 w-4 mr-2" />
                        Pathway Documentation
                      </a>
                    </Button>
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <a href="https://threejs.org" target="_blank" rel="noopener noreferrer">
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Three.js Documentation
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gradient-primary/10 rounded-lg border border-primary/20">
                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-2">Built with ❤️ by Team DeepFriedLearning</h3>
                  <p className="text-muted-foreground">
                    A comprehensive financial intelligence platform combining cutting-edge 3D visualizations, 
                    AI-powered insights, and real-time market data for modern CFOs and financial professionals.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}