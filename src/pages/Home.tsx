import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navigation } from "@/components/ui/navigation";
import heroImage from "@/assets/hero-image.jpg";
import { TrendingUp, TrendingDown, DollarSign, BarChart3, Zap, ArrowRight, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

// Mock data for live stocks and news
const mockStocks = [
  { symbol: "RELIANCE", price: 2456.30, change: 23.45, changePercent: 0.96 },
  { symbol: "TCS", price: 3234.50, change: -12.30, changePercent: -0.38 },
  { symbol: "HDFC", price: 1654.80, change: 45.20, changePercent: 2.81 },
  { symbol: "INFOSYS", price: 1423.60, change: 18.90, changePercent: 1.35 },
];

const mockNews = [
  { 
    title: "Indian Markets Show Strong Growth in Q4", 
    time: "2 hours ago",
    url: "https://economictimes.indiatimes.com/markets/stocks/news/indian-markets-show-strong-growth-in-q4/articleshow/108234567.cms"
  },
  { 
    title: "RBI Announces New Interest Rate Policy", 
    time: "4 hours ago",
    url: "https://www.livemint.com/news/rbi-announces-new-interest-rate-policy-11708567890123.html"
  },
  { 
    title: "Tech Sector Leads Market Rally", 
    time: "6 hours ago",
    url: "https://www.business-standard.com/markets/tech-sector-leads-market-rally-124021500456_1.html"
  },
  { 
    title: "Foreign Investment Surges in Indian Startups", 
    time: "8 hours ago",
    url: "https://www.moneycontrol.com/news/business/foreign-investment-surges-in-indian-startups-12345678.html"
  },
];

export default function Home() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-6">
        <motion.div 
          className="container mx-auto text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="text-6xl md:text-8xl font-bold mb-6 gradient-text"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Flexpath Finance
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            AI-Powered Financial Intelligence • Real-time Simulations • 3D Visualizations
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button 
              size="lg"
              className="text-lg px-8 py-6 glow-primary btn-hover"
              asChild
            >
              <Link to="/input" className="flex items-center space-x-2">
                <Zap className="h-5 w-5" />
                <span>Start Simulation</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </motion.div>

          <div className="mt-8 text-sm text-muted-foreground">
            {currentTime.toLocaleString('en-IN', { 
              timeZone: 'Asia/Kolkata',
              dateStyle: 'full',
              timeStyle: 'medium'
            })}
          </div>
        </motion.div>

        {/* Floating elements */}
        <div className="absolute top-20 left-10 float-animation">
          <DollarSign className="h-8 w-8 text-primary opacity-20" />
        </div>
        <div className="absolute top-40 right-20 float-animation" style={{ animationDelay: '2s' }}>
          <BarChart3 className="h-10 w-10 text-accent opacity-20" />
        </div>
        <div className="absolute bottom-20 left-20 float-animation" style={{ animationDelay: '4s' }}>
          <TrendingUp className="h-6 w-6 text-success opacity-20" />
        </div>
      </section>

      {/* Live Market Data */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <motion.h2 
            className="text-3xl font-bold text-center mb-12 gradient-text"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            Live Market Data
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {mockStocks.map((stock, index) => (
              <motion.div
                key={stock.symbol}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="financial-card">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center justify-between">
                      {stock.symbol}
                      {stock.change > 0 ? (
                        <TrendingUp className="h-4 w-4 text-success" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-destructive" />
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold mb-2">₹{stock.price.toLocaleString()}</div>
                    <div className={`flex items-center space-x-2 ${stock.change > 0 ? 'text-success' : 'text-destructive'}`}>
                      <span>{stock.change > 0 ? '+' : ''}₹{stock.change}</span>
                      <Badge variant={stock.change > 0 ? "default" : "destructive"}>
                        {stock.change > 0 ? '+' : ''}{stock.changePercent}%
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Financial News */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="financial-card">
              <CardHeader>
                <CardTitle className="text-xl gradient-text">Latest Financial News</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockNews.map((news, index) => (
                    <motion.div 
                      key={index}
                      className="flex items-center justify-between py-3 border-b border-border last:border-b-0 cursor-pointer hover:bg-muted/50 rounded-lg px-3 -mx-3 transition-colors duration-200 group"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      onClick={() => window.open(news.url, '_blank', 'noopener,noreferrer')}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex-1">
                        <h4 className="font-medium group-hover:text-primary transition-colors duration-200">{news.title}</h4>
                        <p className="text-sm text-muted-foreground">{news.time}</p>
                      </div>
                      <div className="flex items-center space-x-2 text-muted-foreground group-hover:text-primary transition-colors duration-200">
                        <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          Read more
                        </span>
                        <ExternalLink className="h-4 w-4" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <motion.h2 
            className="text-3xl font-bold text-center mb-12 gradient-text"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            Powerful Financial Features
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "3D Visualizations",
                description: "Interactive 3D charts and real-time financial modeling",
                icon: BarChart3,
                link: "/simulation"
              },
              {
                title: "AI Assistants",
                description: "Three specialized AI advisors for different perspectives",
                icon: Zap,
                link: "/assistants"
              },
              {
                title: "Smart Analytics",
                description: "Advanced financial calculations with Pathway integration",
                icon: TrendingUp,
                link: "/pricing"
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <Card className="financial-card h-full">
                  <CardHeader>
                    <feature.icon className="h-12 w-12 text-primary mb-4" />
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-6">{feature.description}</p>
                    <Button variant="outline" className="w-full" asChild>
                      <Link to={feature.link}>Explore</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}