import React from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Area, AreaChart, CartesianGrid } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function PortfolioAllocationChart({ allocation }) {
  const data = [
    { name: 'Equity', value: allocation.equity, color: '#3B82F6' },
    { name: 'Debt', value: allocation.debt, color: '#10B981' },
    { name: 'Gold', value: allocation.gold, color: '#F59E0B' }
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, value }) => `${name}: ${value}%`}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function FinancialHealthRadarChart({ scoreBreakdown }) {
  const data = [
    { category: 'Insurance', score: scoreBreakdown.insurance || 0, fullMark: 20 },
    { category: 'Health Cover', score: scoreBreakdown.health || 0, fullMark: 15 },
    { category: 'Emergency Fund', score: scoreBreakdown.emergency || 0, fullMark: 25 },
    { category: 'Debt Free', score: scoreBreakdown.debt || 0, fullMark: 20 },
    { category: 'Savings Rate', score: scoreBreakdown.savings || 0, fullMark: 10 },
    { category: 'Planning', score: scoreBreakdown.planning || 0, fullMark: 10 }
  ];

  return (
    <ResponsiveContainer width="100%" height={350}>
      <RadarChart data={data}>
        <PolarGrid stroke="#e5e7eb" />
        <PolarAngleAxis dataKey="category" tick={{ fill: '#6b7280', fontSize: 12 }} />
        <PolarRadiusAxis angle={90} domain={[0, 25]} tick={{ fill: '#6b7280' }} />
        <Radar name="Your Score" dataKey="score" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} />
        <Radar name="Maximum" dataKey="fullMark" stroke="#10B981" fill="#10B981" fillOpacity={0.2} />
        <Legend />
        <Tooltip />
      </RadarChart>
    </ResponsiveContainer>
  );
}

export function WealthProjectionChart({ monthlySurplus, currentWealth = 0 }) {
  const years = Array.from({ length: 21 }, (_, i) => i);
  
  const data = years.map(year => {
    const months = year * 12;
    const savingsOnly = currentWealth + (monthlySurplus * months);
    
    // Calculate compounded returns properly
    let with8Return = currentWealth;
    let with12Return = currentWealth;
    let with15Return = currentWealth;
    
    if (year > 0) {
      // Future value of current wealth
      with8Return = currentWealth * Math.pow(1.08, year);
      with12Return = currentWealth * Math.pow(1.12, year);
      with15Return = currentWealth * Math.pow(1.15, year);
      
      // Future value of monthly SIP contributions
      if (monthlySurplus > 0 && months > 0) {
        with8Return += monthlySurplus * ((Math.pow(1 + 0.08/12, months) - 1) / (0.08/12)) * (1 + 0.08/12);
        with12Return += monthlySurplus * ((Math.pow(1 + 0.12/12, months) - 1) / (0.12/12)) * (1 + 0.12/12);
        with15Return += monthlySurplus * ((Math.pow(1 + 0.15/12, months) - 1) / (0.15/12)) * (1 + 0.15/12);
      }
    }
    
    return {
      year,
      savings: Math.max(0, savingsOnly),
      debt: Math.max(0, with8Return),
      balanced: Math.max(0, with12Return),
      equity: Math.max(0, with15Return)
    };
  });

  return (
    <ResponsiveContainer width="100%" height={350}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis 
          dataKey="year" 
          label={{ value: 'Years from Now', position: 'insideBottom', offset: -5 }}
          tick={{ fill: '#6b7280' }}
        />
        <YAxis 
          label={{ value: 'Wealth (₹ Lakhs)', angle: -90, position: 'insideLeft' }}
          tickFormatter={(value) => `${(value / 100000).toFixed(0)}L`}
          tick={{ fill: '#6b7280' }}
        />
        <Tooltip 
          formatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
          contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb' }}
        />
        <Legend />
        <Area 
          type="monotone" 
          dataKey="savings" 
          stackId="1"
          stroke="#9CA3AF" 
          fill="#D1D5DB" 
          fillOpacity={0.6}
          name="Savings Only (0%)"
        />
        <Area 
          type="monotone" 
          dataKey="debt" 
          stackId="2"
          stroke="#10B981" 
          fill="#10B981" 
          fillOpacity={0.5}
          name="Debt Funds (8%)"
        />
        <Area 
          type="monotone" 
          dataKey="balanced" 
          stackId="3"
          stroke="#F59E0B" 
          fill="#F59E0B" 
          fillOpacity={0.5}
          name="Balanced (12%)"
        />
        <Area 
          type="monotone" 
          dataKey="equity" 
          stackId="4"
          stroke="#3B82F6" 
          fill="#3B82F6" 
          fillOpacity={0.5}
          name="Equity (15%)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function GoalProgressChart({ goals, monthlySurplus }) {
  const data = goals.map(goal => {
    const expectedReturn = goal.years < 3 ? 0.07 : goal.years <= 7 ? 0.11 : 0.14;
    const monthlyRate = expectedReturn / 12;
    const months = goal.years * 12;
    const requiredSIP = (goal.target * monthlyRate) / (Math.pow(1 + monthlyRate, months) - 1);
    const affordability = (requiredSIP / monthlySurplus) * 100;
    
    return {
      name: goal.name.length > 15 ? goal.name.substring(0, 15) + '...' : goal.name,
      required: requiredSIP,
      affordable: monthlySurplus * 0.8,
      years: goal.years,
      priority: goal.priority
    };
  });

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis type="number" tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}K`} />
        <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 12 }} />
        <Tooltip formatter={(value) => `₹${(value / 1000).toFixed(1)}K`} />
        <Legend />
        <Bar dataKey="required" fill="#3B82F6" name="Required SIP" radius={[0, 4, 4, 0]} />
        <Bar dataKey="affordable" fill="#10B981" name="Your Capacity (80% surplus)" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function ExpenseBreakdownChart({ expenses, totalExpense }) {
  const data = Object.entries(expenses)
    .filter(([_, value]) => value && parseFloat(value) > 0)
    .map(([category, amount]) => ({
      category: category.charAt(0).toUpperCase() + category.slice(1).replace('_', ' '),
      amount: parseFloat(amount),
      percentage: ((parseFloat(amount) / totalExpense) * 100).toFixed(1)
    }))
    .sort((a, b) => b.amount - a.amount);

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={true}
          label={({ category, percentage }) => `${category} ${percentage}%`}
          outerRadius={100}
          fill="#8884d8"
          dataKey="amount"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => `₹${(value / 1000).toFixed(1)}K`} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function SavingsVsExpenseChart({ income, expenses, surplus }) {
  const data = [
    { name: 'Income', value: income, color: '#10B981' },
    { name: 'Expenses', value: expenses, color: '#EF4444' },
    { name: 'Surplus', value: surplus, color: '#3B82F6' }
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="name" />
        <YAxis tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}K`} />
        <Tooltip formatter={(value) => `₹${(value / 1000).toFixed(1)}K`} />
        <Bar dataKey="value" radius={[8, 8, 0, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}