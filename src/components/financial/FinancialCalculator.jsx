import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calculator, TrendingUp, Home, Clock, DollarSign, TrendingDown } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";

export default function FinancialCalculators() {
  const [activeTab, setActiveTab] = useState('sip');

  // SIP Calculator
  const [sipInputs, setSipInputs] = useState({ monthly: 10000, years: 10, return: 12 });
  const [sipResult, setSipResult] = useState(null);

  const calculateSIP = () => {
    const monthlyInvestment = parseFloat(sipInputs.monthly);
    const years = parseFloat(sipInputs.years);
    const annualReturn = parseFloat(sipInputs.return) / 100;
    const monthlyRate = annualReturn / 12;
    const months = years * 12;

    const futureValue = monthlyInvestment * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
    const invested = monthlyInvestment * months;
    const returns = futureValue - invested;

    setSipResult({
      invested: invested,
      returns: returns,
      total: futureValue,
      xirr: annualReturn * 100
    });
  };

  // EMI Calculator
  const [emiInputs, setEmiInputs] = useState({ principal: 2000000, rate: 8.5, tenure: 20 });
  const [emiResult, setEmiResult] = useState(null);

  const calculateEMI = () => {
    const principal = parseFloat(emiInputs.principal);
    const annualRate = parseFloat(emiInputs.rate);
    const years = parseFloat(emiInputs.tenure);

    const monthlyRate = annualRate / 12 / 100;
    const months = years * 12;

    const emi = principal * monthlyRate * (Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    setEmiResult({
      emi: emi,
      totalPayment: totalPayment,
      totalInterest: totalInterest,
      principal: principal
    });
  };

  // Goal Calculator
  const [goalInputs, setGoalInputs] = useState({ target: 5000000, years: 10, return: 12, current: 0 });
  const [goalResult, setGoalResult] = useState(null);

  const calculateGoal = () => {
    const targetAmount = parseFloat(goalInputs.target);
    const years = parseFloat(goalInputs.years);
    const annualReturn = parseFloat(goalInputs.return) / 100;
    const currentSavings = parseFloat(goalInputs.current) || 0;

    const monthlyRate = annualReturn / 12;
    const months = years * 12;

    const fvCurrent = currentSavings * Math.pow(1 + monthlyRate, months);
    const remainingTarget = targetAmount - fvCurrent;

    const requiredSIP = remainingTarget > 0 
      ? (remainingTarget * monthlyRate) / (Math.pow(1 + monthlyRate, months) - 1)
      : 0;

    setGoalResult({
      requiredSIP: requiredSIP,
      totalInvested: (requiredSIP * months) + currentSavings,
      targetAmount: targetAmount,
      currentContribution: fvCurrent
    });
  };

  // Tax Calculator
  const [taxInputs, setTaxInputs] = useState({ 
    income: 1500000, 
    regime: 'old',
    section80C: 150000,
    section80D: 25000,
    nps: 50000
  });
  const [taxResult, setTaxResult] = useState(null);

  const calculateTax = () => {
    const grossIncome = parseFloat(taxInputs.income);
    const regime = taxInputs.regime;

    let taxableIncome = grossIncome;
    let deductions = 0;

    if (regime === 'old') {
      deductions = parseFloat(taxInputs.section80C || 0) 
                 + parseFloat(taxInputs.section80D || 0) 
                 + parseFloat(taxInputs.nps || 0);
      taxableIncome = Math.max(0, grossIncome - 50000 - deductions);
    } else {
      taxableIncome = Math.max(0, grossIncome - 50000);
    }

    let tax = 0;
    if (regime === 'old') {
      if (taxableIncome <= 250000) tax = 0;
      else if (taxableIncome <= 500000) tax = (taxableIncome - 250000) * 0.05;
      else if (taxableIncome <= 1000000) tax = 12500 + (taxableIncome - 500000) * 0.20;
      else tax = 12500 + 100000 + (taxableIncome - 1000000) * 0.30;
    } else {
      if (taxableIncome <= 300000) tax = 0;
      else if (taxableIncome <= 600000) tax = (taxableIncome - 300000) * 0.05;
      else if (taxableIncome <= 900000) tax = 15000 + (taxableIncome - 600000) * 0.10;
      else if (taxableIncome <= 1200000) tax = 15000 + 30000 + (taxableIncome - 900000) * 0.15;
      else if (taxableIncome <= 1500000) tax = 15000 + 30000 + 45000 + (taxableIncome - 1200000) * 0.20;
      else tax = 15000 + 30000 + 45000 + 60000 + (taxableIncome - 1500000) * 0.30;
    }

    const cess = tax * 0.04;
    const totalTax = tax + cess;

    setTaxResult({
      grossIncome: grossIncome,
      deductions: deductions,
      taxableIncome: taxableIncome,
      tax: totalTax,
      inHand: grossIncome - totalTax,
      effectiveRate: (totalTax / grossIncome) * 100
    });
  };

  return (
    <div className="space-y-6">
      <Card className="border-2 border-green-200 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
          <CardTitle className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-green-600" />
            Financial Calculators - Plan Your Money
          </CardTitle>
          <p className="text-sm text-gray-600">SIP, EMI, Goal & Tax calculators to plan your finances</p>
        </CardHeader>
        <CardContent className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="sip">SIP</TabsTrigger>
              <TabsTrigger value="emi">EMI</TabsTrigger>
              <TabsTrigger value="goal">Goal</TabsTrigger>
              <TabsTrigger value="tax">Tax</TabsTrigger>
            </TabsList>

            {/* SIP Calculator */}
            <TabsContent value="sip" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label>Monthly Investment (₹)</Label>
                    <Input
                      type="number"
                      value={sipInputs.monthly}
                      onChange={(e) => setSipInputs({...sipInputs, monthly: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Investment Period (Years)</Label>
                    <Input
                      type="number"
                      value={sipInputs.years}
                      onChange={(e) => setSipInputs({...sipInputs, years: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Expected Return (% per annum)</Label>
                    <Input
                      type="number"
                      step="0.1"
                      value={sipInputs.return}
                      onChange={(e) => setSipInputs({...sipInputs, return: e.target.value})}
                    />
                  </div>
                  <Button onClick={calculateSIP} className="w-full bg-green-600">
                    <Calculator className="w-4 h-4 mr-2" />
                    Calculate SIP
                  </Button>
                </div>

                {sipResult && (
                  <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300">
                    <CardContent className="p-6 space-y-4">
                      <h3 className="font-bold text-lg text-center mb-4">SIP Returns</h3>
                      
                      <div>
                        <p className="text-sm text-gray-600">Total Invested</p>
                        <p className="text-2xl font-bold text-blue-700">
                          ₹{(sipResult.invested / 100000).toFixed(2)}L
                        </p>
                      </div>

                      <div>
                        <p className="text-sm text-gray-600">Estimated Returns</p>
                        <p className="text-2xl font-bold text-green-700">
                          ₹{(sipResult.returns / 100000).toFixed(2)}L
                        </p>
                      </div>

                      <div className="pt-4 border-t-2 border-green-300">
                        <p className="text-sm text-gray-600">Maturity Value</p>
                        <p className="text-3xl font-bold text-purple-700">
                          ₹{(sipResult.total / 100000).toFixed(2)}L
                        </p>
                      </div>

                      <Progress 
                        value={(sipResult.returns / sipResult.total) * 100} 
                        className="h-3"
                      />
                      <p className="text-xs text-center text-gray-600">
                        {((sipResult.returns / sipResult.total) * 100).toFixed(1)}% returns
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            {/* EMI Calculator */}
            <TabsContent value="emi" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label>Loan Amount (₹)</Label>
                    <Input
                      type="number"
                      value={emiInputs.principal}
                      onChange={(e) => setEmiInputs({...emiInputs, principal: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Interest Rate (% per annum)</Label>
                    <Input
                      type="number"
                      step="0.1"
                      value={emiInputs.rate}
                      onChange={(e) => setEmiInputs({...emiInputs, rate: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Loan Tenure (Years)</Label>
                    <Input
                      type="number"
                      value={emiInputs.tenure}
                      onChange={(e) => setEmiInputs({...emiInputs, tenure: e.target.value})}
                    />
                  </div>
                  <Button onClick={calculateEMI} className="w-full bg-orange-600">
                    <Home className="w-4 h-4 mr-2" />
                    Calculate EMI
                  </Button>
                </div>

                {emiResult && (
                  <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-300">
                    <CardContent className="p-6 space-y-4">
                      <h3 className="font-bold text-lg text-center mb-4">EMI Breakdown</h3>
                      
                      <div>
                        <p className="text-sm text-gray-600">Monthly EMI</p>
                        <p className="text-3xl font-bold text-orange-700">
                          ₹{(emiResult.emi / 1000).toFixed(2)}K
                        </p>
                      </div>

                      <div>
                        <p className="text-sm text-gray-600">Principal Amount</p>
                        <p className="text-xl font-bold text-blue-700">
                          ₹{(emiResult.principal / 100000).toFixed(2)}L
                        </p>
                      </div>

                      <div>
                        <p className="text-sm text-gray-600">Total Interest</p>
                        <p className="text-xl font-bold text-red-700">
                          ₹{(emiResult.totalInterest / 100000).toFixed(2)}L
                        </p>
                      </div>

                      <div className="pt-4 border-t-2 border-orange-300">
                        <p className="text-sm text-gray-600">Total Payment</p>
                        <p className="text-2xl font-bold text-purple-700">
                          ₹{(emiResult.totalPayment / 100000).toFixed(2)}L
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            {/* Goal Calculator */}
            <TabsContent value="goal" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label>Target Amount (₹)</Label>
                    <Input
                      type="number"
                      value={goalInputs.target}
                      onChange={(e) => setGoalInputs({...goalInputs, target: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Time Period (Years)</Label>
                    <Input
                      type="number"
                      value={goalInputs.years}
                      onChange={(e) => setGoalInputs({...goalInputs, years: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Expected Return (% per annum)</Label>
                    <Input
                      type="number"
                      step="0.1"
                      value={goalInputs.return}
                      onChange={(e) => setGoalInputs({...goalInputs, return: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Current Savings (₹)</Label>
                    <Input
                      type="number"
                      value={goalInputs.current}
                      onChange={(e) => setGoalInputs({...goalInputs, current: e.target.value})}
                    />
                  </div>
                  <Button onClick={calculateGoal} className="w-full bg-purple-600">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Calculate Goal
                  </Button>
                </div>

                {goalResult && (
                  <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-300">
                    <CardContent className="p-6 space-y-4">
                      <h3 className="font-bold text-lg text-center mb-4">Required SIP</h3>
                      
                      <div>
                        <p className="text-sm text-gray-600">Monthly SIP Needed</p>
                        <p className="text-3xl font-bold text-purple-700">
                          ₹{(goalResult.requiredSIP / 1000).toFixed(2)}K
                        </p>
                      </div>

                      <div>
                        <p className="text-sm text-gray-600">Total Investment</p>
                        <p className="text-xl font-bold text-blue-700">
                          ₹{(goalResult.totalInvested / 100000).toFixed(2)}L
                        </p>
                      </div>

                      <div className="pt-4 border-t-2 border-purple-300">
                        <p className="text-sm text-gray-600">Target Amount</p>
                        <p className="text-2xl font-bold text-green-700">
                          ₹{(goalResult.targetAmount / 100000).toFixed(2)}L
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            {/* Tax Calculator */}
            <TabsContent value="tax" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label>Annual Income (₹)</Label>
                    <Input
                      type="number"
                      value={taxInputs.income}
                      onChange={(e) => setTaxInputs({...taxInputs, income: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Tax Regime</Label>
                    <select
                      value={taxInputs.regime}
                      onChange={(e) => setTaxInputs({...taxInputs, regime: e.target.value})}
                      className="w-full p-2 border rounded"
                    >
                      <option value="old">Old Regime (with deductions)</option>
                      <option value="new">New Regime (no deductions)</option>
                    </select>
                  </div>

                  {taxInputs.regime === 'old' && (
                    <>
                      <div>
                        <Label>Section 80C (₹)</Label>
                        <Input
                          type="number"
                          value={taxInputs.section80C}
                          onChange={(e) => setTaxInputs({...taxInputs, section80C: e.target.value})}
                        />
                        <p className="text-xs text-gray-600 mt-1">Max ₹1.5L</p>
                      </div>
                      <div>
                        <Label>Section 80D (₹)</Label>
                        <Input
                          type="number"
                          value={taxInputs.section80D}
                          onChange={(e) => setTaxInputs({...taxInputs, section80D: e.target.value})}
                        />
                        <p className="text-xs text-gray-600 mt-1">Max ₹25K</p>
                      </div>
                      <div>
                        <Label>NPS 80CCD(1B) (₹)</Label>
                        <Input
                          type="number"
                          value={taxInputs.nps}
                          onChange={(e) => setTaxInputs({...taxInputs, nps: e.target.value})}
                        />
                        <p className="text-xs text-gray-600 mt-1">Max ₹50K</p>
                      </div>
                    </>
                  )}

                  <Button onClick={calculateTax} className="w-full bg-red-600">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Calculate Tax
                  </Button>
                </div>

                {taxResult && (
                  <Card className="bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-300">
                    <CardContent className="p-6 space-y-4">
                      <h3 className="font-bold text-lg text-center mb-4">Tax Summary</h3>
                      
                      <div>
                        <p className="text-sm text-gray-600">Gross Income</p>
                        <p className="text-xl font-bold text-blue-700">
                          ₹{(taxResult.grossIncome / 100000).toFixed(2)}L
                        </p>
                      </div>

                      {taxResult.deductions > 0 && (
                        <div>
                          <p className="text-sm text-gray-600">Deductions</p>
                          <p className="text-xl font-bold text-green-700">
                            - ₹{(taxResult.deductions / 100000).toFixed(2)}L
                          </p>
                        </div>
                      )}

                      <div className="pt-4 border-t-2 border-red-300">
                        <p className="text-sm text-gray-600">Total Tax</p>
                        <p className="text-3xl font-bold text-red-700">
                          ₹{(taxResult.tax / 1000).toFixed(2)}K
                        </p>
                        <p className="text-xs text-gray-600">
                          Rate: {taxResult.effectiveRate.toFixed(2)}%
                        </p>
                      </div>

                      <div>
                        <p className="text-sm text-gray-600">In-Hand Income</p>
                        <p className="text-2xl font-bold text-green-700">
                          ₹{(taxResult.inHand / 100000).toFixed(2)}L
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}