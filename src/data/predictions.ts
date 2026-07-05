export interface Prediction {
  id: string;
  customerId: string;
  event: string;
  emoji: string;
  category: "loan" | "investment" | "lifestyle" | "risk" | "insurance";
  confidence: number;
  timeframe: string;
  description: string;
  explanation: string[];
  dataPoints: { label: string; value: string; trend: "up" | "down" | "stable" }[];
  recommendedProduct: string;
  recommendedAction: string;
  potentialValue: string;
  priority: "high" | "medium" | "low";
}

export const predictions: Prediction[] = [
  // Arjun Mehta - Software Engineer
  {
    id: "pred-001",
    customerId: "cust-001",
    event: "Home Purchase",
    emoji: "🏠",
    category: "loan",
    confidence: 92,
    timeframe: "3-6 months",
    description: "Strong indicators suggest you're planning to buy a home. Your financial profile shows excellent readiness.",
    explanation: [
      "Your salary increased by 25% over the past 12 months, from ₹1,00,000 to ₹1,25,000",
      "Rent payments stopped 3 months ago — possible move to family home while house hunting",
      "Consistent savings of ₹60,000+ per month for the last 6 months",
      "Recent transactions on Housing.com and MagicBricks detected",
      "Zero existing loan obligations — clean debt profile",
      "Credit score of 782 qualifies for premium interest rates",
    ],
    dataPoints: [
      { label: "Salary Growth", value: "25%", trend: "up" },
      { label: "Monthly Savings", value: "₹65K", trend: "up" },
      { label: "Rent Status", value: "Stopped", trend: "down" },
      { label: "Credit Score", value: "782", trend: "up" },
    ],
    recommendedProduct: "SBI Home Loan",
    recommendedAction: "Check your pre-approved Home Loan offer of up to ₹45 Lakh at 8.5% p.a.",
    potentialValue: "₹45,00,000",
    priority: "high",
  },
  {
    id: "pred-002",
    customerId: "cust-001",
    event: "Investment Opportunity",
    emoji: "📈",
    category: "investment",
    confidence: 88,
    timeframe: "Immediate",
    description: "Your increasing income and savings pattern indicate strong potential for wealth creation through diversified investments.",
    explanation: [
      "Monthly surplus after expenses exceeds ₹60,000",
      "Current SIP of ₹25,000 is only 20% of monthly income — below optimal 30%",
      "FD balance of ₹5,00,000 could earn better returns in equity markets",
      "Young age (29) allows for higher risk tolerance",
    ],
    dataPoints: [
      { label: "Monthly Surplus", value: "₹67K", trend: "up" },
      { label: "Investment Rate", value: "20%", trend: "stable" },
      { label: "FD Returns", value: "6.5%", trend: "stable" },
      { label: "Equity Potential", value: "12-15%", trend: "up" },
    ],
    recommendedProduct: "SBI Bluechip Fund SIP",
    recommendedAction: "Increase SIP to ₹40,000/month and consider SBI Equity Hybrid Fund",
    potentialValue: "₹15,000/month additional SIP",
    priority: "medium",
  },
  {
    id: "pred-003",
    customerId: "cust-001",
    event: "Vehicle Purchase",
    emoji: "🚗",
    category: "loan",
    confidence: 65,
    timeframe: "6-12 months",
    description: "Your financial stability and age profile suggest a potential vehicle purchase in the near future.",
    explanation: [
      "Regular petrol/transport expenses detected — ₹3,500/month average",
      "No existing car loan — first-time buyer potential",
      "Income level supports EMI of ₹15,000-20,000 comfortably",
      "Age group 25-35 has highest car purchase probability",
    ],
    dataPoints: [
      { label: "Transport Spend", value: "₹3.5K/mo", trend: "stable" },
      { label: "EMI Capacity", value: "₹20K", trend: "up" },
      { label: "Loan Eligibility", value: "₹12L", trend: "up" },
    ],
    recommendedProduct: "SBI Car Loan",
    recommendedAction: "Pre-approved Car Loan up to ₹12 Lakh at 8.65% p.a.",
    potentialValue: "₹12,00,000",
    priority: "low",
  },
  {
    id: "pred-003a",
    customerId: "cust-001",
    event: "International Travel",
    emoji: "✈️",
    category: "lifestyle",
    confidence: 85,
    timeframe: "9 months",
    description: "Your consistent savings and upcoming Platinum card upgrade make this the perfect time to plan a foreign trip.",
    explanation: [
      "SBI Platinum Card offers zero forex markup and complimentary lounge access globally",
      "Accumulated reward points can cover up to 30% of flight costs",
      "Current savings rate allows funding a ₹2L trip without impacting the home loan goal",
      "No recent international travel detected in the last 24 months",
    ],
    dataPoints: [
      { label: "Platinum Reward Pts", value: "35,000", trend: "up" },
      { label: "Forex Savings", value: "3.5%", trend: "up" },
      { label: "Trip Budget", value: "₹2 Lakh", trend: "stable" },
    ],
    recommendedProduct: "SBI Platinum Travel Services",
    recommendedAction: "Book your foreign trip using SBI Platinum Card to get zero forex markup and complimentary lounge access.",
    potentialValue: "Save ₹25,000",
    priority: "medium",
  },

  // Priya Sharma - Student
  {
    id: "pred-004",
    customerId: "cust-002",
    event: "Education Loan Need",
    emoji: "🎓",
    category: "loan",
    confidence: 95,
    timeframe: "1-3 months",
    description: "Your education spending pattern strongly indicates an upcoming need for education financing.",
    explanation: [
      "Education expenses account for 40% of total spending",
      "Semester-end spending spikes detected (Mar, Sep) — fee payments",
      "Student account type with regular parent transfers",
      "Coaching class payments detected — competitive exam preparation",
      "Savings frequently go negative during fee months",
    ],
    dataPoints: [
      { label: "Education Spend", value: "40% of total", trend: "up" },
      { label: "Fee Spikes", value: "₹15-18K", trend: "up" },
      { label: "Savings Gap", value: "Negative 3 months", trend: "down" },
    ],
    recommendedProduct: "SBI Student Loan Scheme",
    recommendedAction: "Apply for Education Loan up to ₹20 Lakh at 8.15% p.a. with moratorium",
    potentialValue: "₹20,00,000",
    priority: "high",
  },
  {
    id: "pred-005",
    customerId: "cust-002",
    event: "Student Credit Card",
    emoji: "💳",
    category: "lifestyle",
    confidence: 78,
    timeframe: "Immediate",
    description: "A student credit card with rewards can help you manage expenses and build credit history early.",
    explanation: [
      "High UPI transaction frequency (35-44/month) shows digital savviness",
      "Regular online purchases on Flipkart, Zomato detected",
      "Building credit history early improves future loan prospects",
      "Student-specific cards offer cashback on education and food expenses",
    ],
    dataPoints: [
      { label: "UPI Transactions", value: "40/mo avg", trend: "up" },
      { label: "Online Spend", value: "₹8K/mo", trend: "stable" },
      { label: "Credit History", value: "Limited", trend: "stable" },
    ],
    recommendedProduct: "SBI Student Plus Card",
    recommendedAction: "Get SBI Student Plus Card with ₹25,000 limit and 5% cashback on education",
    potentialValue: "₹25,000 credit limit",
    priority: "medium",
  },

  // Vikram Patel - Business Owner
  {
    id: "pred-006",
    customerId: "cust-003",
    event: "Business Expansion",
    emoji: "🏢",
    category: "loan",
    confidence: 85,
    timeframe: "3-6 months",
    description: "Your business revenue growth and spending patterns suggest readiness for expansion.",
    explanation: [
      "Business revenue increased 17% over 12 months",
      "Consistent surplus of ₹1.2L+ per month after all expenses",
      "Current business loan being serviced regularly — good repayment history",
      "Investment allocation increasing steadily — from ₹50K to ₹70K/month",
      "High credit score of 810 enables premium borrowing terms",
    ],
    dataPoints: [
      { label: "Revenue Growth", value: "17%", trend: "up" },
      { label: "Monthly Surplus", value: "₹1.4L", trend: "up" },
      { label: "Loan Repayment", value: "100% on time", trend: "stable" },
      { label: "Credit Score", value: "810", trend: "up" },
    ],
    recommendedProduct: "SBI SME Loan",
    recommendedAction: "Pre-approved Business Expansion Loan of ₹50 Lakh at 9.5% p.a.",
    potentialValue: "₹50,00,000",
    priority: "high",
  },
  {
    id: "pred-007",
    customerId: "cust-003",
    event: "International Travel",
    emoji: "✈️",
    category: "lifestyle",
    confidence: 72,
    timeframe: "1-3 months",
    description: "Travel spending patterns and recent bookings suggest upcoming international travel.",
    explanation: [
      "International flight booking of ₹65,000 detected recently",
      "Travel spending spiked to ₹20,000 in December",
      "Client dinner expenses suggest business travel component",
      "Travel insurance may be beneficial",
    ],
    dataPoints: [
      { label: "Travel Spend", value: "₹20K (Dec)", trend: "up" },
      { label: "Flight Booking", value: "₹65K", trend: "up" },
      { label: "Forex Need", value: "Likely", trend: "up" },
    ],
    recommendedProduct: "SBI Travel Card + Insurance",
    recommendedAction: "Get SBI Forex Card with zero markup and complimentary travel insurance",
    potentialValue: "Save up to ₹15,000 on forex",
    priority: "medium",
  },
  {
    id: "pred-008",
    customerId: "cust-003",
    event: "Wealth Management",
    emoji: "💎",
    category: "investment",
    confidence: 80,
    timeframe: "Immediate",
    description: "Your high net worth and growing savings make you eligible for premium wealth management services.",
    explanation: [
      "Total assets exceed ₹1 Crore (savings + FD + investments)",
      "Monthly investment of ₹70,000 shows wealth building intent",
      "Portfolio may benefit from diversification into PMS/AIF",
      "Tax optimization opportunities available",
    ],
    dataPoints: [
      { label: "Total Assets", value: "₹1.03 Cr", trend: "up" },
      { label: "Monthly Investment", value: "₹70K", trend: "up" },
      { label: "FD Rate", value: "6.5%", trend: "stable" },
    ],
    recommendedProduct: "SBI Wealth Management",
    recommendedAction: "Upgrade to SBI Wealth account for dedicated RM and premium investment products",
    potentialValue: "Potential 3-5% higher returns",
    priority: "medium",
  },

  // Sunita Reddy - Marketing Manager
  {
    id: "pred-009",
    customerId: "cust-004",
    event: "Wedding Expenses",
    emoji: "💍",
    category: "lifestyle",
    confidence: 94,
    timeframe: "1-3 months",
    description: "Multiple indicators strongly suggest upcoming wedding expenses.",
    explanation: [
      "Wedding venue booking payment of ₹25,000 detected",
      "Tanishq jewellery purchase of ₹45,000 — likely wedding jewellery",
      "Entertainment spending surged 175% (₹8K → ₹22K) over 12 months",
      "Shopping expenses increasing — possible wedding shopping",
      "Savings turning negative last 3 months — high discretionary spending",
    ],
    dataPoints: [
      { label: "Wedding Payments", value: "Detected", trend: "up" },
      { label: "Jewellery Spend", value: "₹45K", trend: "up" },
      { label: "Entertainment", value: "+175%", trend: "up" },
      { label: "Savings Trend", value: "Negative", trend: "down" },
    ],
    recommendedProduct: "SBI Personal Loan (Wedding)",
    recommendedAction: "Wedding-special Personal Loan up to ₹10 Lakh at 10.5% p.a. with flexible EMI",
    potentialValue: "₹10,00,000",
    priority: "high",
  },
  {
    id: "pred-010",
    customerId: "cust-004",
    event: "Financial Stress Alert",
    emoji: "⚠️",
    category: "risk",
    confidence: 82,
    timeframe: "Immediate",
    description: "Your spending has exceeded income for 3 consecutive months. This needs attention.",
    explanation: [
      "Negative savings for Oct (-₹5K), Nov (-₹3K), Dec (-₹10K)",
      "Credit card utilization at 47.5% — approaching high-risk zone",
      "Existing personal loan EMI of ₹18,000 consuming 21% of income",
      "Discretionary spending (entertainment + travel) at 37% of income",
      "Emergency fund may be depleting",
    ],
    dataPoints: [
      { label: "Negative Months", value: "3 consecutive", trend: "down" },
      { label: "CC Utilization", value: "47.5%", trend: "up" },
      { label: "EMI/Income", value: "21%", trend: "stable" },
      { label: "Discretionary", value: "37%", trend: "up" },
    ],
    recommendedProduct: "SBI Financial Health Check",
    recommendedAction: "Schedule a free financial health consultation and consider debt consolidation",
    potentialValue: "Save ₹5,000/month",
    priority: "high",
  },
  {
    id: "pred-011",
    customerId: "cust-004",
    event: "Health Insurance Need",
    emoji: "🏥",
    category: "insurance",
    confidence: 75,
    timeframe: "Immediate",
    description: "Rising medical expenses suggest you should consider comprehensive health coverage.",
    explanation: [
      "Medical expenses increased from ₹2,000 to ₹7,000/month over 12 months",
      "250% increase in healthcare spending year-over-year",
      "No health insurance coverage detected in the account",
      "Age 35 — ideal time for comprehensive health cover",
    ],
    dataPoints: [
      { label: "Medical Spend", value: "+250%", trend: "up" },
      { label: "Monthly Average", value: "₹4.2K", trend: "up" },
      { label: "Insurance Status", value: "None detected", trend: "down" },
    ],
    recommendedProduct: "SBI Health Insurance",
    recommendedAction: "Get SBI Arogya Premier with ₹10 Lakh cover at ₹8,500/year",
    potentialValue: "₹10,00,000 health cover",
    priority: "medium",
  },
];

export function getPredictionsByCustomer(customerId: string): Prediction[] {
  return predictions.filter((p) => p.customerId === customerId);
}

export function getHighPriorityPredictions(customerId: string): Prediction[] {
  return predictions
    .filter((p) => p.customerId === customerId && p.priority === "high")
    .sort((a, b) => b.confidence - a.confidence);
}
