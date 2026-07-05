import { Customer } from "@/data/customers";

export interface SimulationScenario {
  id: string;
  name: string;
  emoji: string;
  description: string;
  type: "purchase" | "investment" | "income_change" | "emergency";
  defaultAmount: number;
}

export const scenarioPresets: SimulationScenario[] = [
  { id: "car", name: "Buy a Car", emoji: "🚗", description: "Take a car loan and add monthly EMI", type: "purchase", defaultAmount: 1000000 },
  { id: "home", name: "Buy a Home", emoji: "🏠", description: "Take a home loan with down payment", type: "purchase", defaultAmount: 4500000 },
  { id: "sip_increase", name: "Increase SIP", emoji: "📈", description: "Invest more monthly in mutual funds", type: "investment", defaultAmount: 5000 },
  { id: "fd", name: "Open Fixed Deposit", emoji: "🏦", description: "Lock savings in FD for better returns", type: "investment", defaultAmount: 200000 },
  { id: "job_loss", name: "Lose Job for 6 Months", emoji: "⚠️", description: "Simulate income loss for 6 months", type: "emergency", defaultAmount: 0 },
  { id: "salary_hike", name: "Get a 30% Raise", emoji: "🎉", description: "Salary increases by 30%", type: "income_change", defaultAmount: 30 },
];

export interface SimulationResult {
  scenarioName: string;
  currentHealthScore: number;
  projectedHealthScore: number;
  scoreChange: number;
  monthlyEMI: number;
  monthlySavingsImpact: number;
  currentMonthlySavings: number;
  projectedMonthlySavings: number;
  emergencyFundMonths: number;
  projectedEmergencyMonths: number;
  verdict: "positive" | "neutral" | "negative" | "risky";
  verdictText: string;
  advice: string[];
  projections: { month: string; savings: number; netWorth: number }[];
}

export function runSimulation(
  customer: Customer,
  scenarioId: string,
  amount: number
): SimulationResult {
  const latest = customer.monthlyData[customer.monthlyData.length - 1];
  const currentSavings = latest.savings;
  const income = latest.income;
  const spending = latest.spending;

  // Calculate current health score (simplified)
  const savingsRate = (currentSavings / (income || 1)) * 100;
  const totalEMI = customer.existingLoans.reduce((s, l) => s + l.emi, 0);
  const dtiRatio = (totalEMI / (income || 1)) * 100;
  const emergencyMonths = (customer.savingsBalance + customer.accountBalance) / (spending || 1);
  const currentScore = Math.min(100, Math.round(
    Math.min(25, (savingsRate / 30) * 25) +
    (dtiRatio === 0 ? 25 : Math.max(0, 25 - (dtiRatio / 50) * 25)) +
    Math.min(20, (emergencyMonths / 6) * 20) +
    Math.min(15, (latest.investments / (income || 1) / 0.25) * 15) +
    Math.min(15, 15 - ((customer.creditCardUsed / (customer.creditCardLimit || 1)) * 100 > 30 ?
      (((customer.creditCardUsed / (customer.creditCardLimit || 1)) * 100 - 30) / 70) * 15 : 0))
  ));

  let newEMI = 0;
  let savingsImpact = 0;
  let projectedScore = currentScore;
  let verdict: SimulationResult["verdict"] = "neutral";
  let verdictText = "";
  const advice: string[] = [];
  let projectedEmergencyMonths = emergencyMonths;
  let newIncome = income;
  let newInvestments = latest.investments;

  switch (scenarioId) {
    case "car": {
      const loanAmount = amount * 0.85; // 15% down payment
      const rate = 8.65 / 12 / 100;
      const tenure = 60;
      newEMI = Math.round((loanAmount * rate * Math.pow(1 + rate, tenure)) / (Math.pow(1 + rate, tenure) - 1));
      savingsImpact = -newEMI - (amount * 0.15); // EMI + down payment from savings
      projectedScore = Math.max(0, currentScore - Math.round((newEMI / income) * 80));
      projectedEmergencyMonths = Math.max(0, emergencyMonths - (amount * 0.15) / spending);
      verdict = projectedScore >= 60 ? "neutral" : "negative";
      verdictText = projectedScore >= 60
        ? `You can afford this. Your EMI of ₹${newEMI.toLocaleString("en-IN")} is manageable.`
        : `This will strain your finances. EMI of ₹${newEMI.toLocaleString("en-IN")} is ${((newEMI / income) * 100).toFixed(1)}% of income.`;
      if (newEMI / income > 0.2) advice.push("EMI exceeds 20% of income — consider a lower-priced vehicle");
      if (projectedEmergencyMonths < 3) advice.push("Down payment will deplete emergency fund — save more first");
      advice.push(`Total interest payable: ₹${(newEMI * tenure - loanAmount).toLocaleString("en-IN")}`);
      break;
    }
    case "home": {
      const loanAmount = amount * 0.8;
      const rate = 8.5 / 12 / 100;
      const tenure = 240;
      newEMI = Math.round((loanAmount * rate * Math.pow(1 + rate, tenure)) / (Math.pow(1 + rate, tenure) - 1));
      savingsImpact = -newEMI;
      projectedScore = Math.max(0, currentScore - Math.round((newEMI / income) * 50));
      projectedEmergencyMonths = Math.max(0, emergencyMonths - (amount * 0.2) / spending);
      verdict = newEMI / income <= 0.4 ? "neutral" : "negative";
      verdictText = newEMI / income <= 0.4
        ? `Home loan EMI of ₹${newEMI.toLocaleString("en-IN")} is within safe limits.`
        : `EMI of ₹${newEMI.toLocaleString("en-IN")} is too high at ${((newEMI / income) * 100).toFixed(1)}% of income.`;
      advice.push(`Down payment required: ₹${(amount * 0.2).toLocaleString("en-IN")}`);
      advice.push(`Monthly EMI for 20 years: ₹${newEMI.toLocaleString("en-IN")}`);
      if (newEMI / income > 0.4) advice.push("Consider a smaller property or longer tenure");
      break;
    }
    case "sip_increase": {
      newInvestments = latest.investments + amount;
      savingsImpact = -amount;
      const futureValue12 = amount * 12 * 1.12;
      projectedScore = Math.min(100, currentScore + Math.round((amount / income) * 30));
      verdict = "positive";
      verdictText = `Great decision! Additional SIP of ₹${amount.toLocaleString("en-IN")}/month could grow to ₹${Math.round(futureValue12).toLocaleString("en-IN")} in a year.`;
      advice.push(`Projected value in 1 year: ₹${Math.round(futureValue12).toLocaleString("en-IN")} (at 12% CAGR)`);
      advice.push(`Projected value in 5 years: ₹${Math.round(amount * 60 * 1.8).toLocaleString("en-IN")}`);
      advice.push("Consider tax-saving ELSS funds for Section 80C benefits");
      break;
    }
    case "fd": {
      savingsImpact = 0;
      const fdReturns = amount * 0.065;
      projectedScore = Math.min(100, currentScore + 3);
      projectedEmergencyMonths = Math.max(0, emergencyMonths - amount / spending);
      verdict = "positive";
      verdictText = `FD of ₹${amount.toLocaleString("en-IN")} will earn ₹${Math.round(fdReturns).toLocaleString("en-IN")}/year at 6.5% interest.`;
      advice.push("Consider SBI FD for guaranteed returns");
      advice.push(`Annual interest: ₹${Math.round(fdReturns).toLocaleString("en-IN")} (taxable)`);
      if (amount > customer.accountBalance * 0.5) advice.push("This locks up a large portion of your liquid savings");
      break;
    }
    case "job_loss": {
      newIncome = 0;
      savingsImpact = -spending;
      const monthsCanSurvive = (customer.savingsBalance + customer.accountBalance) / spending;
      projectedScore = Math.max(0, currentScore - 40);
      projectedEmergencyMonths = monthsCanSurvive;
      verdict = monthsCanSurvive >= 6 ? "neutral" : "risky";
      verdictText = monthsCanSurvive >= 6
        ? `You can survive ${monthsCanSurvive.toFixed(1)} months without income. You're prepared.`
        : `You can only survive ${monthsCanSurvive.toFixed(1)} months. This is risky!`;
      advice.push(`Current liquid savings: ₹${(customer.savingsBalance + customer.accountBalance).toLocaleString("en-IN")}`);
      advice.push(`Monthly burn rate: ₹${spending.toLocaleString("en-IN")}`);
      if (monthsCanSurvive < 6) advice.push("Build emergency fund to cover at least 6 months");
      if (customer.existingLoans.length > 0) advice.push("Existing EMIs will continue — consider loan protection insurance");
      break;
    }
    case "salary_hike": {
      const hikePercent = amount;
      newIncome = Math.round(income * (1 + hikePercent / 100));
      const additionalIncome = newIncome - income;
      savingsImpact = additionalIncome;
      projectedScore = Math.min(100, currentScore + Math.round((hikePercent / 100) * 20));
      verdict = "positive";
      verdictText = `A ${hikePercent}% raise brings your salary to ₹${newIncome.toLocaleString("en-IN")}. Great opportunity to grow wealth!`;
      advice.push(`Additional monthly income: ₹${additionalIncome.toLocaleString("en-IN")}`);
      advice.push(`Invest at least 50% of the raise: ₹${Math.round(additionalIncome * 0.5).toLocaleString("en-IN")}/month`);
      advice.push("Avoid lifestyle inflation — maintain current spending levels");
      break;
    }
  }

  const projectedMonthlySavings = Math.round(currentSavings + savingsImpact);

  // Generate 12-month projections
  let runningNetWorth = customer.savingsBalance + customer.accountBalance + customer.fdBalance;
  let runningSavings = customer.savingsBalance;
  const projections = Array.from({ length: 12 }, (_, i) => {
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthIndex = (new Date().getMonth() + i + 1) % 12;
    const monthlySav = scenarioId === "job_loss" && i < 6 ? -spending : projectedMonthlySavings;
    runningSavings = Math.max(0, runningSavings + monthlySav);
    runningNetWorth = Math.max(0, runningNetWorth + monthlySav);
    return {
      month: monthNames[monthIndex],
      savings: Math.round(runningSavings),
      netWorth: Math.round(runningNetWorth),
    };
  });

  const scenario = scenarioPresets.find((s) => s.id === scenarioId);

  return {
    scenarioName: scenario?.name || scenarioId,
    currentHealthScore: currentScore,
    projectedHealthScore: Math.max(0, Math.min(100, projectedScore)),
    scoreChange: projectedScore - currentScore,
    monthlyEMI: newEMI,
    monthlySavingsImpact: Math.round(savingsImpact),
    currentMonthlySavings: currentSavings,
    projectedMonthlySavings,
    emergencyFundMonths: Math.round(emergencyMonths * 10) / 10,
    projectedEmergencyMonths: Math.round(projectedEmergencyMonths * 10) / 10,
    verdict,
    verdictText,
    advice,
    projections,
  };
}
