export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export const suggestedQuestions = [
  "What's my financial health score?",
  "How can I save more money?",
  "Am I ready to buy a house?",
  "Should I increase my SIP?",
  "What if I lose my job?",
  "How's my credit score?",
  "When can I retire early?",
  "Should I take a car loan now?",
];

export const chatResponses: Record<string, string> = {
  "What's my financial health score?":
    "Based on my analysis of your banking data, your **Financial Health Score is 78/100** — rated as **Good**! 🎉\n\nHere's your breakdown:\n- 💰 **Savings Rate**: 22/25 — You save ~53% of income. Excellent!\n- 📊 **Debt-to-Income**: 25/25 — Zero debt obligations. Perfect!\n- 🛡️ **Emergency Fund**: 17/20 — 8.4 months covered. Above target!\n- 📈 **Investments**: 10/15 — 20% in investments. Room to grow.\n- 💳 **Credit Health**: 13/15 — 15% utilization. Well managed!\n\n**My recommendation**: Increase your SIP allocation from 20% to 30% of income to push your score above 85.",

  "How can I save more money?":
    "Great question! After analyzing your spending patterns, here are my top recommendations:\n\n1. 🍽️ **Food & Dining** — ₹8,500/month average. Try meal planning to reduce by ₹2,000.\n2. 🎬 **Entertainment** — ₹5,200/month. Set a ₹3,500 budget limit.\n3. 🛍️ **Shopping** — Impulse purchases detected. Enable spending alerts.\n4. ⛽ **Transport** — ₹3,500/month. Consider carpooling 2x/week.\n\n**Total potential savings: ₹5,500/month** 💪\n\nWant me to set up automatic savings rules?",

  "Am I ready to buy a house?":
    "Let me check your home-buying readiness... 🏠\n\n**Readiness Score: 92/100** ✅\n\nHere's why:\n- ✅ Salary grew 25% — strong income trajectory\n- ✅ ₹12.5L in savings — enough for 20% down payment on a ₹60L property\n- ✅ Credit score 782 — qualifies for best interest rates\n- ✅ Zero existing loans — full EMI capacity available\n- ✅ Rent stopped — you may already be planning\n\n**Pre-approved offer**: SBI Home Loan up to **₹45 Lakh at 8.5% p.a.**\n\nMonthly EMI for ₹45L (20 years): ~₹39,000 — that's 31% of your income. Comfortable!\n\nShall I start the pre-approval process?",

  "Should I increase my SIP?":
    "Absolutely! Here's the math 📊:\n\n**Current SIP**: ₹25,000/month\n**Recommended**: ₹40,000/month (+₹15,000)\n\nProjected wealth at 12% CAGR:\n| Timeframe | Current SIP | Increased SIP | Extra Wealth |\n|-----------|------------|---------------|-------------|\n| 5 Years | ₹20.5L | ₹32.8L | +₹12.3L |\n| 10 Years | ₹57.9L | ₹92.6L | +₹34.7L |\n| 20 Years | ₹2.5 Cr | ₹4.0 Cr | +₹1.5 Cr |\n\nYou have ₹67K monthly surplus — ₹15K extra SIP is very comfortable.\n\n**My pick**: SBI Bluechip Fund + SBI Small Cap Fund (70:30 split)\n\nWant me to set this up?",

  "What if I lose my job?":
    "Let me run the scenario... ⚠️\n\n**Job Loss Simulation (6 months zero income)**:\n\n- 💰 Current liquid savings: ₹17,37,000\n- 📉 Monthly burn rate: ₹58,000\n- ⏱️ **Survival time: 11.8 months** ✅\n\nYou're in a **safe position**! Your emergency fund covers nearly 12 months.\n\nHowever, here's what I'd recommend:\n- 📌 Keep 6 months expenses (₹3.5L) in a liquid fund — not FD\n- 📌 Consider term insurance (₹1 Cr cover at ~₹800/month)\n- 📌 Upskill fund — set aside ₹50K for career transition\n\nYour financial discipline has prepared you well! 💪",

  "How's my credit score?":
    "Your CIBIL Score: **782** 📊\n\nRating: **Very Good** (750-799 range)\n\n**What's working:**\n- ✅ No missed payments ever\n- ✅ Credit utilization at 15% (excellent)\n- ✅ Account age: 7+ years\n- ✅ Mix of credit types\n\n**To reach 800+:**\n- Keep credit utilization below 10%\n- Don't close old credit cards\n- Avoid multiple loan inquiries\n\nAt 782, you qualify for the **best interest rates** on all SBI loans.\n\nFun fact: Top 15% of Indians have a score above 750! 🏆",

  "When can I retire early?":
    "Interesting question! Let me calculate... 🧮\n\n**Assumptions:**\n- Current age: 29\n- Monthly expenses: ₹58,000 (growing 7%/year)\n- Current investments: ₹25L\n- Monthly SIP: ₹25,000\n- Expected returns: 12% CAGR\n\n**FIRE Target (25x annual expenses):** ₹3.2 Cr\n\n| Scenario | SIP Amount | FIRE Age |\n|----------|-----------|----------|\n| Current | ₹25K/mo | 47 years |\n| Moderate | ₹40K/mo | 43 years |\n| Aggressive | ₹60K/mo | 39 years |\n\nWith aggressive saving, you could retire at **39**! That's just 10 years away.\n\n**My advice**: Gradually increase SIP by ₹5K every 6 months. You'll barely notice the difference but retire 4 years earlier!",

  "Should I take a car loan now?":
    "Let me analyze... 🚗\n\n**Your Car Loan Eligibility:**\n- Pre-approved limit: **₹12 Lakh**\n- Interest rate: **8.65% p.a.**\n- Tenure: 5 years\n\n**For a ₹10 Lakh car:**\n- Down payment (15%): ₹1,50,000\n- Loan amount: ₹8,50,000\n- Monthly EMI: ₹17,400\n- Total interest: ₹1,94,000\n\n**Impact on your finances:**\n- Health Score: 78 → 68 (-10 points)\n- Monthly savings: ₹67K → ₹49.6K\n- Still comfortable! ✅\n\n**My verdict**: You CAN afford it, but consider:\n- 🤔 Wait 3 months and save for a larger down payment\n- 💡 A ₹3L down payment reduces EMI to ₹14,300\n- 🎯 Your home purchase goal is more important — prioritize that\n\nWant to explore specific car models and loan options?",
};

export function getAIResponse(question: string): string {
  // Check for exact match first
  if (chatResponses[question]) return chatResponses[question];

  // Check for partial match
  const lowerQ = question.toLowerCase();
  for (const [key, value] of Object.entries(chatResponses)) {
    if (lowerQ.includes(key.toLowerCase().split(" ").slice(1, 3).join(" "))) {
      return value;
    }
  }

  // Default response
  return `Great question! Based on your banking data, here's what I can tell you:\n\nYour financial profile shows strong fundamentals with a **health score of 78/100**. Your savings rate is excellent at 53%, and you have zero debt obligations.\n\n**Key insights:**\n- 💰 Monthly surplus: ₹67,000\n- 📈 Salary growth: 25% this year\n- 🛡️ Emergency fund: 8.4 months covered\n- 💳 Credit score: 782 (Very Good)\n\nI'd recommend focusing on:\n1. Increasing your SIP from ₹25K to ₹40K/month\n2. Exploring the pre-approved home loan offer\n3. Starting a tax-saving ELSS investment\n\nWould you like me to dive deeper into any of these areas?`;
}
