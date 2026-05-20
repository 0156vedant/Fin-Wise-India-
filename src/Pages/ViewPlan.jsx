
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Download,
  Share2,
  PieChart,
  Calendar,
  ArrowLeft,
  Target,
  Shield,
  Lightbulb,
  LineChart,
  Check
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  PortfolioAllocationChart,
  FinancialHealthRadarChart,
  WealthProjectionChart,
  GoalProgressChart,
  ExpenseBreakdownChart,
  SavingsVsExpenseChart
} from "../components/financial/VisualPlanCharts";
import VoiceAssistant from "../components/financial/VoiceAssistant";

export default function ViewPlan() {
  const navigate = useNavigate();
  const [plan, setPlan] = useState(null);
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPlan();
  }, []);

  const loadPlan = async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const planId = urlParams.get('id');

    if (planId) {
      const plans = await base44.entities.FinancialPlan.list();
      const fetchedPlan = plans.find(p => p.id === planId);
      setPlan(fetchedPlan);

      if (fetchedPlan?.profile_id) {
        const profiles = await base44.entities.FinancialProfile.list();
        const fetchedProfile = profiles.find(p => p.id === fetchedPlan.profile_id);
        setProfile(fetchedProfile);
      }
    }

    setIsLoading(false);
  };

  const getPriorityColor = (priority) => {
    if (priority === 0) return "bg-red-100 text-red-800 border-red-300";
    if (priority === 1) return "bg-orange-100 text-orange-800 border-orange-300";
    if (priority === 2) return "bg-yellow-100 text-yellow-800 border-yellow-300";
    return "bg-green-100 text-green-800 border-green-300";
  };

  const shareToWhatsApp = () => {
    // Ensure plan and its properties are safely accessed
    const financialHealthScore = plan?.financial_health_score || 0;
    const monthlySurplus = plan?.monthly_surplus || 0;
    const totalWealth = plan?.summary?.total_wealth || 0;
    const topActionTitle = plan?.action_plan?.[0]?.title || "Review your plan";

    const message = `💰 My Financial Plan Summary\n\n✅ Health Score: ${financialHealthScore}/100\n💵 Monthly Surplus: ₹${(monthlySurplus / 1000).toFixed(0)}K\n🎯 Total Wealth: ₹${(totalWealth / 100000).toFixed(1)}L\n\n📋 Top Priority: ${topActionTitle}\n\n🔗 View full plan: ${window.location.href}`;
    const whatsappUrl = profile?.phone_number
      ? `https://wa.me/${profile.phone_number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
      : `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4" />
          <p className="text-xl font-semibold text-gray-700">Analyzing your financial data...</p>
          <p className="text-gray-500 mt-2">Creating personalized investment plan</p>
        </div>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center">
            <AlertTriangle className="w-16 h-16 text-orange-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Plan Not Found</h2>
            <p className="text-gray-600 mb-4">We couldn't find this financial plan.</p>
            <Button onClick={() => navigate(createPageUrl("Home"))} className="bg-blue-600">
              Create New Plan
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Safe accessors with fallbacks for plan properties
  const totalWealth = plan?.summary?.total_wealth || 0;
  const monthlySurplus = plan?.monthly_surplus || 0;
  const financialHealthScore = plan?.financial_health_score || 0;
  const savingsRate = plan?.analysis?.savings_rate || 0;
  const yearsToRetirement = plan?.analysis?.years_to_retirement || 'N/A';
  const investmentRatio = plan?.analysis?.investment_ratio || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate(createPageUrl("Home"))}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Your Financial Blueprint 📊
              </h1>
              <p className="text-gray-600">Complete analysis and investment roadmap by FIN-WISE India for {plan.user_name || profile?.name || 'you'}</p>
            </div>

            <div className="flex gap-3">
              <Button onClick={shareToWhatsApp} className="bg-green-600 hover:bg-green-700">
                <Share2 className="w-4 h-4 mr-2" /> Share on WhatsApp
              </Button>
            </div>
          </div>
        </div>

        {/* Financial Health Dashboard */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="border-none shadow-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Financial Health Score</h2>
                <div className="text-5xl font-bold">{financialHealthScore}</div>
              </div>
              <Progress value={financialHealthScore} className="h-3 bg-blue-400 mb-4" />

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-white/20 rounded-lg p-3 backdrop-blur-sm">
                  <p className="text-sm opacity-90">Monthly Surplus</p>
                  <p className="text-2xl font-bold">₹{(monthlySurplus / 1000).toFixed(0)}K</p>
                </div>
                <div className="bg-white/20 rounded-lg p-3 backdrop-blur-sm">
                  <p className="text-sm opacity-90">Total Wealth</p>
                  <p className="text-2xl font-bold">₹{(totalWealth / 100000).toFixed(1)}L</p>
                </div>
                <div className="bg-white/20 rounded-lg p-3 backdrop-blur-sm">
                  <p className="text-sm opacity-90">Savings Rate</p>
                  <p className="text-2xl font-bold">{savingsRate}%</p>
                </div>
                <div className="bg-white/20 rounded-lg p-3 backdrop-blur-sm">
                  <p className="text-sm opacity-90">Years to Retire</p>
                  <p className="text-2xl font-bold">{yearsToRetirement}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-600" />
                Financial Health Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent>
              <FinancialHealthRadarChart scoreBreakdown={plan.score_breakdown || {}} />
            </CardContent>
          </Card>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card className="border-l-4 border-blue-500">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Monthly Income</p>
                  <p className="text-2xl font-bold text-blue-600">₹{((profile?.income_monthly || 0) / 1000).toFixed(0)}K</p>
                </div>
                <TrendingUp className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-red-500">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Monthly Expenses</p>
                  <p className="text-2xl font-bold text-red-600">₹{((profile?.expenses_monthly || 0) / 1000).toFixed(0)}K</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-green-500">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Investment Ratio</p>
                  <p className="text-2xl font-bold text-green-600">{(investmentRatio * 100).toFixed(0)}%</p>
                </div>
                <PieChart className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Review Reminder */}
        {plan.next_review_date && (
          <Alert className="mb-8 border-orange-300 bg-orange-50">
            <Calendar className="h-4 w-4" />
            <AlertDescription>
              <strong>⏰ Important Reminder:</strong> Financial planning is not one-time! Review this plan every 4 months.
              Next review due: <strong>{new Date(plan.next_review_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</strong>
            </AlertDescription>
          </Alert>
        )}

        {/* Visual Analysis Section */}
        <Tabs defaultValue="wealth" className="mb-8">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="wealth" className="flex items-center gap-2">
              <LineChart className="w-4 h-4" />
              Wealth Growth
            </TabsTrigger>
            <TabsTrigger value="portfolio" className="flex items-center gap-2">
              <PieChart className="w-4 h-4" />
              Portfolio
            </TabsTrigger>
            <TabsTrigger value="goals" className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              Goals
            </TabsTrigger>
            <TabsTrigger value="expenses" className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Expenses
            </TabsTrigger>
          </TabsList>

          <TabsContent value="wealth">
            <Card className="border-none shadow-xl">
              <CardHeader>
                <CardTitle>📈 20-Year Wealth Projection</CardTitle>
                <p className="text-sm text-gray-600">
                  See how your wealth grows with different investment strategies
                </p>
              </CardHeader>
              <CardContent>
                <WealthProjectionChart
                  monthlySurplus={monthlySurplus}
                  currentWealth={totalWealth}
                />

                <div className="grid md:grid-cols-4 gap-4 mt-6">
                  <div className="p-4 bg-gray-50 rounded-lg text-center">
                    <p className="text-sm text-gray-600 mb-1">In 10 Years (Savings)</p>
                    <p className="text-xl font-bold text-gray-700">
                      ₹{((totalWealth + monthlySurplus * 120) / 100000).toFixed(1)}L
                    </p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg text-center">
                    <p className="text-sm text-gray-600 mb-1">In 10 Years (8% Debt)</p>
                    <p className="text-xl font-bold text-green-700">
                      ₹{((totalWealth * Math.pow(1.08, 10) + monthlySurplus * ((Math.pow(1 + 0.08/12, 120) - 1) / (0.08/12))) / 100000).toFixed(1)}L
                    </p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg text-center">
                    <p className="text-sm text-gray-600 mb-1">In 10 Years (12% Balanced)</p>
                    <p className="text-xl font-bold text-blue-700">
                      ₹{((totalWealth * Math.pow(1.12, 10) + monthlySurplus * ((Math.pow(1 + 0.12/12, 120) - 1) / (0.12/12))) / 100000).toFixed(1)}L
                    </p>
                  </div>
                  <div className="p-4 bg-indigo-50 rounded-lg text-center">
                    <p className="text-sm text-gray-600 mb-1">In 10 Years (15% Equity)</p>
                    <p className="text-xl font-bold text-indigo-700">
                      ₹{((totalWealth * Math.pow(1.15, 10) + monthlySurplus * ((Math.pow(1 + 0.15/12, 120) - 1) / (0.15/12))) / 100000).toFixed(1)}L
                    </p>
                  </div>
                </div>

                <Alert className="mt-6 bg-blue-50 border-blue-200">
                  <Lightbulb className="h-4 w-4" />
                  <AlertDescription>
                    <strong>💡 Key Insight:</strong> By investing at 15% (equity focus) vs keeping in savings,
                    you could have <strong>₹{(((totalWealth * Math.pow(1.15, 10) + monthlySurplus * ((Math.pow(1 + 0.15/12, 120) - 1) / (0.15/12))) - (totalWealth + monthlySurplus * 120)) / 100000).toFixed(1)}L more</strong> in 10 years!
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="portfolio">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-none shadow-xl">
                <CardHeader>
                  <CardTitle>Recommended Portfolio Mix</CardTitle>
                  <p className="text-sm text-gray-600">Based on your age ({profile?.age || 'N/A'}) and risk tolerance</p>
                </CardHeader>
                <CardContent>
                  {plan.portfolio_allocation ? (
                    <>
                      <PortfolioAllocationChart allocation={plan.portfolio_allocation} />
                      <div className="mt-6 space-y-3">
                        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-blue-500 rounded"></div>
                            <span className="font-medium">Equity</span>
                          </div>
                          <span className="font-bold text-blue-700">{plan.portfolio_allocation.equity}%</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-green-500 rounded"></div>
                            <span className="font-medium">Debt</span>
                          </div>
                          <span className="font-bold text-green-700">{plan.portfolio_allocation.debt}%</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                            <span className="font-medium">Gold</span>
                          </div>
                          <span className="font-bold text-yellow-700">{plan.portfolio_allocation.gold}%</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <p>Portfolio allocation not available</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="border-none shadow-xl">
                <CardHeader>
                  <CardTitle>Income vs Expenses</CardTitle>
                </CardHeader>
                <CardContent>
                  <SavingsVsExpenseChart
                    income={profile?.income_monthly || 0}
                    expenses={profile?.expenses_monthly || 0}
                    surplus={monthlySurplus}
                  />
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">Analysis:</p>
                    <p className="text-sm">
                      You're saving <strong>{savingsRate}%</strong> of your income.
                      {parseFloat(savingsRate) >= 20
                        ? " 🎉 Excellent! Keep it up!"
                        : parseFloat(savingsRate) >= 10
                          ? " ✅ Good, but try to increase to 20%"
                          : " ⚠️ Try to reduce expenses and save at least 20%"}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="goals">
            <Card className="border-none shadow-xl">
              <CardHeader>
                <CardTitle>Your Financial Goals - Affordability Analysis</CardTitle>
                <p className="text-sm text-gray-600">Required SIP vs your current surplus capacity</p>
              </CardHeader>
              <CardContent>
                {profile?.goals && profile.goals.length > 0 ? (
                  <>
                    <GoalProgressChart
                      goals={profile.goals}
                      monthlySurplus={monthlySurplus}
                    />
                    <Alert className="mt-6 bg-green-50 border-green-200">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <AlertDescription>
                        <strong>Your Goals:</strong> You have {profile.goals.length} financial goals.
                        Total required SIP: ₹{(profile.goals.reduce((sum, g) => {
                          const expectedReturn = (g.years && g.years < 3) ? 0.07 : (g.years && g.years <= 7) ? 0.11 : 0.14;
                          const monthlyRate = expectedReturn / 12;
                          const months = (g.years || 0) * 12;
                          if (months === 0) return sum; // Avoid division by zero if months is 0
                          return sum + ((g.target || 0) * monthlyRate) / (Math.pow(1 + monthlyRate, months) - 1);
                        }, 0) / 1000).toFixed(0)}K/month
                      </AlertDescription>
                    </Alert>
                  </>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Target className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>No specific goals defined yet. Add goals to see personalized investment plans!</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="expenses">
            <Card className="border-none shadow-xl">
              <CardHeader>
                <CardTitle>Monthly Expense Distribution</CardTitle>
                <p className="text-sm text-gray-600">Where your money goes every month</p>
              </CardHeader>
              <CardContent>
                {profile?.expenses_breakdown ? (
                  <>
                    <ExpenseBreakdownChart
                      expenses={profile.expenses_breakdown}
                      totalExpense={profile.expenses_monthly || 0}
                    />
                    <div className="mt-6 grid md:grid-cols-2 gap-4">
                      {Object.entries(profile.expenses_breakdown)
                        .filter(([, value]) => value && parseFloat(value) > 0)
                        .sort(([, a], [, b]) => parseFloat(b) - parseFloat(a))
                        .map(([category, amount]) => (
                          <div key={category} className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-600 capitalize">{category.replace('_', ' ')}</p>
                            <div className="flex justify-between items-center mt-1">
                              <p className="text-lg font-bold">₹{(parseFloat(amount) / 1000).toFixed(1)}K</p>
                              <span className="text-sm text-gray-500">
                                {((parseFloat(amount) / (profile.expenses_monthly || 1)) * 100).toFixed(0)}%
                              </span>
                            </div>
                          </div>
                        ))}
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p>Expense breakdown not available</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Action Plan */}
        {plan.action_plan && plan.action_plan.length > 0 && (
          <Card className="mb-8 border-none shadow-xl">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-t-lg">
              <CardTitle className="text-2xl flex items-center gap-2">
                <CheckCircle className="w-6 h-6" />
                Your Step-by-Step Action Plan
              </CardTitle>
              <p className="text-white/90">Follow these priorities in order for best results</p>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {plan.action_plan.map((action, index) => (
                  <Card key={index} className={`border-2 ${getPriorityColor(action.priority)}`}>
                    <CardContent className="p-5">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold ${getPriorityColor(action.priority)}`}>
                            {index + 1}
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            {action.priority !== undefined && (
                              <Badge variant="outline" className="text-xs font-semibold">
                                Priority {action.priority}
                              </Badge>
                            )}
                            {action.category && (
                              <Badge variant="outline" className="text-xs">
                                {action.category}
                              </Badge>
                            )}
                            {action.monthly_impact && (
                              <Badge className="bg-blue-100 text-blue-800 text-xs">
                                ₹{(action.monthly_impact / 1000).toFixed(0)}K/month
                              </Badge>
                            )}
                          </div>

                          <h3 className="font-bold text-xl mb-2">{action.title}</h3>
                          <p className="text-gray-700 mb-3">{action.details}</p>

                          {action.action_items && action.action_items.length > 0 && (
                            <div className="bg-white/50 rounded-lg p-4 mb-3">
                              <p className="font-semibold text-sm mb-2">✅ Action Steps:</p>
                              <ul className="space-y-1">
                                {action.action_items.map((item, i) => (
                                  <li key={i} className="text-sm flex items-start gap-2">
                                    <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {action.recommended_funds && action.recommended_funds.length > 0 && (
                            <div className="bg-white/50 rounded-lg p-4 mb-3">
                              <p className="font-semibold text-sm mb-2">💼 Recommended Funds:</p>
                              <div className="space-y-2">
                                {action.recommended_funds.map((fund, i) => (
                                  <div key={i} className="text-sm p-2 bg-white rounded border">
                                    <div className="flex justify-between items-start">
                                      <div>
                                        <p className="font-semibold">{fund.name}</p>
                                        <p className="text-xs text-gray-600">{fund.category || 'N/A'} - {fund.risk || fund.risk_level || 'N/A'} Risk</p>
                                      </div>
                                      {fund.returns && (
                                        <Badge className="bg-green-100 text-green-800 text-xs">
                                          {fund.returns}
                                        </Badge>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="flex items-center gap-4 text-sm mt-3 flex-wrap">
                            {action.timeline && (
                              <span className="text-gray-600">
                                <strong>Timeline:</strong> {action.timeline}
                              </span>
                            )}
                            {action.affordability_note && (
                              <span className={action.is_affordable ? "text-green-600" : "text-orange-600"}>
                                {action.affordability_note}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Investment Guidance */}
        {plan.investment_guidance && (
          <Card className="mb-8 border-none shadow-xl">
            <CardHeader className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-t-lg">
              <CardTitle className="text-2xl flex items-center gap-2">
                <Lightbulb className="w-6 h-6" />
                Personalized Investment Guidance
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                {plan.investment_guidance.overall_strategy && (
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <h4 className="font-semibold mb-2">📊 Your Investment Strategy</h4>
                    <p className="text-gray-700">{plan.investment_guidance.overall_strategy}</p>
                  </div>
                )}

                {plan.investment_guidance.tax_saving_options?.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-3">💰 Tax Saving Options</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      {plan.investment_guidance.tax_saving_options.map((option, i) => (
                        <Card key={i} className="border">
                          <CardContent className="p-4">
                            <h5 className="font-semibold mb-1">{option.name}</h5>
                            {option.limit && <p className="text-sm text-gray-600 mb-1">Limit: {option.limit}</p>}
                            {option.returns && <p className="text-sm text-green-600 mb-1">Returns: {option.returns}</p>}
                            {option.lock_in && <p className="text-sm text-orange-600 mb-2">Lock-in: {option.lock_in}</p>}
                            {option.recommendation && <p className="text-sm text-gray-700 italic">{option.recommendation}</p>}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {plan.investment_guidance.diversification_tips?.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-3">🎯 Diversification Tips</h4>
                    <ul className="space-y-2">
                      {plan.investment_guidance.diversification_tips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                          <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {plan.investment_guidance.behavioral_tips?.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-3">🧠 Behavioral Tips</h4>
                    <ul className="space-y-2">
                      {plan.investment_guidance.behavioral_tips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                          <Check className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {plan.investment_guidance.platform_recommendations?.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-3">📱 Recommended Platforms</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      {plan.investment_guidance.platform_recommendations.map((platform, i) => (
                        <div key={i} className="p-4 border rounded-lg">
                          <h5 className="font-semibold text-blue-600">{platform.name}</h5>
                          {platform.pros && <p className="text-sm text-gray-600 mt-1">{platform.pros}</p>}
                          {platform.best_for && <p className="text-xs text-gray-500 mt-2">Best for: {platform.best_for}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {(plan.investment_guidance.high_surplus_note || plan.investment_guidance.low_surplus_note) && (
                  <Alert className="bg-yellow-50 border-yellow-300">
                    <AlertDescription>
                      {plan.investment_guidance.high_surplus_note || plan.investment_guidance.low_surplus_note}
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Risk Warning */}
        <Alert className="mb-8 border-red-300 bg-red-50">
          <AlertTriangle className="h-5 w-5 text-red-600" />
          <AlertDescription className="text-sm">
            <strong>⚠️ IMPORTANT DISCLAIMER:</strong> Mutual fund investments are subject to market risks.
            Past performance is not indicative of future returns. The returns mentioned are historical averages and actual returns may vary significantly.
            Please read all scheme related documents carefully before investing. Consider consulting with a SEBI registered investment advisor for personalized advice.
          </AlertDescription>
        </Alert>

        {/* CTA Footer */}
        <Card className="border-none shadow-2xl bg-gradient-to-r from-blue-600 to-green-600 text-white">
          <CardContent className="p-8 text-center">
            <h3 className="text-3xl font-bold mb-4">Ready to Take Action? 🚀</h3>
            <p className="text-lg mb-6 opacity-90">
              Start with Priority 0 items TODAY. Your future self will thank you!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={shareToWhatsApp}
                className="bg-white text-green-700 hover:bg-gray-100 text-lg px-8 py-6"
              >
                <Share2 className="w-5 h-5 mr-2" />
                Share Plan on WhatsApp
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate(createPageUrl("CreateProfile"))}
                className="border-white text-white hover:bg-white/20 text-lg px-8 py-6"
              >
                Update My Plan
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Voice Assistant */}
      <VoiceAssistant userProfile={profile} financialPlan={plan} />
    </div>
  );
}
