
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { FinancialProfile } from "@/entities/FinancialProfile";
import { FinancialPlan } from "@/entities/FinancialPlan";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { AlertCircle, ArrowRight, Plus, Trash2, Info } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { generateFinancialPlan } from "../components/financial/PlanGenerator";
import { Textarea } from "@/components/ui/textarea";
import InvestmentEducation from "../components/financial/InvestmentEducation";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import VoiceAssistant from "../components/financial/VoiceAssistant";
import DataValidatorPopup, { validateFinancialData } from "../components/financial/DataValidator";

export default function CreateProfile() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedAssetClasses, setSelectedAssetClasses] = useState([]);
  const [showValidation, setShowValidation] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    dependents: 0,
    city: "",
    employment_type: "",
    income_monthly: "",
    income_annual_bonus: "",
    expenses_monthly: "",
    expenses_breakdown: {
      rent: "",
      utilities: "",
      food: "",
      transport: "",
      entertainment: "",
      others: ""
    },
    savings_liquid: "",
    savings_fd: "",
    savings_ppf: "",
    existing_investments_equity: "",
    existing_investments_mf: "",
    existing_investments_gold: "",
    insurance_life_cover: "",
    insurance_health_cover: "",
    insurance_term_premium: "",
    insurance_health_premium: "",
    tax_regime: "old",
    risk_tolerance: 3,
    investment_preference: "Passive",
    skip_emergency_fund: false,
    phone_number: "",
    email: "",
    behavioral_notes: "",
    financial_goals_detail: "",
    debts: [],
    goals: []
  });

  const [newDebt, setNewDebt] = useState({ name: "", amount: "", rate: "", emi: "" });
  const [newGoal, setNewGoal] = useState({ name: "", target: "", years: "", priority: "medium" });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleExpenseChange = (category, value) => {
    setFormData(prev => ({
      ...prev,
      expenses_breakdown: {
        ...prev.expenses_breakdown,
        [category]: value
      }
    }));
  };

  const addDebt = () => {
    if (newDebt.name && newDebt.amount && newDebt.rate) {
      setFormData(prev => ({
        ...prev,
        debts: [...prev.debts, {
          name: newDebt.name,
          amount: parseFloat(newDebt.amount),
          rate: parseFloat(newDebt.rate),
          emi: parseFloat(newDebt.emi) || 0
        }]
      }));
      setNewDebt({ name: "", amount: "", rate: "", emi: "" });
    }
  };

  const removeDebt = (index) => {
    setFormData(prev => ({
      ...prev,
      debts: prev.debts.filter((_, i) => i !== index)
    }));
  };

  const addGoal = () => {
    if (newGoal.name && newGoal.target && newGoal.years) {
      setFormData(prev => ({
        ...prev,
        goals: [...prev.goals, {
          name: newGoal.name,
          target: parseFloat(newGoal.target),
          years: parseFloat(newGoal.years),
          priority: newGoal.priority
        }]
      }));
      setNewGoal({ name: "", target: "", years: "", priority: "medium" });
    }
  };

  const removeGoal = (index) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.filter((_, i) => i !== index)
    }));
  };

  const handlePreSubmit = () => {
    const validation = validateFinancialData(formData);
    
    if (!validation.isComplete) {
      setShowValidation(true);
    } else {
      handleSubmit();
    }
  };

  const handleValidationUpdate = (updatedData) => {
    setFormData(updatedData);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setShowValidation(false);
    
    try {
      const profileData = {
        ...formData,
        age: parseInt(formData.age),
        income_monthly: parseFloat(formData.income_monthly),
        income_annual_bonus: parseFloat(formData.income_annual_bonus) || 0,
        expenses_monthly: parseFloat(formData.expenses_monthly),
        savings_liquid: parseFloat(formData.savings_liquid) || 0,
        savings_fd: parseFloat(formData.savings_fd) || 0,
        savings_ppf: parseFloat(formData.savings_ppf) || 0,
        existing_investments_equity: parseFloat(formData.existing_investments_equity) || 0,
        existing_investments_mf: parseFloat(formData.existing_investments_mf) || 0,
        existing_investments_gold: parseFloat(formData.existing_investments_gold) || 0,
        insurance_life_cover: parseFloat(formData.insurance_life_cover) || 0,
        insurance_health_cover: parseFloat(formData.insurance_health_cover) || 0,
        insurance_term_premium: parseFloat(formData.insurance_term_premium) || 0,
        insurance_health_premium: parseFloat(formData.insurance_health_premium) || 0,
        last_review_date: new Date().toISOString().split('T')[0]
      };

      const profile = await FinancialProfile.create(profileData);
      
      const planData = generateFinancialPlan(profileData);
      const plan = await FinancialPlan.create({
        ...planData,
        profile_id: profile.id
      });

      navigate(createPageUrl(`ViewPlan?id=${plan.id}`));
    } catch (error) {
      console.error("Error creating plan:", error);
    }
    setIsSubmitting(false);
  };

  const totalSteps = 6;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Validation Modal */}
          {showValidation && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <DataValidatorPopup
                  formData={formData}
                  onUpdate={handleValidationUpdate}
                  onProceed={handleSubmit}
                />
                <Button
                  variant="outline"
                  onClick={() => setShowValidation(false)}
                  className="w-full mt-4 bg-white"
                >
                  Close
                </Button>
              </div>
            </div>
          )}

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">Step {currentStep} of {totalSteps}</span>
              <span className="text-sm font-medium text-gray-600">{Math.round((currentStep / totalSteps) * 100)}%</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-600 to-green-600 transition-all duration-300"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              />
            </div>
          </div>

          <Card className="shadow-xl border-none">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
              <CardTitle className="text-2xl">
                {currentStep === 1 && "📝 Personal Information"}
                {currentStep === 2 && "💰 Income & Savings"}
                {currentStep === 3 && "🏠 Monthly Expenses Breakdown"}
                {currentStep === 4 && "🛡️ Insurance & Existing Investments"}
                {currentStep === 5 && "💳 Debts & Goals"}
                {currentStep === 6 && "📊 Investment Learning & Preferences"}
              </CardTitle>
              <p className="text-white/90 text-sm">FIN-WISE will analyze your data to create a personalized plan</p>
            </CardHeader>
            <CardContent className="p-6">
              {/* Step 1: Personal Info */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder="Rajesh Kumar"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="age">Age *</Label>
                      <Input
                        id="age"
                        type="number"
                        value={formData.age}
                        onChange={(e) => handleInputChange("age", e.target.value)}
                        placeholder="31"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        value={formData.city}
                        onChange={(e) => handleInputChange("city", e.target.value)}
                        placeholder="Mumbai, Delhi, Bangalore..."
                      />
                    </div>

                    <div>
                      <Label htmlFor="employment">Employment Type</Label>
                      <Select
                        value={formData.employment_type}
                        onValueChange={(value) => handleInputChange("employment_type", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select employment type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="salaried">Salaried</SelectItem>
                          <SelectItem value="self_employed">Self-Employed</SelectItem>
                          <SelectItem value="business">Business Owner</SelectItem>
                          <SelectItem value="freelancer">Freelancer</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="dependents">Number of Dependents</Label>
                      <Input
                        id="dependents"
                        type="number"
                        value={formData.dependents}
                        onChange={(e) => handleInputChange("dependents", parseInt(e.target.value) || 0)}
                        placeholder="2 (spouse, children, parents)"
                      />
                    </div>

                    <div>
                      <Label htmlFor="tax_regime">Tax Regime</Label>
                      <Select
                        value={formData.tax_regime}
                        onValueChange={(value) => handleInputChange("tax_regime", value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="old">Old Regime (with deductions)</SelectItem>
                          <SelectItem value="new">New Regime (lower rates, no deductions)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">WhatsApp Number *</Label>
                      <Input
                        id="phone"
                        value={formData.phone_number}
                        onChange={(e) => handleInputChange("phone_number", e.target.value)}
                        placeholder="+91 98765 43210"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="rajesh@example.com"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Income & Savings */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="income">Monthly Income (₹) *</Label>
                    <Input
                      id="income"
                      type="number"
                      value={formData.income_monthly}
                      onChange={(e) => handleInputChange("income_monthly", e.target.value)}
                      placeholder="150000"
                    />
                    <p className="text-xs text-gray-500 mt-1">Net take-home salary after tax deductions</p>
                  </div>

                  <div>
                    <Label htmlFor="bonus">Annual Bonus (₹)</Label>
                    <Input
                      id="bonus"
                      type="number"
                      value={formData.income_annual_bonus}
                      onChange={(e) => handleInputChange("income_annual_bonus", e.target.value)}
                      placeholder="200000"
                    />
                    <p className="text-xs text-gray-500 mt-1">Performance bonus, incentives, etc.</p>
                  </div>

                  <div className="border-t pt-4">
                    <h3 className="font-semibold mb-3">Current Savings</h3>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="savings_liquid">Liquid Savings (₹) *</Label>
                        <Input
                          id="savings_liquid"
                          type="number"
                          value={formData.savings_liquid}
                          onChange={(e) => handleInputChange("savings_liquid", e.target.value)}
                          placeholder="300000"
                        />
                        <p className="text-xs text-gray-500 mt-1">Savings account, liquid funds</p>
                      </div>

                      <div>
                        <Label htmlFor="savings_fd">Fixed Deposits (₹)</Label>
                        <Input
                          id="savings_fd"
                          type="number"
                          value={formData.savings_fd}
                          onChange={(e) => handleInputChange("savings_fd", e.target.value)}
                          placeholder="500000"
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <Label htmlFor="savings_ppf">PPF/EPF Balance (₹)</Label>
                      <Input
                        id="savings_ppf"
                        type="number"
                        value={formData.savings_ppf}
                        onChange={(e) => handleInputChange("savings_ppf", e.target.value)}
                        placeholder="400000"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Expense Breakdown */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="expenses">Total Monthly Expenses (₹) *</Label>
                    <Input
                      id="expenses"
                      type="number"
                      value={formData.expenses_monthly}
                      onChange={(e) => handleInputChange("expenses_monthly", e.target.value)}
                      placeholder="90000"
                    />
                  </div>

                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertDescription className="text-xs">
                      Break down your monthly expenses for better tracking. This helps identify areas to optimize.
                    </AlertDescription>
                  </Alert>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Rent/EMI (₹)</Label>
                      <Input
                        type="number"
                        value={formData.expenses_breakdown.rent}
                        onChange={(e) => handleExpenseChange("rent", e.target.value)}
                        placeholder="35000"
                      />
                    </div>

                    <div>
                      <Label>Utilities (₹)</Label>
                      <Input
                        type="number"
                        value={formData.expenses_breakdown.utilities}
                        onChange={(e) => handleExpenseChange("utilities", e.target.value)}
                        placeholder="5000"
                      />
                      <p className="text-xs text-gray-500 mt-1">Electricity, water, internet, phone</p>
                    </div>

                    <div>
                      <Label>Food & Groceries (₹)</Label>
                      <Input
                        type="number"
                        value={formData.expenses_breakdown.food}
                        onChange={(e) => handleExpenseChange("food", e.target.value)}
                        placeholder="20000"
                      />
                    </div>

                    <div>
                      <Label>Transport (₹)</Label>
                      <Input
                        type="number"
                        value={formData.expenses_breakdown.transport}
                        onChange={(e) => handleExpenseChange("transport", e.target.value)}
                        placeholder="8000"
                      />
                      <p className="text-xs text-gray-500 mt-1">Fuel, public transport, maintenance</p>
                    </div>

                    <div>
                      <Label>Entertainment (₹)</Label>
                      <Input
                        type="number"
                        value={formData.expenses_breakdown.entertainment}
                        onChange={(e) => handleExpenseChange("entertainment", e.target.value)}
                        placeholder="10000"
                      />
                      <p className="text-xs text-gray-500 mt-1">Dining out, movies, subscriptions</p>
                    </div>

                    <div>
                      <Label>Others (₹)</Label>
                      <Input
                        type="number"
                        value={formData.expenses_breakdown.others}
                        onChange={(e) => handleExpenseChange("others", e.target.value)}
                        placeholder="12000"
                      />
                      <p className="text-xs text-gray-500 mt-1">Shopping, healthcare, miscellaneous</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Insurance & Investments */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-lg mb-3">Insurance Coverage</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="life_insurance">Life Insurance Cover (₹)</Label>
                        <Input
                          id="life_insurance"
                          type="number"
                          value={formData.insurance_life_cover}
                          onChange={(e) => handleInputChange("insurance_life_cover", e.target.value)}
                          placeholder="5000000"
                        />
                      </div>

                      <div>
                        <Label htmlFor="life_premium">Annual Term Premium (₹)</Label>
                        <Input
                          id="life_premium"
                          type="number"
                          value={formData.insurance_term_premium}
                          onChange={(e) => handleInputChange("insurance_term_premium", e.target.value)}
                          placeholder="15000"
                        />
                      </div>

                      <div>
                        <Label htmlFor="health_insurance">Health Insurance Cover (₹)</Label>
                        <Input
                          id="health_insurance"
                          type="number"
                          value={formData.insurance_health_cover}
                          onChange={(e) => handleInputChange("insurance_health_cover", e.target.value)}
                          placeholder="500000"
                        />
                      </div>

                      <div>
                        <Label htmlFor="health_premium">Annual Health Premium (₹)</Label>
                        <Input
                          id="health_premium"
                          type="number"
                          value={formData.insurance_health_premium}
                          onChange={(e) => handleInputChange("insurance_health_premium", e.target.value)}
                          placeholder="12000"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <h3 className="font-semibold text-lg mb-3">Existing Investments</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="equity">Direct Equity/Stocks (₹)</Label>
                        <Input
                          id="equity"
                          type="number"
                          value={formData.existing_investments_equity}
                          onChange={(e) => handleInputChange("existing_investments_equity", e.target.value)}
                          placeholder="200000"
                        />
                      </div>

                      <div>
                        <Label htmlFor="mf">Mutual Funds (₹)</Label>
                        <Input
                          id="mf"
                          type="number"
                          value={formData.existing_investments_mf}
                          onChange={(e) => handleInputChange("existing_investments_mf", e.target.value)}
                          placeholder="300000"
                        />
                      </div>

                      <div>
                        <Label htmlFor="gold">Gold Investments (₹)</Label>
                        <Input
                          id="gold"
                          type="number"
                          value={formData.existing_investments_gold}
                          onChange={(e) => handleInputChange("existing_investments_gold", e.target.value)}
                          placeholder="100000"
                        />
                        <p className="text-xs text-gray-500 mt-1">Physical gold, Gold ETFs, SGBs</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 5: Debts & Goals */}
              {currentStep === 5 && (
                <div className="space-y-6">
                  {/* Debts Section */}
                  <div>
                    <h3 className="font-semibold text-lg mb-3">Current Debts</h3>
                    <div className="space-y-2 mb-3">
                      {formData.debts.map((debt, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium">{debt.name}</p>
                            <p className="text-sm text-gray-600">
                              ₹{(debt.amount / 100000).toFixed(1)}L @ {debt.rate}% 
                              {debt.emi > 0 && ` | EMI: ₹${(debt.emi / 1000).toFixed(0)}K`}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeDebt(index)}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                      <Input
                        placeholder="Debt name"
                        value={newDebt.name}
                        onChange={(e) => setNewDebt({...newDebt, name: e.target.value})}
                      />
                      <Input
                        type="number"
                        placeholder="Amount"
                        value={newDebt.amount}
                        onChange={(e) => setNewDebt({...newDebt, amount: e.target.value})}
                      />
                      <Input
                        type="number"
                        placeholder="Rate %"
                        value={newDebt.rate}
                        onChange={(e) => setNewDebt({...newDebt, rate: e.target.value})}
                      />
                      <Input
                        type="number"
                        placeholder="Monthly EMI"
                        value={newDebt.emi}
                        onChange={(e) => setNewDebt({...newDebt, emi: e.target.value})}
                      />
                    </div>
                    <Button
                      variant="outline"
                      className="w-full mt-2"
                      onClick={addDebt}
                    >
                      <Plus className="w-4 h-4 mr-2" /> Add Debt
                    </Button>
                  </div>

                  {/* Goals Section */}
                  <div>
                    <h3 className="font-semibold text-lg mb-3">Financial Goals</h3>
                    <div className="space-y-2 mb-3">
                      {formData.goals.map((goal, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium">{goal.name}</p>
                            <p className="text-sm text-gray-600">
                              ₹{(goal.target / 100000).toFixed(1)}L in {goal.years} years | Priority: {goal.priority}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeGoal(index)}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <div className="grid grid-cols-3 gap-2">
                        <Input
                          placeholder="Goal name"
                          value={newGoal.name}
                          onChange={(e) => setNewGoal({...newGoal, name: e.target.value})}
                        />
                        <Input
                          type="number"
                          placeholder="Target ₹"
                          value={newGoal.target}
                          onChange={(e) => setNewGoal({...newGoal, target: e.target.value})}
                        />
                        <Input
                          type="number"
                          placeholder="Years"
                          value={newGoal.years}
                          onChange={(e) => setNewGoal({...newGoal, years: e.target.value})}
                        />
                      </div>
                      <Select
                        value={newGoal.priority}
                        onValueChange={(value) => setNewGoal({...newGoal, priority: value})}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Priority" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="high">High Priority</SelectItem>
                          <SelectItem value="medium">Medium Priority</SelectItem>
                          <SelectItem value="low">Low Priority</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button
                      variant="outline"
                      className="w-full mt-2"
                      onClick={addGoal}
                    >
                      <Plus className="w-4 h-4 mr-2" /> Add Goal
                    </Button>
                  </div>

                  <div>
                    <Label>Additional Financial Goals Detail</Label>
                    <Textarea
                      value={formData.financial_goals_detail}
                      onChange={(e) => handleInputChange("financial_goals_detail", e.target.value)}
                      placeholder="E.g., Want to buy a house in 5 years, child's higher education abroad, early retirement..."
                      rows={3}
                    />
                  </div>
                </div>
              )}

              {/* Step 6: Investment Education & Preferences */}
              {currentStep === 6 && (
                <div className="space-y-6">
                  <InvestmentEducation 
                    selectedClasses={selectedAssetClasses}
                    onSelectionChange={setSelectedAssetClasses}
                  />

                  <div className="border-t pt-6">
                    <h3 className="font-semibold text-lg mb-4">Your Investment Preferences</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <Label>Risk Tolerance</Label>
                        <RadioGroup
                          value={formData.risk_tolerance.toString()}
                          onValueChange={(value) => handleInputChange("risk_tolerance", parseInt(value))}
                          className="space-y-2 mt-2"
                        >
                          {[
                            { value: "1", label: "Very Conservative", desc: "Prioritize safety, okay with lower returns" },
                            { value: "2", label: "Conservative", desc: "Mostly safe investments, some growth" },
                            { value: "3", label: "Moderate", desc: "Balanced approach to risk and return" },
                            { value: "4", label: "Aggressive", desc: "Higher risk for better long-term returns" },
                            { value: "5", label: "Very Aggressive", desc: "Maximum growth, can handle volatility" }
                          ].map((option) => (
                            <div key={option.value} className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                              <RadioGroupItem value={option.value} id={`risk-${option.value}`} />
                              <Label htmlFor={`risk-${option.value}`} className="cursor-pointer flex-1">
                                <span className="font-medium">{option.label}</span>
                                <p className="text-xs text-gray-600">{option.desc}</p>
                              </Label>
                            </div>
                          ))}
                        </RadioGroup>
                      </div>

                      <div>
                        <Label>Investment Management Preference</Label>
                        <Select
                          value={formData.investment_preference}
                          onValueChange={(value) => handleInputChange("investment_preference", value)}
                        >
                          <SelectTrigger className="mt-2">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Passive">
                              Passive (Index Funds) - Lower cost, market returns
                            </SelectItem>
                            <SelectItem value="Active">
                              Active (Managed Funds) - Higher cost, aims to beat market
                            </SelectItem>
                            <SelectItem value="None">
                              Not Sure Yet - Need guidance
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        <p className="text-xs text-gray-500 mt-2">
                          Historical data shows passive index funds (Nifty 50) have returned 12-14% annually over 10+ years with minimal costs.
                        </p>
                      </div>

                      <div>
                        <Label>Behavioral Notes & Financial Habits</Label>
                        <Textarea
                          value={formData.behavioral_notes}
                          onChange={(e) => handleInputChange("behavioral_notes", e.target.value)}
                          placeholder="E.g., I tend to panic during market downturns, I prefer automated investing, I check portfolio daily..."
                          rows={3}
                          className="mt-2"
                        />
                      </div>

                      <div className="flex items-start gap-3 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                        <Checkbox
                          id="skip_emergency"
                          checked={formData.skip_emergency_fund}
                          onCheckedChange={(checked) => handleInputChange("skip_emergency_fund", checked)}
                        />
                        <div>
                          <Label htmlFor="skip_emergency" className="cursor-pointer font-medium">
                            I already have an adequate emergency fund
                          </Label>
                          <p className="text-xs text-gray-600 mt-1">
                            ⚠️ Not recommended unless you have 6+ months expenses in easily accessible savings
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Remember:</strong> Financial planning is ongoing. Review every 4 months as life changes.
                    </AlertDescription>
                  </Alert>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-6 pt-6 border-t">
                {currentStep > 1 && (
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep(currentStep - 1)}
                  >
                    Previous
                  </Button>
                )}
                
                {currentStep < totalSteps ? (
                  <Button
                    onClick={() => setCurrentStep(currentStep + 1)}
                    className="ml-auto bg-blue-600 hover:bg-blue-700"
                    disabled={
                      (currentStep === 1 && (!formData.name || !formData.age || !formData.phone_number)) ||
                      (currentStep === 2 && (!formData.income_monthly || !formData.savings_liquid)) ||
                      (currentStep === 3 && !formData.expenses_monthly)
                    }
                  >
                    Continue <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={handlePreSubmit}
                    disabled={isSubmitting}
                    className="ml-auto bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
                  >
                    {isSubmitting ? "Generating Your Plan..." : "Generate My Complete Plan 🎯"}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* AI Voice Assistant */}
      <VoiceAssistant userProfile={formData} financialPlan={null} />
    </div>
  );
}
