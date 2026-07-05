export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  amount: number;
  type: "credit" | "debit";
}

export interface MonthlyFinancials {
  month: string;
  income: number;
  spending: number;
  savings: number;
  rent: number;
  emi: number;
  investments: number;
  groceries: number;
  utilities: number;
  entertainment: number;
  education: number;
  travel: number;
  medical: number;
  upiTransactions: number;
}

export interface Loan {
  type: string;
  amount: number;
  emi: number;
  remainingMonths: number;
  interestRate: number;
  collateral?: string;
  autoPayStatus?: "active" | "declined" | "disabled";
}

export interface FixedDeposit {
  id: string;
  amount: number;
  interestRate: number;
  durationMonths: number;
  status: "approved" | "rejected" | "active";
}

export interface Customer {
  id: string;
  name: string;
  age: number;
  occupation: string;
  accountType: string;
  avatar: string;
  email: string;
  phone: string;
  city: string;
  monthlySalary: number;
  salaryGrowth: number;
  accountBalance: number;
  savingsBalance: number;
  fdBalance: number;
  creditScore: number;
  creditCardLimit: number;
  creditCardUsed: number;
  existingLoans: Loan[];
  fixedDeposits: FixedDeposit[];
  monthlyData: MonthlyFinancials[];
  recentTransactions: Transaction[];
  tags: string[];
}

export const customers: Customer[] = [
  {
    id: "cust-001",
    name: "Arjun Mehta",
    age: 29,
    occupation: "Software Engineer",
    accountType: "Salary Account",
    avatar: "AM",
    email: "arjun.mehta@email.com",
    phone: "+91 98765 43210",
    city: "Bangalore",
    monthlySalary: 125000,
    salaryGrowth: 25,
    accountBalance: 487000,
    savingsBalance: 1250000,
    fdBalance: 500000,
    creditScore: 782,
    creditCardLimit: 300000,
    creditCardUsed: 45000,
    existingLoans: [],
    fixedDeposits: [
      { id: "fd-1", amount: 500000, interestRate: 7.1, durationMonths: 12, status: "active" },
      { id: "fd-2", amount: 100000, interestRate: 7.25, durationMonths: 24, status: "approved" }
    ],
    tags: ["high-earner", "tech-professional", "savings-focused", "home-buyer-potential"],
    monthlyData: [
      { month: "Jan", income: 100000, spending: 52000, savings: 48000, rent: 22000, emi: 0, investments: 15000, groceries: 8000, utilities: 3000, entertainment: 5000, education: 0, travel: 2000, medical: 1000, upiTransactions: 45 },
      { month: "Feb", income: 100000, spending: 55000, savings: 45000, rent: 22000, emi: 0, investments: 15000, groceries: 8500, utilities: 3200, entertainment: 4500, education: 0, travel: 3000, medical: 800, upiTransactions: 52 },
      { month: "Mar", income: 105000, spending: 54000, savings: 51000, rent: 22000, emi: 0, investments: 18000, groceries: 8000, utilities: 3000, entertainment: 5000, education: 0, travel: 1500, medical: 500, upiTransactions: 48 },
      { month: "Apr", income: 105000, spending: 58000, savings: 47000, rent: 22000, emi: 0, investments: 18000, groceries: 8200, utilities: 2800, entertainment: 6000, education: 0, travel: 5000, medical: 1000, upiTransactions: 55 },
      { month: "May", income: 115000, spending: 56000, savings: 59000, rent: 22000, emi: 0, investments: 20000, groceries: 8500, utilities: 3000, entertainment: 4800, education: 0, travel: 2500, medical: 1200, upiTransactions: 50 },
      { month: "Jun", income: 115000, spending: 53000, savings: 62000, rent: 22000, emi: 0, investments: 20000, groceries: 8000, utilities: 3200, entertainment: 5000, education: 0, travel: 1000, medical: 800, upiTransactions: 47 },
      { month: "Jul", income: 120000, spending: 57000, savings: 63000, rent: 22000, emi: 0, investments: 22000, groceries: 8300, utilities: 3000, entertainment: 5200, education: 0, travel: 3500, medical: 1000, upiTransactions: 53 },
      { month: "Aug", income: 120000, spending: 55000, savings: 65000, rent: 22000, emi: 0, investments: 22000, groceries: 8100, utilities: 2900, entertainment: 4500, education: 0, travel: 2000, medical: 1500, upiTransactions: 49 },
      { month: "Sep", income: 125000, spending: 59000, savings: 66000, rent: 22000, emi: 0, investments: 25000, groceries: 8400, utilities: 3100, entertainment: 5500, education: 0, travel: 4000, medical: 1000, upiTransactions: 56 },
      { month: "Oct", income: 125000, spending: 54000, savings: 71000, rent: 0, emi: 0, investments: 25000, groceries: 8000, utilities: 3000, entertainment: 4800, education: 0, travel: 2000, medical: 1200, upiTransactions: 51 },
      { month: "Nov", income: 125000, spending: 52000, savings: 73000, rent: 0, emi: 0, investments: 25000, groceries: 8200, utilities: 3200, entertainment: 4500, education: 0, travel: 1500, medical: 600, upiTransactions: 44 },
      { month: "Dec", income: 125000, spending: 58000, savings: 67000, rent: 0, emi: 0, investments: 25000, groceries: 8500, utilities: 3000, entertainment: 6500, education: 0, travel: 5000, medical: 1000, upiTransactions: 58 },
    ],
    recentTransactions: [
      { id: "t1", date: "2024-12-15", description: "Housing.com Premium", amount: 999, type: "debit", category: "property" },
      { id: "t2", date: "2024-12-14", description: "Salary Credit", amount: 125000, type: "credit", category: "salary" },
      { id: "t3", date: "2024-12-13", description: "MagicBricks Payment", amount: 1500, type: "debit", category: "property" },
      { id: "t4", date: "2024-12-12", description: "SBI MF SIP", amount: 25000, type: "debit", category: "investment" },
      { id: "t5", date: "2024-12-11", description: "Swiggy", amount: 650, type: "debit", category: "food" },
      { id: "t6", date: "2024-12-10", description: "Amazon", amount: 3200, type: "debit", category: "shopping" },
      { id: "t7", date: "2024-12-09", description: "Electricity Bill", amount: 2800, type: "debit", category: "utilities" },
      { id: "t8", date: "2024-12-08", description: "Petrol", amount: 3500, type: "debit", category: "transport" },
    ],
  },
  {
    id: "cust-002",
    name: "Priya Sharma",
    age: 22,
    occupation: "Engineering Student",
    accountType: "Student Account",
    avatar: "PS",
    email: "priya.sharma@email.com",
    phone: "+91 87654 32109",
    city: "Delhi",
    monthlySalary: 0,
    salaryGrowth: 0,
    accountBalance: 45000,
    savingsBalance: 120000,
    fdBalance: 0,
    creditScore: 690,
    creditCardLimit: 50000,
    creditCardUsed: 12000,
    existingLoans: [],
    fixedDeposits: [
      { id: "fd-3", amount: 50000, interestRate: 6.5, durationMonths: 6, status: "rejected" }
    ],
    tags: ["student", "education-focused", "budget-conscious"],
    monthlyData: [
      { month: "Jan", income: 25000, spending: 22000, savings: 3000, rent: 8000, emi: 0, investments: 0, groceries: 5000, utilities: 1500, entertainment: 3000, education: 8000, travel: 500, medical: 0, upiTransactions: 35 },
      { month: "Feb", income: 25000, spending: 23000, savings: 2000, rent: 8000, emi: 0, investments: 0, groceries: 5200, utilities: 1500, entertainment: 2800, education: 8500, travel: 0, medical: 500, upiTransactions: 38 },
      { month: "Mar", income: 25000, spending: 28000, savings: -3000, rent: 8000, emi: 0, investments: 0, groceries: 5000, utilities: 1500, entertainment: 2500, education: 15000, travel: 1000, medical: 0, upiTransactions: 42 },
      { month: "Apr", income: 25000, spending: 24000, savings: 1000, rent: 8000, emi: 0, investments: 0, groceries: 5100, utilities: 1400, entertainment: 3200, education: 9000, travel: 800, medical: 500, upiTransactions: 36 },
      { month: "May", income: 25000, spending: 21000, savings: 4000, rent: 8000, emi: 0, investments: 0, groceries: 4800, utilities: 1500, entertainment: 2500, education: 7500, travel: 200, medical: 0, upiTransactions: 33 },
      { month: "Jun", income: 25000, spending: 26000, savings: -1000, rent: 8000, emi: 0, investments: 0, groceries: 5000, utilities: 1500, entertainment: 3500, education: 12000, travel: 1500, medical: 500, upiTransactions: 40 },
      { month: "Jul", income: 30000, spending: 25000, savings: 5000, rent: 8000, emi: 0, investments: 0, groceries: 5200, utilities: 1500, entertainment: 3000, education: 10000, travel: 300, medical: 0, upiTransactions: 37 },
      { month: "Aug", income: 30000, spending: 27000, savings: 3000, rent: 8000, emi: 0, investments: 0, groceries: 5100, utilities: 1600, entertainment: 2800, education: 12500, travel: 500, medical: 500, upiTransactions: 41 },
      { month: "Sep", income: 30000, spending: 32000, savings: -2000, rent: 8000, emi: 0, investments: 0, groceries: 5000, utilities: 1500, entertainment: 2500, education: 18000, travel: 0, medical: 1000, upiTransactions: 44 },
      { month: "Oct", income: 30000, spending: 26000, savings: 4000, rent: 8000, emi: 0, investments: 0, groceries: 5300, utilities: 1500, entertainment: 3200, education: 11000, travel: 500, medical: 0, upiTransactions: 39 },
      { month: "Nov", income: 30000, spending: 24000, savings: 6000, rent: 8000, emi: 0, investments: 0, groceries: 5000, utilities: 1500, entertainment: 2800, education: 9500, travel: 200, medical: 500, upiTransactions: 34 },
      { month: "Dec", income: 30000, spending: 29000, savings: 1000, rent: 8000, emi: 0, investments: 0, groceries: 5200, utilities: 1500, entertainment: 4000, education: 13000, travel: 2000, medical: 300, upiTransactions: 43 },
    ],
    recentTransactions: [
      { id: "t1", date: "2024-12-15", description: "College Fees", amount: 12000, type: "debit", category: "education" },
      { id: "t2", date: "2024-12-14", description: "Parent Transfer", amount: 30000, type: "credit", category: "transfer" },
      { id: "t3", date: "2024-12-13", description: "Books - Flipkart", amount: 2500, type: "debit", category: "education" },
      { id: "t4", date: "2024-12-12", description: "Hostel Rent", amount: 8000, type: "debit", category: "rent" },
      { id: "t5", date: "2024-12-11", description: "Zomato", amount: 450, type: "debit", category: "food" },
      { id: "t6", date: "2024-12-10", description: "Coaching Class", amount: 5000, type: "debit", category: "education" },
    ],
  },
  {
    id: "cust-003",
    name: "Vikram Patel",
    age: 42,
    occupation: "Business Owner",
    accountType: "Current Account",
    avatar: "VP",
    email: "vikram.patel@email.com",
    phone: "+91 76543 21098",
    city: "Mumbai",
    monthlySalary: 350000,
    salaryGrowth: 15,
    accountBalance: 2800000,
    savingsBalance: 5500000,
    fdBalance: 2000000,
    creditScore: 810,
    creditCardLimit: 1000000,
    creditCardUsed: 180000,
    existingLoans: [
      { type: "Business Loan", amount: 2500000, emi: 55000, remainingMonths: 36, interestRate: 10.5, collateral: "Commercial Property", autoPayStatus: "active" },
      { type: "Personal Loan", amount: 800000, emi: 22000, remainingMonths: 48, interestRate: 11.2, collateral: "Land Parcel", autoPayStatus: "declined" }
    ],
    fixedDeposits: [
      { id: "fd-4", amount: 2000000, interestRate: 7.5, durationMonths: 36, status: "active" }
    ],
    tags: ["business-owner", "high-net-worth", "investment-savvy", "expansion-mode"],
    monthlyData: [
      { month: "Jan", income: 300000, spending: 185000, savings: 115000, rent: 45000, emi: 55000, investments: 50000, groceries: 15000, utilities: 8000, entertainment: 12000, education: 15000, travel: 8000, medical: 2000, upiTransactions: 85 },
      { month: "Feb", income: 310000, spending: 190000, savings: 120000, rent: 45000, emi: 55000, investments: 50000, groceries: 15500, utilities: 8200, entertainment: 10000, education: 15000, travel: 5000, medical: 3000, upiTransactions: 92 },
      { month: "Mar", income: 320000, spending: 195000, savings: 125000, rent: 45000, emi: 55000, investments: 55000, groceries: 16000, utilities: 8000, entertainment: 14000, education: 15000, travel: 12000, medical: 2500, upiTransactions: 88 },
      { month: "Apr", income: 310000, spending: 200000, savings: 110000, rent: 45000, emi: 55000, investments: 55000, groceries: 15200, utilities: 7800, entertainment: 11000, education: 15000, travel: 15000, medical: 1500, upiTransactions: 95 },
      { month: "May", income: 330000, spending: 188000, savings: 142000, rent: 45000, emi: 55000, investments: 60000, groceries: 15800, utilities: 8000, entertainment: 9000, education: 15000, travel: 5000, medical: 2000, upiTransactions: 90 },
      { month: "Jun", income: 340000, spending: 192000, savings: 148000, rent: 45000, emi: 55000, investments: 60000, groceries: 15500, utilities: 8200, entertainment: 12000, education: 15000, travel: 6000, medical: 2500, upiTransactions: 87 },
      { month: "Jul", income: 335000, spending: 198000, savings: 137000, rent: 45000, emi: 55000, investments: 65000, groceries: 16000, utilities: 8000, entertainment: 13000, education: 15000, travel: 10000, medical: 1800, upiTransactions: 93 },
      { month: "Aug", income: 345000, spending: 195000, savings: 150000, rent: 45000, emi: 55000, investments: 65000, groceries: 15500, utilities: 7900, entertainment: 11000, education: 15000, travel: 8000, medical: 2500, upiTransactions: 91 },
      { month: "Sep", income: 340000, spending: 202000, savings: 138000, rent: 45000, emi: 55000, investments: 65000, groceries: 16200, utilities: 8100, entertainment: 14000, education: 15000, travel: 12000, medical: 3000, upiTransactions: 96 },
      { month: "Oct", income: 350000, spending: 190000, savings: 160000, rent: 45000, emi: 55000, investments: 70000, groceries: 15800, utilities: 8000, entertainment: 10500, education: 15000, travel: 6000, medical: 1500, upiTransactions: 89 },
      { month: "Nov", income: 350000, spending: 195000, savings: 155000, rent: 45000, emi: 55000, investments: 70000, groceries: 16000, utilities: 8200, entertainment: 11000, education: 15000, travel: 8000, medical: 2000, upiTransactions: 94 },
      { month: "Dec", income: 350000, spending: 210000, savings: 140000, rent: 45000, emi: 55000, investments: 70000, groceries: 16500, utilities: 8000, entertainment: 18000, education: 15000, travel: 20000, medical: 2500, upiTransactions: 102 },
    ],
    recentTransactions: [
      { id: "t1", date: "2024-12-15", description: "Business Revenue", amount: 350000, type: "credit", category: "business" },
      { id: "t2", date: "2024-12-14", description: "SBI MF SIP", amount: 70000, type: "debit", category: "investment" },
      { id: "t3", date: "2024-12-13", description: "Business Loan EMI", amount: 55000, type: "debit", category: "emi" },
      { id: "t4", date: "2024-12-12", description: "Office Rent", amount: 45000, type: "debit", category: "rent" },
      { id: "t5", date: "2024-12-11", description: "International Flight", amount: 65000, type: "debit", category: "travel" },
      { id: "t6", date: "2024-12-10", description: "Client Dinner", amount: 8500, type: "debit", category: "entertainment" },
    ],
  },
  {
    id: "cust-004",
    name: "Sunita Reddy",
    age: 35,
    occupation: "Marketing Manager",
    accountType: "Salary Account",
    avatar: "SR",
    email: "sunita.reddy@email.com",
    phone: "+91 65432 10987",
    city: "Hyderabad",
    monthlySalary: 85000,
    salaryGrowth: 8,
    accountBalance: 125000,
    savingsBalance: 380000,
    fdBalance: 200000,
    creditScore: 720,
    creditCardLimit: 200000,
    creditCardUsed: 95000,
    existingLoans: [
      { type: "Personal Loan", amount: 500000, emi: 18000, remainingMonths: 24, interestRate: 12.5, collateral: "None (Unsecured)", autoPayStatus: "active" },
    ],
    fixedDeposits: [
      { id: "fd-5", amount: 200000, interestRate: 7.1, durationMonths: 12, status: "active" }
    ],
    tags: ["mid-career", "wedding-planning", "debt-management", "aspiring-investor"],
    monthlyData: [
      { month: "Jan", income: 78000, spending: 68000, savings: 10000, rent: 18000, emi: 18000, investments: 5000, groceries: 10000, utilities: 4000, entertainment: 8000, education: 0, travel: 3000, medical: 2000, upiTransactions: 62 },
      { month: "Feb", income: 78000, spending: 72000, savings: 6000, rent: 18000, emi: 18000, investments: 5000, groceries: 10500, utilities: 4200, entertainment: 7000, education: 0, travel: 5000, medical: 4300, upiTransactions: 68 },
      { month: "Mar", income: 80000, spending: 75000, savings: 5000, rent: 18000, emi: 18000, investments: 5000, groceries: 10000, utilities: 4000, entertainment: 9000, education: 0, travel: 8000, medical: 3000, upiTransactions: 72 },
      { month: "Apr", income: 80000, spending: 70000, savings: 10000, rent: 18000, emi: 18000, investments: 5000, groceries: 10200, utilities: 3800, entertainment: 7500, education: 0, travel: 4000, medical: 3500, upiTransactions: 65 },
      { month: "May", income: 82000, spending: 74000, savings: 8000, rent: 18000, emi: 18000, investments: 5000, groceries: 10500, utilities: 4000, entertainment: 8500, education: 0, travel: 6000, medical: 4000, upiTransactions: 70 },
      { month: "Jun", income: 82000, spending: 85000, savings: -3000, rent: 18000, emi: 18000, investments: 5000, groceries: 10000, utilities: 4200, entertainment: 12000, education: 0, travel: 15000, medical: 2800, upiTransactions: 78 },
      { month: "Jul", income: 83000, spending: 78000, savings: 5000, rent: 18000, emi: 18000, investments: 5000, groceries: 10800, utilities: 4000, entertainment: 9000, education: 0, travel: 8000, medical: 5200, upiTransactions: 74 },
      { month: "Aug", income: 83000, spending: 80000, savings: 3000, rent: 18000, emi: 18000, investments: 5000, groceries: 10500, utilities: 3900, entertainment: 10000, education: 0, travel: 10000, medical: 4600, upiTransactions: 76 },
      { month: "Sep", income: 85000, spending: 82000, savings: 3000, rent: 18000, emi: 18000, investments: 5000, groceries: 10200, utilities: 4000, entertainment: 12000, education: 0, travel: 10000, medical: 4800, upiTransactions: 80 },
      { month: "Oct", income: 85000, spending: 90000, savings: -5000, rent: 18000, emi: 18000, investments: 5000, groceries: 10800, utilities: 4000, entertainment: 15000, education: 0, travel: 12000, medical: 7200, upiTransactions: 85 },
      { month: "Nov", income: 85000, spending: 88000, savings: -3000, rent: 18000, emi: 18000, investments: 5000, groceries: 10500, utilities: 4200, entertainment: 18000, education: 0, travel: 8000, medical: 6300, upiTransactions: 82 },
      { month: "Dec", income: 85000, spending: 95000, savings: -10000, rent: 18000, emi: 18000, investments: 5000, groceries: 11000, utilities: 4000, entertainment: 22000, education: 0, travel: 10000, medical: 7000, upiTransactions: 90 },
    ],
    recentTransactions: [
      { id: "t1", date: "2024-12-15", description: "Salary Credit", amount: 85000, type: "credit", category: "salary" },
      { id: "t2", date: "2024-12-14", description: "Tanishq Jewellers", amount: 45000, type: "debit", category: "shopping" },
      { id: "t3", date: "2024-12-13", description: "Wedding Venue Booking", amount: 25000, type: "debit", category: "wedding" },
      { id: "t4", date: "2024-12-12", description: "Personal Loan EMI", amount: 18000, type: "debit", category: "emi" },
      { id: "t5", date: "2024-12-11", description: "Myntra", amount: 8500, type: "debit", category: "shopping" },
      { id: "t6", date: "2024-12-10", description: "House Rent", amount: 18000, type: "debit", category: "rent" },
    ],
  },
];

export function getCustomerById(id: string): Customer | undefined {
  return customers.find((c) => c.id === id);
}
