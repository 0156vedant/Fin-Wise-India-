import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Shield } from "lucide-react";

const assetClassData = [
  {
    name: "Equity (Stocks/Mutual Funds)",
    icon: TrendingUp,
    color: "blue",
    historicalReturns: {
      "1 Year": "15-25%",
      "3 Years": "12-18%",
      "5 Years": "14-16%",
      "10 Years": "12-14%"
    },
    risk: "High",
    volatility: "Can drop 20-30% in bad years",
    bestFor: "Long-term goals (>7 years)",
    examples: "Nifty 50, Mutual Funds, Direct Stocks"
  },
  {
    name: "Debt (Bonds/Fixed Income)",
    icon: Shield,
    color: "green",
    historicalReturns: {
      "1 Year": "6-8%",
      "3 Years": "6-7%",
      "5 Years": "7-8%",
      "10 Years": "7-9%"
    },
    risk: "Low to Moderate",
    volatility: "Stable, 1-3% fluctuation",
    bestFor: "Short to medium-term goals (3-7 years)",
    examples: "Debt Funds, FDs, Bonds, PPF"
  },
  {
    name: "Gold",
    icon: TrendingUp,
    color: "yellow",
    historicalReturns: {
      "1 Year": "8-15%",
      "3 Years": "10-12%",
      "5 Years": "8-10%",
      "10 Years": "9-11%"
    },
    risk: "Moderate",
    volatility: "5-10% annual fluctuation",
    bestFor: "Portfolio diversification (5-10%)",
    examples: "Gold ETFs, Sovereign Gold Bonds, Digital Gold"
  },
  {
    name: "Real Estate",
    icon: TrendingUp,
    color: "purple",
    historicalReturns: {
      "1 Year": "3-8%",
      "3 Years": "5-10%",
      "5 Years": "7-12%",
      "10 Years": "8-12%"
    },
    risk: "Moderate to High",
    volatility: "Illiquid, location dependent",
    bestFor: "Long-term wealth, requires large capital",
    examples: "Residential, Commercial, REITs"
  }
];

export default function InvestmentEducation({ selectedClasses = [], onSelectionChange }) {
  const getColorClasses = (color) => {
    const colors = {
      blue: "bg-blue-50 border-blue-300 text-blue-800",
      green: "bg-green-50 border-green-300 text-green-800",
      yellow: "bg-yellow-50 border-yellow-300 text-yellow-800",
      purple: "bg-purple-50 border-purple-300 text-purple-800"
    };
    return colors[color];
  };

  const getRiskColor = (risk) => {
    if (risk === "Low" || risk === "Low to Moderate") return "bg-green-100 text-green-800";
    if (risk === "Moderate") return "bg-yellow-100 text-yellow-800";
    return "bg-red-100 text-red-800";
  };

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <h3 className="font-semibold text-blue-900 mb-2">📚 Understanding Asset Classes</h3>
        <p className="text-sm text-blue-800">
          Different investments have different return potential and risk levels. Select the ones you're interested in learning about.
          These are historical averages - actual returns can vary significantly.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {assetClassData.map((asset, index) => (
          <Card 
            key={index} 
            className={`border-2 cursor-pointer transition-all ${
              selectedClasses.includes(asset.name) 
                ? 'border-blue-500 shadow-lg' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => {
              if (selectedClasses.includes(asset.name)) {
                onSelectionChange(selectedClasses.filter(c => c !== asset.name));
              } else {
                onSelectionChange([...selectedClasses, asset.name]);
              }
            }}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`p-2 rounded-lg ${getColorClasses(asset.color)}`}>
                    <asset.icon className="w-5 h-5" />
                  </div>
                  <CardTitle className="text-lg">{asset.name}</CardTitle>
                </div>
                <Badge className={getRiskColor(asset.risk)}>
                  {asset.risk} Risk
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs text-gray-600 mb-2">Historical Returns (India)</p>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(asset.historicalReturns).map(([period, return_val]) => (
                    <div key={period} className="text-xs">
                      <span className="text-gray-600">{period}:</span>
                      <span className="font-semibold ml-1 text-green-700">{return_val}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="pt-2 border-t">
                <p className="text-xs text-gray-600">
                  <strong>Best for:</strong> {asset.bestFor}
                </p>
              </div>
              
              <div className="text-xs text-gray-500">
                <strong>Examples:</strong> {asset.examples}
              </div>
              
              <div className="text-xs text-orange-600 bg-orange-50 p-2 rounded">
                <strong>Volatility:</strong> {asset.volatility}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-4">
        <p className="text-sm text-red-800">
          ⚠️ <strong>Important:</strong> Past performance does not guarantee future returns. 
          All investments carry risk. Market conditions, economic factors, and global events can significantly impact returns.
        </p>
      </div>
    </div>
  );
}