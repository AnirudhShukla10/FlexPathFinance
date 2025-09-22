import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "./button";
import { cn } from "@/lib/utils";
import { 
  Home, 
  Calculator, 
  BarChart3, 
  CreditCard, 
  Users, 
  Info,
  Menu,
  X
} from "lucide-react";

const navigationItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Input", href: "/input", icon: Calculator },
  { name: "Simulation", href: "/simulation", icon: BarChart3 },
  { name: "Pricing", href: "/pricing", icon: CreditCard },
  { name: "Assistants", href: "/assistants", icon: Users },
  { name: "About", href: "/about", icon: Info },
];

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold gradient-text">
              FLEXPATH FINANCE
            </Link>
            
            <div className="flex items-center space-x-1">
              {navigationItems.map((item) => (
                <Button
                  key={item.name}
                  variant={location.pathname === item.href ? "default" : "ghost"}
                  size="sm"
                  className={cn(
                    "relative",
                    location.pathname === item.href && "glow-primary"
                  )}
                  asChild
                >
                  <Link to={item.href} className="flex items-center space-x-2">
                    <item.icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Button */}
      <div className="md:hidden fixed top-4 right-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsOpen(!isOpen)}
          className="bg-background/80 backdrop-blur-lg"
        >
          {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-background/95 backdrop-blur-lg">
          <div className="flex flex-col items-center justify-center h-full space-y-6">
            <Link to="/" className="text-3xl font-bold gradient-text mb-8">
              CFO Helper
            </Link>
            
            {navigationItems.map((item) => (
              <Button
                key={item.name}
                variant={location.pathname === item.href ? "default" : "ghost"}
                size="lg"
                className={cn(
                  "w-48",
                  location.pathname === item.href && "glow-primary"
                )}
                asChild
                onClick={() => setIsOpen(false)}
              >
                <Link to={item.href} className="flex items-center space-x-3">
                  <item.icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </Link>
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Spacer for fixed navigation */}
      <div className="h-20 md:h-16" />
    </>
  );
};