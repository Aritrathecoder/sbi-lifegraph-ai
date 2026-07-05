import { Customer } from "@/data/customers";

export interface HealthBreakdown {
  category: string;
  score: number;
  maxScore: number;
  weight: number;
  label: string;
  description: string;
  icon: string;
}

export interface HealthResult {
  overallScore: number;
  label: string;
  breakdown: HealthBreakdown[];
  tips: string[];
}

export function calculateFinancialHealth(customer: Customer): HealthResult {
  const data = customer.monthlyData;
  const latest = data[data.length - 1];
  const prev = data[data.length - 4]; // 3 months ago

  // 1. Savings Rate (25 points)
  const avgSavings = data.reduce((s, m) => s + m.savings, 0) / data.length;
  const savingsRate = (avgSavings / (latest.income || 1)) * 100;
  const savingsScore = Math.min(25, Math.max(0, (savingsRate / 30) * 25));

  // 2. Debt-to-Income Ratio (25 points)
  const totalEMI = customer.existingLoans.reduce((s, l) => s + l.emi, 0);
  const dtiRatio = (totalEMI / (latest.income || 1)) * 100;
  const dtiScore = dtiRatio === 0 ? 25 : Math.max(0, 25 - (dtiRatio / 50) * 25);

  // 3. Emergency Fund (20 points)
  const monthlyExpense = latest.spending;
  const emergencyMonths = (customer.savingsBalance + customer.accountBalance) / (monthlyExpense || 1);
  const emergencyScore = Math.min(20, (emergencyMonths / 6) * 20);

  // 4. Investment Diversification (15 points)
  const investmentRate = (latest.investments / (latest.income || 1)) * 100;
  const hasfd = customer.fdBalance > 0;
  const hasSIP = latest.investments > 0;
  let investScore = 0;
  if (hasSIP) investScore += 5;
  if (hasfd) investScore += 3;
  investScore += Math.min(7, (investmentRate / 25) * 7);

  // 5. Credit Utilization (15 points)
  const creditUtil = (customer.creditCardUsed / (customer.creditCardLimit || 1)) * 100;
  const creditScore = creditUtil <= 30 ? 15 : Math.max(0, 15 - ((creditUtil - 30) / 70) * 15);

  const overallScore = Math.round(savingsScore + dtiScore + emergencyScore + investScore + creditScore);

  const breakdown: HealthBreakdown[] = [
    {
      category: "savings",
      score: Math.round(savingsScore),
      maxScore: 25,
      weight: 25,
      label: "Savings Rate",
      description: `You save ${savingsRate.toFixed(1)}% of your income monthly. ${savingsRate >= 20 ? "Great job!" : "Try to save at least 20%."}`,
      icon: "💰",
    },
    {
      category: "debt",
      score: Math.round(dtiScore),
      maxScore: 25,
      weight: 25,
      label: "Debt-to-Income",
      description: `Your EMI obligations are ${dtiRatio.toFixed(1)}% of income. ${dtiRatio <= 30 ? "Well managed!" : "Consider reducing debt."}`,
      icon: "📊",
    },
    {
      category: "emergency",
      score: Math.round(emergencyScore),
      maxScore: 20,
      weight: 20,
      label: "Emergency Fund",
      description: `You have ${emergencyMonths.toFixed(1)} months of expenses covered. ${emergencyMonths >= 6 ? "Excellent buffer!" : "Aim for 6 months."}`,
      icon: "🛡️",
    },
    {
      category: "investment",
      score: Math.round(investScore),
      maxScore: 15,
      weight: 15,
      label: "Investments",
      description: `${investmentRate.toFixed(1)}% of income goes to investments. ${investmentRate >= 15 ? "Smart allocation!" : "Consider increasing investments."}`,
      icon: "📈",
    },
    {
      category: "credit",
      score: Math.round(creditScore),
      maxScore: 15,
      weight: 15,
      label: "Credit Health",
      description: `Credit card utilization at ${creditUtil.toFixed(1)}%. ${creditUtil <= 30 ? "Optimal range!" : "Try to keep below 30%."}`,
      icon: "💳",
    },
  ];

  const tips: string[] = [];
  if (savingsRate < 20) tips.push("Increase your savings rate to at least 20% of income");
  if (dtiRatio > 30) tips.push("Your debt burden is high — consider debt consolidation");
  if (emergencyMonths < 6) tips.push("Build an emergency fund covering 6 months of expenses");
  if (investmentRate < 15) tips.push("Increase investment allocation to 15-20% of income");
  if (creditUtil > 30) tips.push("Reduce credit card usage to below 30% of limit");
  if (tips.length === 0) tips.push("You're doing great! Maintain your current financial habits.");

  let label = "Needs Attention";
  if (overallScore >= 80) label = "Excellent";
  else if (overallScore >= 60) label = "Good";
  else if (overallScore >= 40) label = "Fair";

  return { overallScore, label, breakdown, tips };
}
