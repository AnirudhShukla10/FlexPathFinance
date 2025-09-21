import { useState, useEffect } from "react";
import { Navigation } from "@/components/ui/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text, Cylinder } from "@react-three/drei";
import { CreditCard, TrendingUp, FileText, Calculator, Zap, IndianRupee } from "lucide-react";
import { motion } from "framer-motion";
import { useRef } from "react";
import * as THREE from "three";

// 3D Usage Meter Component
const UsageMeter = ({ usage, maxUsage }: { usage: number; maxUsage: number }) => {
  const meterRef = useRef<THREE.Group>(null);
  const percentage = Math.min(usage / maxUsage, 1);
  
  useFrame((state) => {
    if (meterRef.current) {
      meterRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group ref={meterRef}>
      {/* Base cylinder */}
      <Cylinder args={[1, 1, 0.2]} position={[0, -1, 0]}>
        <meshStandardMaterial color="#333333" />
      </Cylinder>
      
      {/* Usage cylinder */}
      <Cylinder 
        args={[0.9, 0.9, percentage * 2]} 
        position={[0, -1 + percentage, 0]}
      >
        <meshStandardMaterial 
          color={percentage > 0.8 ? "#FF6B6B" : percentage > 0.6 ? "#FFD93D" : "#6BCF7F"}
          emissive={percentage > 0.8 ? "#FF6B6B" : percentage > 0.6 ? "#FFD93D" : "#6BCF7F"}
          emissiveIntensity={0.2}
        />
      </Cylinder>

      {/* Labels */}
      <Text
        position={[0, 1.5, 0]}
        fontSize={0.3}
        color="#FFFFFF"
        anchorX="center"
        anchorY="middle"
      >
        {Math.round(percentage * 100)}%
      </Text>
      
      <Text
        position={[0, -2, 0]}
        fontSize={0.2}
        color="#AAAAAA"
        anchorX="center"
        anchorY="middle"
      >
        {usage} / {maxUsage}
      </Text>
    </group>
  );
};

export default function Pricing() {
  const [usageData, setUsageData] = useState({
    simulations: 0,
    reports: 0,
    totalCost: 0,
  });

  const [billingData] = useState({
    simulationCost: 50, // ₹50 per simulation
    reportCost: 100,    // ₹100 per report
    monthlyUsage: {
      simulations: 25,
      reports: 10,
    }
  });

  useEffect(() => {
    // Load usage data from session storage or API
    const loadUsageData = () => {
      try {
        const savedUsage = sessionStorage.getItem('usageData');
        if (savedUsage) {
          setUsageData(JSON.parse(savedUsage));
        }
      } catch (error) {
        console.error('Error loading usage data:', error);
        setUsageData({ simulations: 0, reports: 0, totalCost: 0 });
      }
    };

    loadUsageData();

    // Listen for storage changes from other tabs/components
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'usageData') {
        loadUsageData();
      }
    };

    // Listen for focus to refresh data when user comes back to tab
    const handleFocus = () => {
      loadUsageData();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('focus', handleFocus);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const calculateProjectedCost = () => {
    const simulationCost = billingData.monthlyUsage.simulations * billingData.simulationCost;
    const reportCost = billingData.monthlyUsage.reports * billingData.reportCost;
    return simulationCost + reportCost;
  };

  const pricingTiers = [
    {
      name: "Starter",
      price: 2500,
      features: [
        "Up to 10 simulations/month",
        "5 PDF reports/month",
        "Basic 3D visualizations",
        "Email support"
      ],
      popular: false,
    },
    {
      name: "Professional",
      price: 7500,
      features: [
        "Up to 50 simulations/month",
        "25 PDF reports/month",
        "Advanced 3D visualizations",
        "AI assistant access",
        "Priority support",
        "Custom scenarios"
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: 15000,
      features: [
        "Unlimited simulations",
        "Unlimited PDF reports",
        "All 3D visualizations",
        "Full AI assistant suite",
        "24/7 dedicated support",
        "Custom integrations",
        "Team collaboration"
      ],
      popular: false,
    }
  ];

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
            Pricing & Usage
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Transparent pricing with advanced 3D usage tracking powered by Flexprice
          </p>
        </motion.div>

        {/* Current Usage - 3D Meter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <Card className="financial-card">
            <CardHeader>
              <CardTitle className="text-center text-2xl gradient-text">Current Usage Meter</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* 3D Usage Visualization */}
                <div className="lg:col-span-2">
                  <div className="h-96 w-full chart-container">
                    <Canvas camera={{ position: [0, 2, 5], fov: 60 }}>
                      <ambientLight intensity={0.4} />
                      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                      <pointLight position={[-10, -10, -10]} intensity={0.5} />
                      
                      {/* Simulations meter */}
                      <group position={[-2, 0, 0]}>
                        <UsageMeter 
                          usage={usageData.simulations} 
                          maxUsage={billingData.monthlyUsage.simulations} 
                        />
                        <Text
                          position={[0, -2.5, 0]}
                          fontSize={0.2}
                          color="#FFD700"
                          anchorX="center"
                          anchorY="middle"
                        >
                          Simulations
                        </Text>
                      </group>

                      {/* Reports meter */}
                      <group position={[2, 0, 0]}>
                        <UsageMeter 
                          usage={usageData.reports} 
                          maxUsage={billingData.monthlyUsage.reports} 
                        />
                        <Text
                          position={[0, -2.5, 0]}
                          fontSize={0.2}
                          color="#4ECDC4"
                          anchorX="center"
                          anchorY="middle"
                        >
                          Reports
                        </Text>
                      </group>

                      <OrbitControls enableZoom={true} enablePan={false} />
                    </Canvas>
                  </div>
                </div>

                {/* Usage Statistics */}
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-lg font-semibold mb-4">This Month's Usage</h3>
                  </div>
                  
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Calculator className="h-5 w-5 text-chart-1" />
                        <span>Simulations</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{usageData.simulations} / {billingData.monthlyUsage.simulations}</div>
                        <div className="text-sm text-muted-foreground">
                          {formatCurrency(usageData.simulations * billingData.simulationCost)}
                        </div>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-5 w-5 text-chart-2" />
                        <span>PDF Reports</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{usageData.reports} / {billingData.monthlyUsage.reports}</div>
                        <div className="text-sm text-muted-foreground">
                          {formatCurrency(usageData.reports * billingData.reportCost)}
                        </div>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4 bg-primary/10 border-primary">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <IndianRupee className="h-5 w-5 text-primary" />
                        <span className="font-bold">Total Cost</span>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">
                          {formatCurrency(usageData.totalCost)}
                        </div>
                      </div>
                    </div>
                  </Card>

                  <div className="pt-4">
                    <div className="text-sm text-muted-foreground mb-2">Projected Monthly Cost:</div>
                    <div className="text-xl font-bold text-accent">
                      {formatCurrency(calculateProjectedCost())}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Pricing Tiers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold text-center mb-8 gradient-text">Choose Your Plan</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="relative"
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <Card className={`financial-card h-full ${tier.popular ? 'border-primary glow-primary' : ''}`}>
                  <CardHeader className="text-center">
                    <CardTitle className="text-2xl">{tier.name}</CardTitle>
                    <div className="text-4xl font-bold gradient-text">
                      {formatCurrency(tier.price)}
                    </div>
                    <div className="text-sm text-muted-foreground">per month</div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-8">
                      {tier.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      className="w-full" 
                      variant={tier.popular ? "financial" : "outline"}
                      size="lg"
                    >
                      {tier.popular ? "Get Started" : "Choose Plan"}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Usage Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card className="financial-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="h-5 w-5 text-primary" />
                <span>Pay-as-you-use Pricing</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Individual Pricing</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Calculator className="h-4 w-4 text-chart-1" />
                        <span>Per Simulation</span>
                      </div>
                      <span className="font-bold text-chart-1">{formatCurrency(billingData.simulationCost)}</span>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4 text-chart-2" />
                        <span>Per PDF Report</span>
                      </div>
                      <span className="font-bold text-chart-2">{formatCurrency(billingData.reportCost)}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4">Features Included</h3>
                  <ul className="space-y-2">
                    {[
                      "Real-time 3D financial visualizations",
                      "Advanced Pathway calculations",
                      "AI-powered insights and recommendations",
                      "Comprehensive PDF reporting",
                      "Live market data integration",
                      "Flexprice billing integration"
                    ].map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <Zap className="h-4 w-4 text-primary" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}