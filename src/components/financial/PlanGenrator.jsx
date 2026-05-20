
import { addMonths, format } from 'date-fns';

export function generateFinancialPlan(userData) {
  const {
    name,
    age,
    dependents,
    income_monthly,
    income_annual_bonus = 0,
    expenses_monthly,
    savings_liquid,
    savings_fd = 0,
    savings_ppf = 0,
    existing_investments_equity = 0,
    existing_investments_mf = 0,
    existing_investments_gold = 0,
    debts = [],
    goals = [],
    insurance_life_cover,
    insurance_health_cover,
    risk_tolerance,
    investment_preference,
    skip_emergency_fund,
    tax_regime = "old"
  } = userData;

  const monthly_surplus = income_monthly - expenses_monthly;
  const total_savings = savings_liquid + savings_fd + savings_ppf;
  const total_investments = existing_investments_equity + existing_investments_mf + existing_investments_gold;
  const total_wealth = total_savings + total_investments;
  
  const actionPlan = [];
  let currentPriority = 0;

  // Deep Financial Analysis
  const analysis = {
    savings_rate: ((monthly_surplus / income_monthly) * 100).toFixed(1),
    debt_to_income: debts.reduce((sum, d) => sum + (d.emi || 0), 0) / income_monthly,
    investment_ratio: total_investments / total_wealth,
    years_to_retirement: 60 - age,
    recommended_equity_allocation: Math.min(80, Math.max(30, 100 - age)),
  };

  // Priority 0: Insurance Analysis
  const idealLifeCover = (income_monthly * 12) * (60 - age);
  if (dependents > 0 && insurance_life_cover < idealLifeCover * 0.75) {
    const additionalCover = idealLifeCover - insurance_life_cover;
    const estimatedPremium = (additionalCover / 1000000) * 500;
    
    actionPlan.push({
      priority: currentPriority,
      title: "🚨 CRITICAL: Secure Your Family's Future",
      details: `Your current life insurance cover of ₹${(insurance_life_cover / 10000000).toFixed(1)}Cr is inadequate. You need ₹${(idealLifeCover / 10000000).toFixed(1)}Cr total. Get additional term cover of ₹${(additionalCover / 10000000).toFixed(1)}Cr. Estimated annual premium: ₹${(estimatedPremium / 1000).toFixed(0)}K. This is your family's financial safety net.`,
      status: "pending",
      timeline: "Immediate - Within 1 week",
      category: "insurance",
      action_items: [
        "Compare term plans on PolicyBazaar or Coverfox",
        "Opt for plans with claim settlement ratio >95%",
        "Consider LIC, HDFC Life, ICICI Prudential",
        "Choose 30-40 year term for maximum protection"
      ],
      monthly_impact: (estimatedPremium / 12).toFixed(0)
    });
  }

  if (insurance_health_cover < 1500000) {
    const additionalHealth = 1500000 - insurance_health_cover;
    const estimatedPremium = (age < 35 ? 8000 : 12000);
    
    actionPlan.push({
      priority: currentPriority,
      title: "🏥 CRITICAL: Increase Health Insurance",
      details: `Medical inflation is 12-15% annually. Your current ₹${(insurance_health_cover / 100000).toFixed(1)}L cover is insufficient. Get a super top-up plan of ₹${(additionalHealth / 100000).toFixed(0)}L. Estimated premium: ₹${(estimatedPremium / 12 / 1000).toFixed(0)}K/month.`,
      status: "pending",
      timeline: "Immediate - Within 2 weeks",
      category: "insurance",
      action_items: [
        "Get super top-up from Niva Bupa or Care Health",
        "Look for plans with no room rent capping",
        "Ensure coverage includes pre-existing diseases",
        "Add parents if they're your dependents"
      ],
      monthly_impact: (estimatedPremium / 12).toFixed(0)
    });
  }

  // Priority 1: Emergency Fund
  const emergency_fund_target = 6 * expenses_monthly;
  const emergency_fund_status = savings_liquid >= emergency_fund_target;
  
  if (!skip_emergency_fund && !emergency_fund_status) {
    currentPriority++;
    const shortfall = emergency_fund_target - savings_liquid;
    const monthsToFund = monthly_surplus > 0 ? Math.ceil(shortfall / monthly_surplus) : Infinity; // Handle zero or negative surplus
    
    actionPlan.push({
      priority: currentPriority,
      title: "💰 Build Your Emergency Fund",
      details: `You need ₹${(emergency_fund_target / 100000).toFixed(1)}L (6 months expenses). Current: ₹${(savings_liquid / 100000).toFixed(1)}L. Allocate ₹${(monthly_surplus / 1000).toFixed(0)}K/month to reach target in ${monthsToFund === Infinity ? 'N/A (Increase surplus)' : `${monthsToFund} months`}.`,
      status: "pending",
      timeline: `${monthsToFund === Infinity ? 'Immediate - Increase surplus' : `${monthsToFund} months`}`,
      category: "emergency_fund",
      action_items: [
        "Keep in high-yield savings account (4-6% interest)",
        "Or split between savings + liquid fund",
        "Consider HDFC Liquid Fund or ICICI Liquid Fund",
        "Ensure instant withdrawal facility",
        "Don't invest emergency fund in equity"
      ],
      monthly_impact: monthly_surplus
    });
  }

  // Priority 2: High-Interest Debt vs Investment Analysis
  const highInterestDebts = debts.filter(d => d.rate > 10).sort((a, b) => b.rate - a.rate);
  const moderateDebts = debts.filter(d => d.rate >= 7 && d.rate <= 10);
  const lowInterestDebts = debts.filter(d => d.rate < 7);

  if ((skip_emergency_fund || emergency_fund_status) && highInterestDebts.length > 0) {
    currentPriority++;
    
    highInterestDebts.forEach((debt, index) => {
      const extraPaymentCapacity = monthly_surplus + (debt.emi || 0); // Assuming EMI is already factored into surplus or is additional capacity
      const monthsToClear = extraPaymentCapacity > 0 ? Math.ceil(debt.amount / extraPaymentCapacity) : Infinity;
      const totalInterest = debt.amount * (debt.rate / 100) * (monthsToClear / 12); // Simplified interest calculation
      const expectedEquityReturn = 14; // Long-term equity returns
      
      // Investment vs Debt Payoff Comparison
      const comparisonNote = debt.rate > expectedEquityReturn 
        ? `💡 SMART MOVE: Paying off this ${debt.rate}% debt is BETTER than investing in equity (14% returns). You're guaranteed a ${debt.rate}% "return" by eliminating this debt!`
        : `⚖️ CLOSE CALL: This ${debt.rate}% debt is close to equity returns (14%). However, debt payoff is GUARANTEED while equity returns fluctuate. Recommended: Pay off debt first for peace of mind.`;
      
      actionPlan.push({
        priority: currentPriority,
        title: `💳 Clear High-Interest Debt: ${debt.name}`,
        details: `Outstanding: ₹${(debt.amount / 100000).toFixed(1)}L @ ${debt.rate}%. You're losing ₹${(totalInterest / 1000).toFixed(0)}K in interest. ${comparisonNote} Time to clear: ${monthsToClear === Infinity ? 'N/A (Increase payment capacity)' : `${monthsToClear} months`}.`,
        status: "pending",
        timeline: `${monthsToClear === Infinity ? 'Immediate - Increase payment capacity' : `${monthsToClear} months`}`,
        category: "debt",
        action_items: [
          "Pay minimum on all debts, extra on this one",
          "Consider balance transfer if available at lower rate",
          "Stop new charges on this credit card",
          "Set up auto-debit for EMI + extra payment",
          `Allocate ₹${(extraPaymentCapacity / 1000).toFixed(0)}K monthly`
        ],
        monthly_impact: extraPaymentCapacity,
        savings_potential: totalInterest,
        investment_comparison: {
          debt_rate: debt.rate,
          equity_return: expectedEquityReturn,
          recommendation: debt.rate > 12 ? "Pay debt first" : "Consider both - 70% debt, 30% invest"
        }
      });
    });
  }

  // Priority 3: Split Strategy for Moderate Debts (if applicable)
  currentPriority++;
  
  let investmentSurplus = monthly_surplus;
  
  // If there are moderate debts, suggest split approach
  if (moderateDebts.length > 0 && (skip_emergency_fund || emergency_fund_status)) {
    // Check if high-interest debts are cleared/managed first
    const hasHighInterestDebtActions = actionPlan.some(a => a.category === 'debt' && a.priority === 2);
    if (!hasHighInterestDebtActions) { // Only propose split if high-interest debts are not being prioritized or don't exist
      const totalModerateDebt = moderateDebts.reduce((sum, d) => sum + d.amount, 0); // Not directly used but good for context
      const splitNote = `📊 BALANCED STRATEGY: Your moderate debts (7-10% interest) are close to equity returns. We recommend a SPLIT approach:\n\n60% towards debt clearance (₹${(investmentSurplus * 0.6 / 1000).toFixed(0)}K) - Guaranteed savings\n40% towards investments (₹${(investmentSurplus * 0.4 / 1000).toFixed(0)}K) - Long-term wealth building`;
      
      actionPlan.push({
        priority: currentPriority,
        title: `⚖️ Split Strategy: Debt + Investment`,
        details: splitNote,
        status: "pending",
        timeline: "Ongoing - Review quarterly",
        category: "debt_investment_balance",
        action_items: [
          `Allocate ₹${(investmentSurplus * 0.6 / 1000).toFixed(0)}K towards debt prepayment`,
          `Start SIPs worth ₹${(investmentSurplus * 0.4 / 1000).toFixed(0)}K for wealth building`,
          "Adjust ratio based on your comfort level",
          "Increase investment allocation as debts reduce"
        ],
        monthly_impact: investmentSurplus
      });
      
      investmentSurplus = investmentSurplus * 0.4; // For calculating SIP recommendations
    }
  }

  // Priority 4: Core Investment Portfolio (ALWAYS INCLUDED - CRITICAL FIX)
  currentPriority++;
  
  if (investmentSurplus > 0) {
    // Generate full investment plan
    const coreInvestmentPlan = generateCoreInvestmentPlan(userData, investmentSurplus, analysis);
    actionPlan.push(...coreInvestmentPlan.map(plan => ({ ...plan, priority: currentPriority })));
  } else if (monthly_surplus <= 0) {
    // NO SURPLUS - Still provide investment guidance
    actionPlan.push({
      priority: currentPriority,
      title: "⚠️ URGENT: Create Surplus for Investments",
      details: `Currently you have NO monthly surplus (Income: ₹${(income_monthly/1000).toFixed(0)}K, Expenses: ₹${(expenses_monthly/1000).toFixed(0)}K). Without surplus, you cannot build wealth. This is CRITICAL to fix immediately!`,
      status: "pending",
      timeline: "Immediate action required",
      category: "investment_blocked",
      action_items: [
        "🔴 INCREASE INCOME: Negotiate raise, side hustle, freelancing, upskilling",
        "🔴 REDUCE EXPENSES: Cut non-essential spending by 10-20%",
        "🎯 TARGET: Create at least ₹10-15K monthly surplus",
        "📊 Review expense breakdown - find optimization areas",
        "💡 Once you have surplus, come back to update your plan"
      ],
      monthly_impact: 0,
      investment_strategy: "🎯 FIRST PRIORITY: Creating monthly surplus is foundation of wealth building. No surplus = No investments = No financial freedom. Focus on increasing the gap between income and expenses.",
      what_you_miss: [
        `Miss out on ₹${((10000 * ((Math.pow(1 + 0.14/12, 120) - 1) / (0.14/12))) / 100000).toFixed(1)}L in 10 years (if you had ₹10K surplus)`,
        `Miss out on ₹${((10000 * ((Math.pow(1 + 0.14/12, 240) - 1) / (0.14/12))) / 10000000).toFixed(2)}Cr in 20 years`,
        "Every month without surplus = Permanent wealth loss due to missed compounding"
      ]
    });
  } else {
    // VERY SMALL SURPLUS - Provide starter investment plan
    actionPlan.push({
      priority: currentPriority,
      title: "💰 Start Small - Build Investment Habit",
      details: `Your surplus is small (₹${(monthly_surplus/1000).toFixed(1)}K/month), but START NOW! Even ₹500-1000 SIP compounds over decades. Focus on increasing surplus while building investment discipline.`,
      status: "pending",
      timeline: "Start immediately, increase gradually",
      category: "investment_starter",
      recommended_funds: [
        {
          name: "Nifty 50 Index Fund (HDFC/UTI)",
          sip_amount: Math.min(monthly_surplus, 1000), // Adjusted property name for clarity
          returns: "12-14% long-term",
          risk: "High",
          why: "Start with India's top 50 companies, lowest cost, proven returns"
        }
      ],
      action_items: [
        `Start SIP of ₹${Math.min(monthly_surplus, 1000)}/month in Nifty 50 Index Fund`,
        "Use Zerodha Coin or Groww for zero-commission investing",
        "Set up auto-debit - automation ensures consistency",
        "🎯 PRIMARY GOAL: Increase surplus to ₹10K+ through income growth",
        "Once surplus increases, diversify into more funds"
      ],
      monthly_impact: Math.min(monthly_surplus, 1000),
      investment_strategy: "🌱 STARTING PHASE: Build habit first, scale later. Even ₹1000/month for 30 years = ₹3.5Cr @ 12% returns!",
      expected_outcomes: [
        `After 10 years @ 14%: ₹${((Math.min(monthly_surplus, 1000) * ((Math.pow(1 + 0.14/12, 120) - 1) / (0.14/12))) / 100000).toFixed(2)}L`,
        `After 20 years @ 14%: ₹${((Math.min(monthly_surplus, 1000) * ((Math.pow(1 + 0.14/12, 240) - 1) / (0.14/12))) / 10000000).toFixed(2)}Cr`,
        `After 30 years @ 14%: ₹${((Math.min(monthly_surplus, 1000) * ((Math.pow(1 + 0.14/12, 360) - 1) / (0.14/12))) / 10000000).toFixed(2)}Cr`
      ]
    });
  }

  // Priority 5: Goal-Based Investing
  if (goals && goals.length > 0) {
    currentPriority++;
    const goalBasedPlans = generateGoalBasedInvestments(goals, monthly_surplus, investment_preference);
    actionPlan.push(...goalBasedPlans.map(plan => ({ ...plan, priority: currentPriority })));
  }

  // If no goals, suggest creating some
  if (!goals || goals.length === 0) {
    actionPlan.push({
      priority: currentPriority + 1,
      title: "🎯 Define Your Financial Goals",
      details: "You haven't set specific financial goals yet. Having clear goals makes investing more purposeful and helps you stay disciplined.",
      status: "pending",
      timeline: "Within 1 week",
      category: "planning",
      action_items: [
        "Think about major life events: house, car, child education, retirement",
        "Set realistic timelines and target amounts",
        "Prioritize goals by importance",
        "Update your plan with these goals for customized SIP recommendations"
      ],
      suggested_goals: [
        "Emergency Fund: ₹3-6L (Already covered above)",
        "Child Higher Education: ₹30-50L (15-20 years)",
        "House Down Payment: ₹20-30L (5-10 years)",
        "Retirement Corpus: ₹2-5Cr (25-30 years)",
        "Dream Vacation: ₹2-5L (2-3 years)"
      ]
    });
  }

  // Low Interest Debt Analysis (<7%) - This remains a lower priority, so place it after investment setup
  // It's a strategic suggestion rather than an urgent action to spend surplus on.
  if (lowInterestDebts.length > 0) {
    const analysisNote = lowInterestDebts.map(d => 
      `🎉 GREAT NEWS: Your ${d.name} at ${d.rate}% is EXCELLENT debt! This rate is LOWER than inflation (6-7%) and WAY LOWER than equity returns (14%).

💡 RECOMMENDATION: DON'T prepay this debt! Instead, INVEST your surplus. You'll earn 14% while paying only ${d.rate}% - that's a 7-8% profit spread!`
    ).join('\n\n');
    
    actionPlan.push({
      priority: currentPriority + 3, // Give it a high priority number so it appears later
      title: `✨ Smart Debt Strategy: Keep Low-Interest Debts`,
      details: analysisNote,
      status: "pending",
      timeline: "Continue as planned",
      category: "strategic_debt",
      action_items: [
        "Continue paying regular EMIs on low-interest debts",
        "DO NOT prepay these loans",
        "Use surplus for investments instead",
        "You're essentially getting cheap money to invest!"
      ]
    });
  }

  // Portfolio Allocation
  let equity = analysis.recommended_equity_allocation;
  if (risk_tolerance <= 2) equity = Math.max(30, equity - 20);
  if (risk_tolerance >= 4) equity = Math.min(80, equity + 10);
  
  const debt = Math.max(15, Math.min(40, 100 - equity - 10)); // Ensure debt is at least 15%, max 40% and allows for some gold
  const gold = 100 - equity - debt; // Remaining for gold

  // Calculate Financial Health Score
  let healthScore = 0;
  const scoreBreakdown = {};
  
  if (insurance_life_cover >= idealLifeCover * 0.75) {
    healthScore += 20;
    scoreBreakdown.insurance_life = 20;
  } else {
    scoreBreakdown.insurance_life = Math.min(20, (insurance_life_cover / (idealLifeCover * 0.75)) * 20);
    healthScore += scoreBreakdown.insurance_life;
  }
  
  if (insurance_health_cover >= 1500000) {
    healthScore += 15;
    scoreBreakdown.insurance_health = 15;
  } else {
    scoreBreakdown.insurance_health = Math.min(15, (insurance_health_cover / 1500000) * 15);
    healthScore += scoreBreakdown.insurance_health;
  }
  
  if (emergency_fund_status) {
    healthScore += 25;
    scoreBreakdown.emergency = 25;
  } else {
    scoreBreakdown.emergency = Math.min(25, (savings_liquid / emergency_fund_target) * 25);
    healthScore += scoreBreakdown.emergency;
  }
  
  if (highInterestDebts.length === 0) {
    healthScore += 20;
    scoreBreakdown.debt = 20;
  } else {
    const totalHighInterestDebt = highInterestDebts.reduce((sum, d) => sum + d.amount, 0);
    scoreBreakdown.debt = Math.max(0, 20 - (totalHighInterestDebt / (income_monthly * 12)) * 20); // Scale debt based on annual income
    healthScore += scoreBreakdown.debt;
  }
  
  if (monthly_surplus > 0 && monthly_surplus / income_monthly > 0.2) {
    healthScore += 10;
    scoreBreakdown.savings_rate = 10;
  } else {
    scoreBreakdown.savings_rate = Math.min(10, (monthly_surplus / income_monthly) * 50);
    healthScore += scoreBreakdown.savings_rate;
  }
  
  // Check if at least one goal has an investment action, or if core investments are recommended.
  const hasInvestmentActions = actionPlan.some(a => a.category === 'investment' || a.category === 'investment_core' || a.category === 'goal_investment');
  if (hasInvestmentActions) {
    healthScore += 10;
    scoreBreakdown.planning = 10;
  } else {
    // If no explicit goals or core investments, but there's some surplus and not just debt
    if (monthly_surplus > 0 && highInterestDebts.length === 0) {
      scoreBreakdown.planning = 5;
      healthScore += 5;
    } else {
      scoreBreakdown.planning = 0;
    }
  }


  // Investment Guidance
  const investmentGuidance = generateInvestmentGuidance(userData, analysis, monthly_surplus);

  return {
    user_name: name,
    financial_health_score: Math.round(healthScore),
    score_breakdown: scoreBreakdown,
    analysis: analysis,
    summary: {
      monthly_surplus,
      total_wealth,
      total_savings,
      total_investments,
      emergency_fund_status: {
        current: savings_liquid,
        target: emergency_fund_target,
        is_funded: emergency_fund_status
      }
    },
    action_plan: actionPlan,
    portfolio_allocation: {
      equity: Math.round(equity),
      debt: Math.round(debt),
      gold: Math.round(gold)
    },
    investment_guidance: investmentGuidance,
    next_review_date: format(addMonths(new Date(), 4), 'yyyy-MM-dd')
  };
}

// NEW: Generate Core Investment Portfolio
function generateCoreInvestmentPlan(userData, availableSurplus, analysis) {
  const { age, risk_tolerance, investment_preference } = userData;
  const coreActions = [];
  
  // Determine allocation based on risk and age
  let equityPercent = Math.min(80, Math.max(30, 100 - age));
  if (risk_tolerance <= 2) equityPercent = Math.max(30, equityPercent - 20); // Reduce equity for lower risk
  if (risk_tolerance >= 4) equityPercent = Math.min(80, equityPercent + 10); // Increase equity for higher risk
  
  let debtPercent = Math.max(15, Math.min(40, 100 - equityPercent - 10)); // Min 15% debt, max 40%, leaving space for 10% gold
  let goldPercent = 100 - equityPercent - debtPercent;

  // Adjust if gold became negative or too low due to other caps
  if (goldPercent < 5) {
    goldPercent = 5; // Ensure minimum 5% gold
    const remainingForEquityDebt = 100 - goldPercent;
    equityPercent = Math.min(remainingForEquityDebt - debtPercent, equityPercent); // Prioritize debt, then equity
    if (equityPercent < 30) { // If equity went too low, reduce debt
      equityPercent = 30;
      debtPercent = remainingForEquityDebt - equityPercent;
    }
  }
  
  if (availableSurplus <= 0) {
      return []; // No surplus, no core investment plan
  }

  const equityAmount = availableSurplus * (equityPercent / 100);
  const debtAmount = availableSurplus * (debtPercent / 100);
  const goldAmount = availableSurplus * (goldPercent / 100);

  // EQUITY INVESTMENT PLAN
  if (equityAmount >= 200) { // Lower minimum threshold
    const equityFunds = investment_preference === "Passive" 
      ? [
          {
            name: "Nifty 50 Index Fund (HDFC/UTI)",
            category: "Large Cap Index",
            allocation_ratio: 0.5,
            returns: "12-14% long-term",
            risk: "High",
            why: "Core holding - India's top 50 companies, lowest cost (0.20% expense ratio)"
          },
          {
            name: "Nifty Next 50 Index Fund",
            category: "Mid Cap Index",
            allocation_ratio: 0.3,
            returns: "15-18% long-term",
            risk: "High",
            why: "Higher growth - companies ranked 51-100, emerging bluechips"
          },
          {
            name: "S&P 500 Index Fund (Motilal Oswal)",
            category: "International Equity",
            allocation_ratio: 0.2,
            returns: "12-15% long-term",
            risk: "Moderate-High",
            why: "Global diversification - Apple, Microsoft, Amazon, Google, Tesla"
          }
        ]
      : [
          {
            name: "Parag Parikh Flexi Cap Fund",
            category: "Multi Cap Active",
            allocation_ratio: 0.35,
            returns: "17-20% long-term",
            risk: "High",
            why: "Best overall fund - 30% global stocks, quality focus, 10Y CAGR 17%+"
          },
          {
            name: "Axis Bluechip Fund",
            category: "Large Cap Active",
            allocation_ratio: 0.35,
            returns: "14-17% long-term",
            risk: "Moderate-High",
            why: "Stability with growth - bluechip focus, consistent performer"
          },
          {
            name: "Mirae Asset Emerging Bluechip",
            category: "Large & Mid Cap",
            allocation_ratio: 0.3,
            returns: "18-22% long-term",
            risk: "High",
            why: "High growth potential - catches companies transitioning to large cap"
          }
        ];

    const equityFundActions = equityFunds.map(f => `• ${f.name}: ₹${(equityAmount * f.allocation_ratio / 1000).toFixed(1)}K/month`);

    coreActions.push({
      title: `📈 Core Equity Portfolio (${equityPercent.toFixed(0)}% allocation)`,
      details: `Monthly SIP: ₹${(equityAmount / 1000).toFixed(1)}K across ${equityFunds.length} funds. This forms the GROWTH ENGINE of your wealth. Expected returns: 12-15% annually over 10+ years.`,
      status: "pending",
      timeline: "Start immediately - Continue lifelong",
      category: "investment_core",
      recommended_funds: equityFunds.map(f => ({ ...f, allocation: (equityAmount * f.allocation_ratio).toFixed(0) })),
      action_items: [
        `💰 Total monthly equity SIP: ₹${(equityAmount / 1000).toFixed(1)}K`,
        ...equityFundActions,
        "📅 Set SIP date as 1st or 5th of month (after salary credit)",
        "🤖 Enable auto-debit for discipline - never miss a SIP",
        "📈 Increase SIPs by 10% annually (step-up SIP feature)",
        "🎯 DON'T stop SIPs during market crashes - that's when you buy CHEAP!",
        "🔍 Review portfolio every 6 months, rebalance annually",
        "💻 Use Zerodha Coin/Groww/Paytm Money for zero-commission investing"
      ],
      monthly_impact: equityAmount,
      investment_strategy: investment_preference === "Passive" 
        ? "🎯 PASSIVE STRATEGY: Index funds beat 90% of active funds over 10+ years. Lowest cost (0.2-0.5%), market-matching returns, zero research needed!"
        : "🎯 ACTIVE STRATEGY: Hand-picked top funds by expert managers. Potential to beat market, but review annually to ensure performance.",
      expected_outcomes: [
        `📊 After 10 years (14% CAGR): ₹${((equityAmount * 12 * ((Math.pow(1 + 0.14/12, 120) - 1) / (0.14/12))) / 100000).toFixed(1)}L`,
        `📊 After 20 years (14% CAGR): ₹${((equityAmount * 12 * ((Math.pow(1 + 0.14/12, 240) - 1) / (0.14/12))) / 10000000).toFixed(2)}Cr`,
        `📊 After 30 years (14% CAGR): ₹${((equityAmount * 12 * ((Math.pow(1 + 0.14/12, 360) - 1) / (0.14/12))) / 10000000).toFixed(2)}Cr`,
        `🎯 Your total investment over 30 years: Only ₹${((equityAmount * 12 * 30) / 10000000).toFixed(2)}Cr, but corpus grows to much more due to compounding!`
      ],
      platforms: [
        "Zerodha Coin - Best for index funds & stock traders",
        "Groww - Most user-friendly for beginners",
        "Paytm Money - Good for US stocks + MF combo",
        "ET Money - Best tax optimization features"
      ]
    });
  }

  // DEBT INVESTMENT PLAN
  if (debtAmount >= 200) { // Lower minimum
    coreActions.push({
      title: `🛡️ Debt Fund Portfolio (${debtPercent.toFixed(0)}% allocation)`,
      details: `Monthly SIP: ₹${(debtAmount / 1000).toFixed(1)}K in debt funds. Provides STABILITY and 7-9% returns with LOW volatility. Think of this as your portfolio's shock absorber.`,
      status: "pending",
      timeline: "Start immediately",
      category: "investment_debt",
      recommended_funds: [
        {
          name: "HDFC Corporate Bond Fund",
          allocation_ratio: 0.5,
          returns: "7.5-8.5% annually",
          risk: "Low",
          why: "High-quality corporate bonds, better than FD returns, more tax efficient"
        },
        {
          name: "ICICI Prudential Short Term Fund",
          allocation_ratio: 0.5,
          returns: "7-8% annually",
          risk: "Low",
          why: "Lower interest rate risk, ideal for 3-5 year goals"
        }
      ].map(f => ({ ...f, allocation: (debtAmount * f.allocation_ratio).toFixed(0) })),
      action_items: [
        `💰 Total monthly debt SIP: ₹${(debtAmount / 1000).toFixed(1)}K`,
        `• HDFC Corporate Bond: ₹${(debtAmount * 0.5 / 1000).toFixed(1)}K/month`,
        `• ICICI Short Term: ₹${(debtAmount * 0.5 / 1000).toFixed(1)}K/month`,
        "✅ Better than FDs - more tax efficient (indexation after 3 years)",
        "💡 Use for medium-term goals (3-7 years)",
        "🎯 Rebalance annually - move from equity to debt as you age"
      ],
      monthly_impact: debtAmount,
      why_debt_funds: "Debt funds give FD-like safety but with better tax efficiency and slightly higher returns. Perfect for balancing your aggressive equity investments."
    });
  }

  // GOLD INVESTMENT
  if (goldAmount >= 100) { // Lower minimum
    coreActions.push({
      title: `🪙 Gold Diversification (${goldPercent.toFixed(0)}% allocation)`,
      details: `Monthly SIP: ₹${(goldAmount / 1000).toFixed(1)}K in Gold ETF/SGB. Gold gives 8-10% long-term returns and acts as HEDGE during stock market crashes. When stocks fall, gold often rises!`,
      status: "pending",
      timeline: "Start immediately",
      category: "investment_gold",
      recommended_funds: [
        {
          name: "Nippon India ETF Gold BeES",
          allocation: goldAmount.toFixed(0),
          returns: "9-11% long-term",
          risk: "Moderate",
          why: "Tracks gold price perfectly, highly liquid, can sell anytime like stocks"
        }
      ],
      action_items: [
        `💰 Start Gold ETF SIP: ₹${(goldAmount / 1000).toFixed(1)}K/month`,
        "💡 Alternative: Sovereign Gold Bonds (SGBs) - 2.5% extra interest + tax-free gains",
        "⚠️ Limit gold to 5-10% of total portfolio - don't overdo it!",
        "🎯 Gold SHINES during market crashes - your portfolio insurance"
      ],
      monthly_impact: goldAmount,
      why_gold: "Gold is negatively correlated with equity - when markets crash, gold rises. It's your portfolio's insurance policy. But don't overdo it - gold doesn't generate cash flow like businesses do."
    });
  }

  return coreActions;
}

// NEW: Generate Goal-Based Investment Plans
function generateGoalBasedInvestments(goals, monthlySurplus, investmentPreference) {
  const sortedGoals = [...goals].sort((a, b) => {
    const priorityOrder = { high: 1, medium: 2, low: 3 };
    return priorityOrder[a.priority] - priorityOrder[b.priority] || a.years - b.years;
  });

  return sortedGoals.map(goal => {
    const timeline = goal.years;
    let assetClass, recommendedFunds, expectedReturn, strategy;
    
    if (timeline < 3) {
      assetClass = "Debt/Liquid";
      expectedReturn = 0.065; // Slightly lower for safety
      recommendedFunds = [
        { 
          name: "HDFC Liquid Fund (or similar)", 
          returns: "6.5-7%", 
          risk: "Very Low",
          why: "Park short-term money safely, better than savings account. Instant redemption available."
        },
        { 
          name: "Ultra Short Duration Fund (e.g., Kotak Ultra Short)", 
          returns: "7-7.5%", 
          risk: "Low",
          why: "Slightly higher returns than liquid, still very low risk for <3 year horizon."
        }
      ];
      strategy = "100% in liquid/ultra short funds - safety first for near-term goals. Do not take equity risk here.";
    } else if (timeline <= 7) {
      assetClass = "Balanced/Hybrid";
      expectedReturn = 0.11;
      recommendedFunds = [
        { 
          name: "ICICI Prudential Balanced Advantage Fund (or HDFC BAF)", 
          returns: "12-14%", 
          risk: "Moderate",
          why: "Auto-balances equity-debt based on market valuations, perfect for 5-7 year goals. Less volatile than pure equity."
        },
        {
          name: "Multi-Asset Allocation Fund (e.g., Axis Multi-Asset)",
          returns: "11-13%",
          risk: "Moderate",
          why: "Diversifies across Equity, Debt, Gold for stable growth over medium term."
        }
      ];
      strategy = "50-70% equity + 30-50% debt mix for balanced growth. Funds automatically manage asset allocation for you.";
    } else { // timeline > 7 years
      assetClass = "Equity Heavy";
      expectedReturn = 0.14;
      recommendedFunds = investmentPreference === "Passive"
        ? [
            { name: "Nifty 50 Index Fund (UTI/HDFC)", returns: "13-15%", risk: "High", why: "Tracks India's top 50 companies at lowest cost. Foundation of long-term wealth." },
            { name: "Nifty Next 50 Index Fund (ICICI Pru/HDFC)", returns: "15-18%", risk: "High", why: "Invests in next 50 large caps, offering higher growth potential." }
          ]
        : [
            { name: "Parag Parikh Flexi Cap Fund", returns: "16-18%", risk: "High", why: "Multi-cap approach with global diversification, excellent long-term track record." },
            { name: "Mirae Asset Emerging Bluechip Fund (Large & Mid Cap)", returns: "18-20%", risk: "High", why: "Focuses on high-growth large and mid-cap companies. Higher volatility, higher return potential." }
          ];
      strategy = "70-80% equity for maximum long-term growth. Compound your wealth aggressively.";
    }

    const monthlyRate = expectedReturn / 12;
    const months = timeline * 12;
    let requiredSIP = 0;
    if (months > 0 && monthlyRate > 0) {
      requiredSIP = Math.ceil((goal.target * monthlyRate) / (Math.pow(1 + monthlyRate, months) - 1));
    } else if (months === 0 && goal.target > 0) {
      requiredSIP = goal.target; // If timeline is 0, entire amount needed now
    }
    
    const affordability = (requiredSIP / monthlySurplus) * 100;

    return {
      title: `🎯 Goal: ${goal.name} (${timeline} years)`,
      details: `Target: ₹${(goal.target / 100000).toFixed(1)}L | Required SIP: ₹${(requiredSIP / 1000).toFixed(1)}K/month | ${assetClass} allocation | Expected return: ${(expectedReturn * 100).toFixed(1)}% annually.`,
      status: "pending",
      timeline: `${timeline} years`,
      category: "goal_investment",
      asset_class: assetClass,
      recommended_funds: recommendedFunds,
      investment_strategy: strategy,
      action_items: [
        `Start dedicated SIP for ${goal.name}: ₹${(requiredSIP / 1000).toFixed(1)}K/month`,
        `Investment mode: ${assetClass}`,
        `Recommended funds: ${recommendedFunds.map(f => f.name).join(" or ")}`,
        "Keep this separate from core portfolio to avoid confusion",
        "Monitor progress annually and adjust SIP if needed",
        "Don't touch this money till goal is reached"
      ],
      monthly_impact: requiredSIP,
      is_affordable: affordability < 80,
      affordability_note: affordability < 80 
        ? `✅ Affordable (${affordability.toFixed(0)}% of total monthly surplus)` 
        : `⚠️ Tight (${affordability.toFixed(0)}% of total monthly surplus) - Consider increasing income or reducing goal target/timeline`
    };
  });
}

function generateInvestmentGuidance(userData, analysis, monthly_surplus) {
  const { age, risk_tolerance, investment_preference, tax_regime } = userData;
  
  const guidance = {
    overall_strategy: "",
    tax_saving_options: [],
    diversification_tips: [],
    behavioral_tips: [],
    platform_recommendations: []
  };

  // Overall Strategy
  if (age < 35) {
    guidance.overall_strategy = "🚀 You're young! Focus on aggressive equity investments (70-80%). Time is your biggest advantage. Market volatility will smooth out over 20+ years.";
  } else if (age < 50) {
    guidance.overall_strategy = "⚖️ Balanced approach needed. Keep 50-60% in equity for growth, rest in debt for stability. You have 10-25 years to retirement.";
  } else {
    guidance.overall_strategy = "🛡️ Capital preservation is key. Shift to 40-50% equity, rest in debt. Focus on generating regular income from investments.";
  }

  // Tax Saving Options
  if (tax_regime === "old") {
    guidance.tax_saving_options = [
      {
        name: "ELSS Mutual Funds (Best Option)",
        limit: "₹1.5L under 80C",
        returns: "12-15% historically (based on equity market)",
        lock_in: "3 years only",
        recommendation: "🏆 BEST tax-saving investment! Shortest lock-in. Historical returns: Axis ELSS (16.8% 10Y), Mirae Asset Tax Saver (17.2% 10Y), Quant Tax Plan (19.4% 5Y)"
      },
      {
        name: "PPF (Public Provident Fund)",
        limit: "₹1.5L under 80C",
        returns: "7.1% (government backed, tax-free)",
        lock_in: "15 years",
        recommendation: "Safe but low returns. Returns barely beat inflation. Only if you're extremely risk-averse."
      },
      {
        name: "NPS (National Pension System)",
        limit: "₹50K additional under 80CCD(1B)",
        returns: "9-12% depending on equity allocation",
        lock_in: "Till 60 years",
        recommendation: "Good for retirement corpus. But highly illiquid. Consider only after maxing ELSS."
      },
      {
        name: "Health Insurance Premium",
        limit: "₹25K under 80D (₹50K if parents)",
        returns: "Not applicable - but saves 30% tax",
        lock_in: "Annual renewal",
        recommendation: "✅ MUST DO! Dual benefit - health coverage + tax savings"
      }
    ];
  } else {
    guidance.tax_saving_options = [
      {
        name: "New Tax Regime - No Deductions",
        note: "You're in new regime - no Section 80C benefits. Lower tax rates but no deduction advantage.",
        recommendation: "🎯 Focus purely on best returns, not tax savings. Consider switching to old regime if your 80C investments exceed ₹2.5L"
      }
    ];
  }

  // Diversification Tips
  guidance.diversification_tips = [
    "🎯 Never put all money in one fund - spread across 4-5 funds minimum (1-2 large cap, 1-2 mid cap, 1 international)",
    `📊 Asset Allocation: Keep ${analysis.recommended_equity_allocation}% in equity based on your age and risk profile`,
    "🌍 Add 10-20% international exposure (S&P 500 index) - don't depend only on India for growth. Provides currency diversification too.",
    "🪙 Gold should be 5-10% max - use Gold ETFs or Sovereign Gold Bonds, not physical gold. Acts as a hedge during market volatility.",
    "⚠️ AVOID traditional insurance policies (ULIPs/Endowment plans) - terrible returns of 4-6%. Buy term insurance + invest separately.",
    "💰 Review and rebalance portfolio annually - if equity grows to 80%, book profits and move to debt to maintain target allocation."
  ];

  // Behavioral Tips
  if (risk_tolerance <= 2) {
    guidance.behavioral_tips = [
      "🐢 Start with balanced funds or conservative hybrid funds, don't jump into pure equity - to avoid panic selling during corrections",
      "📱 Set up SIP and DON'T check portfolio daily - constant monitoring leads to emotional decisions and stress",
      "📉 Markets will fall 20-30% sometimes - that's NORMAL, not a crisis. View corrections as opportunities to buy more units cheap.",
      "🎯 Focus on goals 5+ years away, not short-term volatility. Equity is for long-term wealth creation.",
      "💡 Remember: Nifty 50 fell 38% in 2008, but gave 360% returns from 2008-2023! Patience is key."
    ];
  } else if (risk_tolerance >= 4) {
    guidance.behavioral_tips = [
      "⚠️ Don't chase hot stocks or get FOMO (Fear Of Missing Out) - 90% of retail investors lose money in direct stocks",
      "📊 Stick to index funds or quality mutual funds with proven track records - actively picking stocks rarely works for consistent long-term gains",
      "🎲 Don't day trade or get into F&O (Futures & Options) - it's gambling, not investing. 95% of day traders lose money",
      "💰 Even if aggressive, keep 6 months expenses in liquid form (emergency fund) for peace of mind",
      "📈 Higher risk = higher potential returns, but also higher chance of losing 30-40% in bad years. Be prepared for volatility."
    ];
  } else {
    guidance.behavioral_tips = [
      "💎 Stay invested through ups and downs - time in market > timing the market. You can't predict market movements.",
      "📈 Increase SIP by 10% every year (step-up SIP) - this matches your salary growth and accelerates wealth creation significantly.",
      "😱 Don't panic sell during corrections - biggest returns often come after biggest falls. Stay disciplined.",
      "📅 Review portfolio quarterly, rebalance annually - don't make emotional decisions. Stick to your asset allocation.",
      "🎯 Focus on your goals, not daily NAV (Net Asset Value) fluctuations - as long as you're on track for your goals, ignore market noise."
    ];
  }

  // Platform Recommendations
  guidance.platform_recommendations = [
    {
      name: "Zerodha Coin ⭐ (Best Overall)",
      pros: "Zero commission on direct mutual funds, clean interface, integrated with stock trading, highly reliable",
      best_for: "Regular SIP investors, index fund buyers, those who also trade stocks",
      link: "coin.zerodha.com"
    },
    {
      name: "Groww (Best for Beginners)",
      pros: "Super user-friendly interface, goal-based planning tools, instant withdrawals, paperless KYC process",
      best_for: "First-time investors, easy portfolio tracking, beginners who value simplicity",
      link: "groww.in"
    },
    {
      name: "Paytm Money",
      pros: "NPS integration, stock SIPs, US stocks investment option, no hidden charges, integrated with Paytm ecosystem",
      best_for: "All-in-one investment needs, those looking for international diversification, convenient for Paytm users",
      link: "paytmmoney.com"
    },
    {
      name: "ET Money",
      pros: "Tax harvesting features, comprehensive goal planning tools, expense tracker, advisory services",
      best_for: "Tax-conscious investors, those needing detailed financial planning and expense management",
      link: "etmoney.com"
    }
  ];

  // Specific recommendations based on surplus
  if (monthly_surplus > 50000) {
    guidance.high_surplus_note = "💰 Great surplus capacity! You have significant potential for wealth creation.\nRecommended Strategy:\n1️⃣ Max out Section 80C with ELSS (₹12.5K/month) - Excellent tax-saving with growth.\n2️⃣ Consider NPS for additional ₹50K deduction (₹4K/month) - Good for long-term retirement planning.\n3️⃣ Allocate remaining surplus strategically into diversified equity index funds (70-80%) and debt (20-30%).\n4️⃣ After building a robust MF portfolio, consider direct real estate investment after 2-3 years for diversification.";
  } else if (monthly_surplus < 10000) {
    guidance.low_surplus_note = "⚠️ Limited surplus - Every rupee counts! Your immediate focus should be on increasing income and optimizing expenses.\nRecommended Strategy:\n1️⃣ Build emergency fund FIRST (₹3-4K/month) - This is non-negotiable for financial safety.\n2️⃣ Start small SIPs of ₹500-1000 in a Nifty 50 Index Fund - Start investing early, even small amounts compound over time.\n3️⃣ Focus intensely on increasing your income (side hustles, skill development) before making large investments.\n4️⃣ Clear any high-interest debts aggressively as they erode your wealth faster.";
  }

  return guidance;
}

export const sampleInvestmentOptions = {
  passive: [
    {
      fund_name: "HDFC Nifty 50 Index Fund",
      category: "Large Cap Index",
      past_returns_1yr: 23.8,
      past_returns_3yr: 17.2,
      past_returns_5yr: 15.4,
      past_returns_10yr: 13.2,
      risk_level: "High",
      expense_ratio: 0.20,
      why_recommended: "Lowest cost, tracks India's top 50 companies, 90% of active funds underperform this over 10 years"
    },
    {
      fund_name: "ICICI Prudential Nifty Next 50 Index",
      category: "Mid Cap Index",
      past_returns_1yr: 45.2,
      past_returns_3yr: 28.4,
      past_returns_5yr: 21.7,
      risk_level: "High",
      expense_ratio: 0.30,
      why_recommended: "Higher growth potential - these are India's emerging blue chips"
    },
    {
      fund_name: "Motilal Oswal S&P 500 Index",
      category: "International Equity",
      past_returns_1yr: 22.3,
      past_returns_3yr: 18.1,
      past_returns_5yr: 16.4,
      risk_level: "Moderate-High",
      expense_ratio: 0.50,
      why_recommended: "Global diversification - invest in Apple, Microsoft, Amazon, Google, Tesla"
    }
  ],
  active: [
    {
      fund_name: "Parag Parikh Flexi Cap Fund",
      category: "Flexi Cap - Multi Cap",
      past_returns_1yr: 26.8,
      past_returns_3yr: 22.4,
      past_returns_5yr: 19.6,
      past_returns_10yr: 17.2,
      risk_level: "High",
      expense_ratio: 1.25,
      why_recommended: "Best overall fund! Global diversification (30% foreign stocks), quality focus, consistent outperformance"
    },
    {
      fund_name: "Axis Bluechip Fund",
      category: "Large Cap",
      past_returns_1yr: 24.3,
      past_returns_3yr: 20.1,
      past_returns_5yr: 17.2,
      past_returns_10yr: 15.8,
      risk_level: "Moderate-High",
      expense_ratio: 1.15,
      why_recommended: "Stability with growth - focuses on India's bluechip companies, lower volatility"
    },
    {
      fund_name: "Mirae Asset Emerging Bluechip",
      category: "Large & Mid Cap",
      past_returns_1yr: 28.7,
      past_returns_3yr: 24.2,
      past_returns_5yr: 20.3,
      past_returns_10yr: 18.4,
      risk_level: "High",
      expense_ratio: 1.18,
      why_recommended: "High growth potential - best large & mid cap fund, catches companies as they grow"
    }
  ]
};
