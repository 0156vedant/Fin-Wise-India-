import React from 'react';
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, CheckCircle } from "lucide-react";

export function validateFinancialData(formData) {
  const missingData = [];
  const suggestions = [];

  // Critical missing data
  if (!formData.insurance_life_cover || formData.insurance_life_cover < 100000) {
    missingData.push({
      field: "insurance_life_cover",
      label: "Life Insurance Cover",
      reason: "Essential for family protection",
      severity: "critical",
      suggestion: `Recommended: ₹${((formData.income_monthly * 12 * 10) / 100000).toFixed(0)}L (10x annual income)`
    });
  }

  if (!formData.insurance_health_cover || formData.insurance_health_cover < 500000) {
    missingData.push({
      field: "insurance_health_cover",
      label: "Health Insurance Cover",
      reason: "Medical emergencies can wipe out savings",
      severity: "critical",
      suggestion: "Minimum ₹10L for family coverage"
    });
  }

  if (!formData.savings_liquid || formData.savings_liquid < formData.expenses_monthly * 3) {
    missingData.push({
      field: "savings_liquid",
      label: "Emergency Fund",
      reason: "Financial safety net is incomplete",
      severity: "high",
      suggestion: `Need ₹${((formData.expenses_monthly * 6) / 100000).toFixed(1)}L (6 months expenses)`
    });
  }

  // Important but not critical
  if (!formData.risk_tolerance) {
    suggestions.push({
      field: "risk_tolerance",
      label: "Risk Tolerance",
      reason: "Helps customize investment strategy",
      severity: "medium"
    });
  }

  if (!formData.goals || formData.goals.length === 0) {
    suggestions.push({
      field: "goals",
      label: "Financial Goals",
      reason: "Goals drive your investment plan",
      severity: "medium"
    });
  }

  if (!formData.existing_investments_equity && !formData.existing_investments_mf) {
    suggestions.push({
      field: "existing_investments",
      label: "Current Investments",
      reason: "Understand your starting point",
      severity: "low"
    });
  }

  if (!formData.expenses_breakdown || Object.values(formData.expenses_breakdown).every(v => !v)) {
    suggestions.push({
      field: "expenses_breakdown",
      label: "Expense Breakdown",
      reason: "Identify optimization opportunities",
      severity: "low"
    });
  }

  return { missingData, suggestions, isComplete: missingData.length === 0 };
}

export default function DataValidatorPopup({ formData, onUpdate, onProceed }) {
  const [editedData, setEditedData] = React.useState({ ...formData });
  const validation = validateFinancialData(editedData);

  const handleUpdate = (field, value) => {
    setEditedData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    onUpdate(editedData);
    if (validation.isComplete) {
      onProceed();
    }
  };

  return (
    <Card className="border-2 border-orange-300 shadow-2xl">
      <CardHeader className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="w-6 h-6" />
          Complete Your Profile for Better Plan
        </CardTitle>
        <p className="text-white/90 text-sm">
          {validation.missingData.length > 0 
            ? `${validation.missingData.length} critical items need attention` 
            : "Great! All critical data provided"}
        </p>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {/* Critical Missing Data */}
        {validation.missingData.length > 0 && (
          <div>
            <h3 className="font-bold text-lg mb-3 text-red-700">🚨 Critical Information Missing</h3>
            <div className="space-y-4">
              {validation.missingData.map((item, index) => (
                <div key={index} className="p-4 bg-red-50 border-2 border-red-300 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-red-900">{item.label}</p>
                      <p className="text-sm text-red-700">{item.reason}</p>
                      <p className="text-xs text-gray-600 mt-1">💡 {item.suggestion}</p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <Label htmlFor={item.field}>Enter {item.label}</Label>
                    <Input
                      id={item.field}
                      type="number"
                      value={editedData[item.field] || ''}
                      onChange={(e) => handleUpdate(item.field, e.target.value)}
                      placeholder={item.suggestion}
                      className="mt-1"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Suggestions */}
        {validation.suggestions.length > 0 && (
          <div>
            <h3 className="font-bold text-lg mb-3 text-yellow-700">💡 Recommended to Add</h3>
            <div className="space-y-3">
              {validation.suggestions.map((item, index) => (
                <Alert key={index} className="bg-yellow-50 border-yellow-300">
                  <AlertDescription>
                    <p className="font-medium text-yellow-900">{item.label}</p>
                    <p className="text-sm text-yellow-700">{item.reason}</p>
                  </AlertDescription>
                </Alert>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4 border-t">
          <Button
            onClick={handleSave}
            className={`flex-1 ${validation.isComplete ? 'bg-green-600 hover:bg-green-700' : 'bg-orange-600 hover:bg-orange-700'}`}
          >
            {validation.isComplete ? (
              <>
                <CheckCircle className="w-4 h-4 mr-2" />
                All Set - Generate Perfect Plan
              </>
            ) : (
              <>
                Save & Continue Anyway
              </>
            )}
          </Button>
        </div>

        {!validation.isComplete && (
          <Alert className="bg-blue-50 border-blue-300">
            <AlertDescription className="text-sm">
              ℹ️ <strong>Note:</strong> You can proceed without completing all fields, but providing complete data 
              helps create a more accurate and personalized financial plan with better investment recommendations.
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}