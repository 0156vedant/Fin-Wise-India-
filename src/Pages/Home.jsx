
import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Shield, Target, Sparkles, CheckCircle, Users } from "lucide-react";
import VoiceAssistant from "../components/financial/VoiceAssistant";
import FinWiseLogo from "../components/common/FinWiseLogo";
import RotatingGreeting from "../components/common/RotatingGreeting";
// import { createPageUrl } from "@/utils";


export default function Home() {
  const features = [
    {
      icon: Shield,
      title: "Insurance First",
      description: "Protect your family before investing"
    },
    {
      icon: TrendingUp,
      title: "Priority-Based Planning",
      description: "Tackle high-interest debts strategically"
    },
    {
      icon: Target,
      title: "Goal-Driven Investing",
      description: "Customize SIPs for each life goal"
    },
    {
      icon: Sparkles,
      title: "Behavioral Insights",
      description: "Plans that match your psychology"
    }
  ];

  const benefits = [
    "Detailed analysis in under 2 minutes",
    "Based on 2025 Indian market context",
    "Quarterly review reminders",
    "WhatsApp delivery of your plan",
    "Investment risk warnings included"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Large Logo with Slogan */}
          <div className="flex justify-center mb-6">
            <FinWiseLogo size="large" showText={true} showSlogan={true} />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 leading-tight">
            Your Journey to
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent"> Financial Freedom</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-4 leading-relaxed">
            Get a comprehensive, priority-based financial plan that considers your unique psychology, 
            risk tolerance, and life goals. Based on proven waterfall methodology tailored for India 2025.
          </p>

          {/* Slogan Highlight */}
          <div className="inline-block bg-gradient-to-r from-blue-100 to-green-100 px-6 py-3 rounded-full mb-8">
            <p className="text-lg font-bold">
              <span className="text-blue-700">Total Visibility.</span>
              <span className="text-green-700"> Total Momentum.</span>
            </p>
            <p className="text-xs text-gray-600 mt-1">See everything clearly. Move forward confidently.</p>
          </div>
          
          <Link to={createPageUrl("CreateProfile")}>
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Start Your Financial Journey
              <TrendingUp className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Features Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why FIN-WISE India Works</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-none shadow-md hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">What You Get</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <p className="text-gray-700">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <Card className="border-none shadow-2xl bg-gradient-to-r from-blue-600 to-green-600">
            <CardContent className="p-8 md:p-12 text-center text-white">
              <Users className="w-12 h-12 mx-auto mb-4 opacity-90" />
              <h2 className="text-3xl font-bold mb-4">
                Start Your Financial Journey Today
              </h2>
              <p className="text-lg mb-2 opacity-90">
                <strong>Total Visibility. Total Momentum.</strong>
              </p>
              <p className="text-base mb-6 opacity-80">
                Remember: Financial planning is not one-time. Review your plan every 4 months with FIN-WISE India.
              </p>
              <Link to={createPageUrl("CreateProfile")}>
                <Button 
                  size="lg" 
                  className="bg-white text-blue-700 hover:bg-gray-100 px-8 py-6 text-lg rounded-xl shadow-lg hover:scale-105 transition-all"
                >
                  Get Your Free Financial Plan
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-50 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600">
          <p className="mb-2">
            ⚠️ Mutual fund investments are subject to market risks. Read all scheme related documents carefully.
          </p>
          <p>
            Past performance is not indicative of future returns. Please consult with a SEBI registered advisor before making investment decisions.
          </p>
        </div>
      </div>

      {/* AI Voice Assistant */}
      <VoiceAssistant userProfile={null} financialPlan={null} />
    </div>
  );
}
