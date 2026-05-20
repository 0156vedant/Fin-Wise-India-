import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Zap, Heart, TrendingUp, Shield, Target, Clock, DollarSign, Sparkles } from "lucide-react";

export default function PlanApproachSelector({ onApproachSelect, userProfile }) {
  const [selectedApproach, setSelectedApproach] = useState('waterfall');

  const approaches = {
    waterfall: {
      name: "Max-Speed Plan (Pure Waterfall)",
      icon: Zap,
      tagline: "Fastest Path to Financial Freedom",
      color: "from-orange-500 to-red-500",
      borderColor: "border-orange-300",
      bgColor: "bg-orange-50",
      speed: "⚡ Fastest",
      suited: "Disciplined, goal-focused individuals",
      philosophy: "Attack debts aggressively, then invest with full force",
      steps: [
        "1️⃣ Secure insurance first (non-negotiable)",
        "2️⃣ Build emergency fund (6 months)",
        "3️⃣ Eliminate ALL high-interest debt (>10%)",
        "4️⃣ THEN start investing aggressively",
        "5️⃣ Become debt-free in shortest time"
      ],
      pros: [
        "✅ Fastest route to debt-free status",
        "✅ Save maximum on interest payments",
        "✅ Lowest total cost",
        "✅ Clear, focused milestones",
        "✅ Psychological win: complete freedom"
      ],
      cons: [
        "⚠️ No investment growth initially",
        "⚠️ Requires strong discipline",
        "⚠️ Miss compound interest in early years",
        "⚠️ Can feel restrictive"
      ],
      example: {
        scenario: "₹5L debt at 14% interest",
        waterfall: "Pay ₹30K/month → Debt-free in 18 months → Save ₹70K interest",
        timeline: "18 months to debt-free, then full investing"
      }
    },
    splitstream: {
      name: "Motivation Plan (Split-Stream)",
      icon: Heart,
      tagline: "Balanced Growth While Paying Debt",
      color: "from-blue-500 to-green-500",
      borderColor: "border-blue-300",
      bgColor: "bg-blue-50",
      speed: "🐢 Slightly Slower, But Sustainable",
      suited: "People who need to see investment progress",
      philosophy: "Balance debt payoff with investment growth for motivation",
      steps: [
        "1️⃣ Secure insurance first (non-negotiable)",
        "2️⃣ Build emergency fund (6 months)",
        "3️⃣ Split surplus: 60% debt + 40% investing",
        "4️⃣ Watch both debt reduce AND wealth grow",
        "5️⃣ Stay motivated throughout journey"
      ],
      pros: [
        "✅ Start building wealth immediately",
        "✅ Benefit from compound interest early",
        "✅ Psychologically rewarding (see both grow)",
        "✅ More flexible approach",
        "✅ Less feeling of sacrifice"
      ],
      cons: [
        "⚠️ Takes longer to become debt-free",
        "⚠️ Pay slightly more interest overall",
        "⚠️ Need to manage two priorities",
        "⚠️ Requires consistent discipline on both fronts"
      ],
      example: {
        scenario: "₹5L debt at 14% interest",
        splitstream: "Pay ₹18K/month to debt + Invest ₹12K/month",
        timeline: "28 months to debt-free, but have ₹4.2L invested with returns!"
      }
    }
  };

  const approach = approaches[selectedApproach];
  const ApproachIcon = approach.icon;

  // Calculate comparison for user's specific situation
  const calculateComparison = () => {
    if (!userProfile) return null;

    const surplus = userProfile.income_monthly - userProfile.expenses_monthly;
    const totalDebt = (userProfile.debts || []).reduce((sum, d) => sum + d.amount, 0);
    const avgDebtRate = (userProfile.debts || []).reduce((sum, d) => sum + (d.rate * d.amount), 0) / totalDebt || 12;

    if (totalDebt === 0) {
      return {
        message: "🎉 You have no high-interest debt! You can go straight to aggressive investing.",
        recommendation: "Start investing your full surplus immediately!"
      };
    }

    // Waterfall approach
    const waterfallMonths = Math.ceil(totalDebt / surplus);
    const waterfallInterest = totalDebt * (avgDebtRate / 100) * (waterfallMonths / 12);

    // Split-stream approach (60-40)
    const splitDebtPayment = surplus * 0.6;
    const splitInvestment = surplus * 0.4;
    const splitStreamMonths = Math.ceil(totalDebt / splitDebtPayment);
    const splitStreamInterest = totalDebt * (avgDebtRate / 100) * (splitStreamMonths / 12);
    const investmentGrowth = splitInvestment * ((Math.pow(1 + 0.12/12, splitStreamMonths) - 1) / (0.12/12));

    return {
      surplus: surplus,
      totalDebt: totalDebt,
      avgDebtRate: avgDebtRate,
      waterfall: {
        months: waterfallMonths,
        interest: waterfallInterest,
        totalCost: waterfallInterest
      },
      splitstream: {
        months: splitStreamMonths,
        interest: splitStreamInterest,
        investment: investmentGrowth,
        netPosition: investmentGrowth - (splitStreamInterest - waterfallInterest)
      }
    };
  };

  const comparison = calculateComparison();

  return (
    <div className="space-y-6">
      <Card className="border-2 border-purple-200 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            Choose Your Financial Strategy
          </CardTitle>
          <p className="text-sm text-gray-600">
            Two proven approaches to financial freedom. Choose what works for your psychology.
          </p>
        </CardHeader>
        <CardContent className="p-6">
          {/* Comparison Summary */}
          {comparison && comparison.surplus > 0 && comparison.totalDebt > 0 && (
            <Alert className="mb-6 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-purple-300">
              <AlertDescription>
                <h3 className="font-bold text-lg mb-3">📊 Your Personalized Comparison</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-3 bg-white rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">⚡ Max-Speed Plan</p>
                    <p className="font-bold text-orange-700">Debt-free in {comparison.waterfall.months} months</p>
                    <p className="text-sm text-gray-600">Interest paid: ₹{(comparison.waterfall.interest / 1000).toFixed(0)}K</p>
                    <p className="text-xs text-green-600 mt-1">Save ₹{((comparison.splitstream.interest - comparison.waterfall.interest) / 1000).toFixed(0)}K vs Split-Stream</p>
                  </div>
                  <div className="p-3 bg-white rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">💚 Motivation Plan</p>
                    <p className="font-bold text-blue-700">Debt-free in {comparison.splitstream.months} months</p>
                    <p className="text-sm text-gray-600">Interest paid: ₹{(comparison.splitstream.interest / 1000).toFixed(0)}K</p>
                    <p className="text-xs text-green-600 mt-1">But have ₹{(comparison.splitstream.investment / 1000).toFixed(0)}K invested!</p>
                  </div>
                </div>
                <p className="text-xs text-gray-600 mt-3 text-center">
                  💡 {comparison.waterfall.months <= 18 
                    ? "Your debt is manageable - Max-Speed might work well!" 
                    : "Longer journey - Motivation Plan keeps you engaged!"}
                </p>
              </AlertDescription>
            </Alert>
          )}

          {comparison && comparison.message && (
            <Alert className="mb-6 bg-green-50 border-green-300">
              <AlertDescription>
                <p className="font-bold text-green-800">{comparison.message}</p>
                <p className="text-sm mt-2">{comparison.recommendation}</p>
              </AlertDescription>
            </Alert>
          )}

          {/* Approach Selection */}
          <RadioGroup value={selectedApproach} onValueChange={setSelectedApproach} className="space-y-4 mb-6">
            {Object.entries(approaches).map(([key, data]) => {
              const Icon = data.icon;
              return (
                <Card
                  key={key}
                  className={`cursor-pointer transition-all ${
                    selectedApproach === key
                      ? `border-4 ${data.borderColor} shadow-lg`
                      : 'border-2 border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedApproach(key)}
                >
                  <CardContent className="p-0">
                    {/* Header */}
                    <div className={`bg-gradient-to-r ${data.color} text-white p-4 flex items-center justify-between`}>
                      <div className="flex items-center gap-3">
                        <RadioGroupItem value={key} id={key} className="border-white" />
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                            <Icon className="w-6 h-6" />
                          </div>
                          <div>
                            <Label htmlFor={key} className="text-lg font-bold cursor-pointer">
                              {data.name}
                            </Label>
                            <p className="text-sm text-white/90">{data.tagline}</p>
                          </div>
                        </div>
                      </div>
                      <Badge className="bg-white/20 text-white border-white/40">
                        {data.speed}
                      </Badge>
                    </div>

                    {/* Expanded Content - Only show for selected */}
                    {selectedApproach === key && (
                      <div className="p-5 space-y-4">
                        {/* Philosophy */}
                        <div className={`p-3 ${data.bgColor} rounded-lg`}>
                          <p className="text-sm font-semibold mb-1">💭 Philosophy</p>
                          <p className="text-sm text-gray-700">{data.philosophy}</p>
                        </div>

                        {/* Best Suited For */}
                        <div>
                          <p className="text-sm font-semibold mb-1">👤 Best Suited For</p>
                          <p className="text-sm text-gray-700">{data.suited}</p>
                        </div>

                        {/* Steps */}
                        <div>
                          <p className="text-sm font-semibold mb-2">📋 How It Works</p>
                          <div className="space-y-1">
                            {data.steps.map((step, i) => (
                              <p key={i} className="text-sm text-gray-700">{step}</p>
                            ))}
                          </div>
                        </div>

                        {/* Example */}
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-sm font-semibold mb-2">📌 Example Scenario</p>
                          <p className="text-xs text-gray-600 mb-1">{data.example.scenario}</p>
                          <p className="text-sm text-gray-700 mb-1">{data.example[key]}</p>
                          <p className="text-xs text-blue-600">{data.example.timeline}</p>
                        </div>

                        {/* Pros and Cons */}
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm font-semibold mb-2 text-green-700">Advantages</p>
                            <div className="space-y-1">
                              {data.pros.map((pro, i) => (
                                <p key={i} className="text-xs text-gray-700">{pro}</p>
                              ))}
                            </div>
                          </div>
                          <div>
                            <p className="text-sm font-semibold mb-2 text-orange-700">Considerations</p>
                            <div className="space-y-1">
                              {data.cons.map((con, i) => (
                                <p key={i} className="text-xs text-gray-700">{con}</p>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </RadioGroup>

          {/* Confirmation */}
          <Alert className="bg-blue-50 border-blue-300">
            <AlertDescription>
              <p className="font-semibold text-blue-900 mb-2">
                ℹ️ You can change this later!
              </p>
              <p className="text-sm text-blue-800">
                During quarterly reviews, we'll analyze your progress and can switch approaches if needed. 
                Your financial plan is flexible and adapts to your changing needs.
              </p>
            </AlertDescription>
          </Alert>

          <Button
            onClick={() => onApproachSelect(selectedApproach)}
            className={`w-full mt-6 text-lg py-6 bg-gradient-to-r ${approach.color}`}
          >
            <approach.icon className="w-5 h-5 mr-2" />
            Continue with {approach.name}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}