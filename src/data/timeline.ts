export interface TimelineMilestone {
  id: string;
  customerId: string;
  title: string;
  description: string;
  emoji: string;
  timeframe: string;
  monthsFromNow: number;
  status: "completed" | "current" | "upcoming" | "future";
  actionRequired: string;
  financialTarget: string;
  confidence: number;
}

export const timelineMilestones: TimelineMilestone[] = [
  // Arjun Mehta
  { id: "tm-001", customerId: "cust-001", title: "Save ₹5,000/month", description: "Increase monthly savings by ₹5,000 to accelerate your goals.", emoji: "💰", timeframe: "Today", monthsFromNow: 0, status: "current", actionRequired: "Set up auto-transfer", financialTarget: "₹70,000/month savings", confidence: 95 },
  { id: "tm-002", customerId: "cust-001", title: "Emergency Fund Ready", description: "You will have built 6 months of emergency savings.", emoji: "🛡️", timeframe: "3 Months", monthsFromNow: 3, status: "upcoming", actionRequired: "Maintain current savings rate", financialTarget: "₹3,60,000 saved", confidence: 92 },
  { id: "tm-003", customerId: "cust-001", title: "SBI Platinum Card Upgrade", description: "Your spending pattern and credit score qualify you for the SBI Platinum Card.", emoji: "💳", timeframe: "6 Months", monthsFromNow: 6, status: "upcoming", actionRequired: "Apply for SBI Platinum Card", financialTarget: "₹5L credit limit", confidence: 85 },
  { id: "tm-003a", customerId: "cust-001", title: "Foreign Trip Planned", description: "Use your accumulated Platinum reward points and zero forex markup for a discounted foreign trip.", emoji: "✈️", timeframe: "9 Months", monthsFromNow: 9, status: "future", actionRequired: "Book flights via SBI YONO", financialTarget: "Save ₹25,000 on travel", confidence: 82 },
  { id: "tm-004", customerId: "cust-001", title: "Home Loan Eligibility", description: "Based on your savings trajectory, you'll be fully eligible for a home loan.", emoji: "🏠", timeframe: "1 Year", monthsFromNow: 12, status: "future", actionRequired: "Begin property selection", financialTarget: "₹45L pre-approved", confidence: 80 },
  { id: "tm-005", customerId: "cust-001", title: "Investment Portfolio Milestone", description: "Your mutual fund investments will cross a significant wealth milestone.", emoji: "📈", timeframe: "3 Years", monthsFromNow: 36, status: "future", actionRequired: "Continue SIPs steadily", financialTarget: "₹25,00,000 portfolio", confidence: 75 },

  // Priya Sharma
  { id: "tm-009", customerId: "cust-002", title: "First Savings Goal", description: "Built initial savings buffer of ₹50,000.", emoji: "🌱", timeframe: "Achieved", monthsFromNow: -3, status: "completed", actionRequired: "Continue saving", financialTarget: "₹50,000", confidence: 100 },
  { id: "tm-010", customerId: "cust-002", title: "Education Loan Application", description: "Apply for education loan to cover upcoming semester fees.", emoji: "🎓", timeframe: "This Month", monthsFromNow: 0, status: "current", actionRequired: "Submit loan application with documents", financialTarget: "₹20,00,000", confidence: 92 },
  { id: "tm-011", customerId: "cust-002", title: "Student Credit Card", description: "Build credit history with a student credit card.", emoji: "💳", timeframe: "2 Months", monthsFromNow: 2, status: "upcoming", actionRequired: "Apply for SBI Student Plus Card", financialTarget: "₹25,000 limit", confidence: 80 },
  { id: "tm-012", customerId: "cust-002", title: "Start First SIP", description: "Begin investing with a small SIP of ₹500/month.", emoji: "📈", timeframe: "6 Months", monthsFromNow: 6, status: "future", actionRequired: "Open SBI MF account and start SIP", financialTarget: "₹500/month", confidence: 65 },
  { id: "tm-013", customerId: "cust-002", title: "Graduation & Job", description: "Complete education and begin earning.", emoji: "🎯", timeframe: "1.5 Years", monthsFromNow: 18, status: "future", actionRequired: "Focus on academics and placement preparation", financialTarget: "₹50,000+ starting salary", confidence: 70 },

  // Vikram Patel
  { id: "tm-014", customerId: "cust-003", title: "Assets Cross ₹1 Crore", description: "Total financial assets exceeded ₹1 Crore milestone.", emoji: "💎", timeframe: "Achieved", monthsFromNow: -1, status: "completed", actionRequired: "Diversify portfolio", financialTarget: "₹1,03,00,000", confidence: 100 },
  { id: "tm-015", customerId: "cust-003", title: "Wealth Account Upgrade", description: "Upgrade to SBI Wealth for premium investment access.", emoji: "👑", timeframe: "This Month", monthsFromNow: 0, status: "current", actionRequired: "Apply for SBI Wealth account", financialTarget: "Premium services", confidence: 88 },
  { id: "tm-016", customerId: "cust-003", title: "Business Expansion Loan", description: "Secure expansion funding for business growth.", emoji: "🏢", timeframe: "3 Months", monthsFromNow: 3, status: "upcoming", actionRequired: "Prepare business plan and apply", financialTarget: "₹50,00,000", confidence: 82 },
  { id: "tm-017", customerId: "cust-003", title: "International Business Setup", description: "Establish international business operations.", emoji: "🌍", timeframe: "1 Year", monthsFromNow: 12, status: "future", actionRequired: "Open NRI account and forex facilities", financialTarget: "Revenue diversification", confidence: 60 },
  { id: "tm-018", customerId: "cust-003", title: "Net Worth ₹3 Crore", description: "Combined business and personal assets target.", emoji: "🏆", timeframe: "3 Years", monthsFromNow: 36, status: "future", actionRequired: "Continue business growth and investment", financialTarget: "₹3,00,00,000", confidence: 55 },

  // Sunita Reddy
  { id: "tm-019", customerId: "cust-004", title: "Personal Loan Taken", description: "Secured personal loan for immediate needs.", emoji: "📝", timeframe: "Achieved", monthsFromNow: -6, status: "completed", actionRequired: "Continue timely EMI payments", financialTarget: "₹18,000/month EMI", confidence: 100 },
  { id: "tm-020", customerId: "cust-004", title: "Control Wedding Expenses", description: "Create a wedding budget to avoid overspending.", emoji: "💍", timeframe: "This Month", monthsFromNow: 0, status: "current", actionRequired: "Set wedding budget and stick to it", financialTarget: "₹5,00,000 budget", confidence: 90 },
  { id: "tm-021", customerId: "cust-004", title: "Get Health Insurance", description: "Rising medical costs need coverage.", emoji: "🏥", timeframe: "1 Month", monthsFromNow: 1, status: "upcoming", actionRequired: "Compare and buy health insurance", financialTarget: "₹10L cover at ₹8,500/year", confidence: 85 },
  { id: "tm-022", customerId: "cust-004", title: "Debt Consolidation", description: "Restructure personal loan to reduce EMI burden.", emoji: "🔄", timeframe: "3 Months", monthsFromNow: 3, status: "upcoming", actionRequired: "Apply for debt consolidation", financialTarget: "Reduce EMI by ₹3,000", confidence: 75 },
  { id: "tm-023", customerId: "cust-004", title: "Positive Savings Resume", description: "Get back to positive monthly savings.", emoji: "✅", timeframe: "6 Months", monthsFromNow: 6, status: "future", actionRequired: "Reduce discretionary spending by 30%", financialTarget: "₹5,000/month savings", confidence: 60 },
  { id: "tm-024", customerId: "cust-004", title: "Emergency Fund Built", description: "Build 3 months emergency fund.", emoji: "🛡️", timeframe: "1 Year", monthsFromNow: 12, status: "future", actionRequired: "Save consistently after wedding", financialTarget: "₹2,55,000", confidence: 50 },
];

export function getTimelineByCustomer(customerId: string): TimelineMilestone[] {
  return timelineMilestones
    .filter((tm) => tm.customerId === customerId)
    .sort((a, b) => a.monthsFromNow - b.monthsFromNow);
}
