"use client";
import { useCustomer } from "@/lib/customer-context";
import { getPredictionsByCustomer, getHighPriorityPredictions } from "@/data/predictions";
import { calculateFinancialHealth } from "@/lib/financial-health";
import { formatCurrencyFull, formatPercent, getScoreColor } from "@/lib/utils";
import { useState, useEffect, useRef } from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar,
} from "recharts";
import {
  Wallet, HeartPulse, Brain, PiggyBank, TrendingUp,
  TrendingDown, ArrowRight, Sparkles, X, CheckCircle,
  AlertTriangle, CreditCard, Building, Banknote, ShieldAlert
} from "lucide-react";
import Link from "next/link";

function AnimatedNumber({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<number | null>(null);
  useEffect(() => {
    const start = 0;
    const duration = 1500;
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(start + (value - start) * eased));
      if (progress < 1) ref.current = requestAnimationFrame(animate);
    };
    ref.current = requestAnimationFrame(animate);
    return () => { if (ref.current) cancelAnimationFrame(ref.current); };
  }, [value]);
  return <span>{prefix}{display.toLocaleString("en-IN")}{suffix}</span>;
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload) return null;
  return (
    <div style={{
      background: "rgba(17,24,39,0.95)", border: "1px solid rgba(var(--bw-rgb),0.1)",
      borderRadius: 10, padding: "10px 14px", fontSize: 13,
    }}>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
      {payload.map((p: any) => (
        <div key={p.dataKey} style={{ color: p.color, marginTop: 2 }}>
          {p.name}: ₹{p.value?.toLocaleString("en-IN")}
        </div>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const { customer } = useCustomer();
  const health = calculateFinancialHealth(customer);
  const predictions = getPredictionsByCustomer(customer.id);
  const highPriority = getHighPriorityPredictions(customer.id);
  const topPrediction = highPriority[0];
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); setBannerDismissed(false); }, [customer.id]);

  const latest = customer.monthlyData[customer.monthlyData.length - 1];
  const prevMonth = customer.monthlyData[customer.monthlyData.length - 2];
  const savingsRate = ((latest.savings / (latest.income || 1)) * 100);
  const savingsChange = savingsRate - ((prevMonth.savings / (prevMonth.income || 1)) * 100);

  if (!mounted) return null;

  return (
    <div style={{ maxWidth: 1200 }}>
      {/* Header */}
      <div style={{ marginBottom: 28, animation: "slideUp 0.4s ease-out" }}>
        <h1 style={{ fontSize: 28, fontWeight: 700 }}>
          Welcome back, <span className="gradient-text">{customer.name.split(" ")[0]}</span> 👋
        </h1>
        <p style={{ color: "var(--text-secondary)", marginTop: 4, fontSize: 14 }}>
          Here&apos;s your AI-powered financial overview for today
        </p>
      </div>

      {/* AI Notification Banner */}
      {topPrediction && !bannerDismissed && (
        <div className="notification-banner" style={{
          padding: "18px 22px", marginBottom: 24, display: "flex",
          alignItems: "center", gap: 16,
        }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: "linear-gradient(135deg, rgba(16,185,129,0.2), rgba(6,182,212,0.2))",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
            flexShrink: 0,
          }}>
            {topPrediction.emoji}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <Sparkles size={14} style={{ color: "#10b981" }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: "#10b981", textTransform: "uppercase", letterSpacing: 0.5 }}>
                AI Recommendation
              </span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 500 }}>{topPrediction.recommendedAction}</div>
          </div>
          <Link href="/predictions" style={{
            padding: "8px 18px", borderRadius: 10,
            background: "linear-gradient(135deg, #10b981, #059669)",
            color: "white", fontWeight: 600, fontSize: 13, textDecoration: "none",
            display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap",
          }}>
            Explore <ArrowRight size={14} />
          </Link>
          <button onClick={() => setBannerDismissed(true)} style={{
            background: "none", border: "none", color: "var(--text-muted)",
            cursor: "pointer", padding: 4,
          }}>
            <X size={16} />
          </button>
        </div>
      )}

      {/* Metric Cards */}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28,
      }}>
        {[
          {
            label: "Account Balance",
            value: customer.accountBalance,
            prefix: "₹",
            change: "+12.5%",
            positive: true,
            icon: Wallet,
            className: "metric-blue",
          },
          {
            label: "Health Score",
            value: health.overallScore,
            suffix: "/100",
            change: health.label,
            positive: health.overallScore >= 60,
            icon: HeartPulse,
            className: "metric-green",
          },
          {
            label: "AI Predictions",
            value: predictions.length,
            suffix: " active",
            change: `${highPriority.length} high priority`,
            positive: true,
            icon: Brain,
            className: "metric-purple",
          },
          {
            label: "Savings Rate",
            value: Math.round(savingsRate),
            suffix: "%",
            change: `${savingsChange >= 0 ? "+" : ""}${savingsChange.toFixed(1)}%`,
            positive: savingsChange >= 0,
            icon: PiggyBank,
            className: "metric-gold",
          },
        ].map((metric, i) => {
          const Icon = metric.icon;
          return (
            <div key={i} className={`glass-card ${metric.className}`} style={{
              padding: "20px", animation: `slideUp 0.5s ease-out ${i * 100}ms both`,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 12 }}>
                <span style={{ fontSize: 13, color: "var(--text-secondary)", fontWeight: 500 }}>{metric.label}</span>
                <Icon size={18} style={{ color: "var(--text-muted)" }} />
              </div>
              <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 6 }}>
                <AnimatedNumber value={metric.value} prefix={metric.prefix || ""} suffix={metric.suffix || ""} />
              </div>
              <div style={{
                display: "flex", alignItems: "center", gap: 4, fontSize: 12,
                color: metric.positive ? "#10b981" : "#f87171",
              }}>
                {metric.positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {metric.change}
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 20, marginBottom: 28 }}>
        {/* Income vs Spending Chart */}
        <div className="glass-card" style={{ padding: "20px", animation: "slideUp 0.6s ease-out 400ms both" }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Income vs Spending</h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={customer.monthlyData}>
              <defs>
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#667eea" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#667eea" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(var(--bw-rgb),0.05)" />
              <XAxis dataKey="month" stroke="rgba(var(--bw-rgb),0.3)" fontSize={12} />
              <YAxis stroke="rgba(var(--bw-rgb),0.3)" fontSize={12} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="income" name="Income" stroke="#667eea" fill="url(#incomeGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="spending" name="Spending" stroke="#f59e0b" fill="url(#spendGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Spending Breakdown */}
        <div className="glass-card" style={{ padding: "20px", animation: "slideUp 0.6s ease-out 500ms both" }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Monthly Breakdown</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={[
              { name: "Rent", value: latest.rent, fill: "#667eea" },
              { name: "EMI", value: latest.emi, fill: "#ef4444" },
              { name: "Invest", value: latest.investments, fill: "#10b981" },
              { name: "Food", value: latest.groceries, fill: "#f59e0b" },
              { name: "Fun", value: latest.entertainment, fill: "#8b5cf6" },
              { name: "Travel", value: latest.travel, fill: "#06b6d4" },
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(var(--bw-rgb),0.05)" />
              <XAxis dataKey="name" stroke="rgba(var(--bw-rgb),0.3)" fontSize={12} />
              <YAxis stroke="rgba(var(--bw-rgb),0.3)" fontSize={12} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" name="Amount" radius={[6, 6, 0, 0]}>
                {[
                  { name: "Rent", fill: "#667eea" },
                  { name: "EMI", fill: "#ef4444" },
                  { name: "Invest", fill: "#10b981" },
                  { name: "Food", fill: "#f59e0b" },
                  { name: "Fun", fill: "#8b5cf6" },
                  { name: "Travel", fill: "#06b6d4" },
                ].map((entry, idx) => (
                  <rect key={idx} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* New Row: Loans & FDs */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 28 }}>
        {/* Loans Profile */}
        <div className="glass-card" style={{ padding: "20px", animation: "slideUp 0.6s ease-out 550ms both" }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
            <Building size={18} style={{ color: "#667eea" }} />
            Active Loans & Collateral
          </h3>
          {customer.existingLoans.length === 0 ? (
            <div style={{ fontSize: 13, color: "var(--text-muted)", textAlign: "center", padding: "20px" }}>No active loans</div>
          ) : (
            customer.existingLoans.map((loan, i) => (
              <div key={i} style={{
                padding: "16px", borderRadius: 12, marginBottom: 12,
                background: "rgba(var(--bw-rgb),0.03)", border: "1px solid rgba(var(--bw-rgb),0.05)",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 12 }}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600 }}>{loan.type}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>
                      Collateral: <span style={{ color: "var(--text-secondary)" }}>{loan.collateral || "Unsecured"}</span>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 16, fontWeight: 700, color: "#667eea" }}>₹{loan.amount.toLocaleString("en-IN")}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>EMI: ₹{loan.emi.toLocaleString("en-IN")}</div>
                  </div>
                </div>
                {/* Auto-pay Status */}
                <div style={{
                  padding: "8px 12px", borderRadius: 8, fontSize: 12, display: "flex", alignItems: "center", gap: 8,
                  background: loan.autoPayStatus === "declined" ? "rgba(239,68,68,0.1)" : "rgba(16,185,129,0.1)",
                  border: `1px solid ${loan.autoPayStatus === "declined" ? "rgba(239,68,68,0.2)" : "rgba(16,185,129,0.2)"}`,
                }}>
                  {loan.autoPayStatus === "declined" ? (
                    <>
                      <ShieldAlert size={14} style={{ color: "#ef4444" }} />
                      <span style={{ color: "#ef4444", fontWeight: 600 }}>Auto-Pay Declined (Insufficient Funds)</span>
                      <button style={{ marginLeft: "auto", background: "#ef4444", color: "white", border: "none", borderRadius: 4, padding: "4px 8px", fontSize: 10, cursor: "pointer", fontWeight: 600 }}>PAY NOW</button>
                    </>
                  ) : (
                    <>
                      <CheckCircle size={14} style={{ color: "#10b981" }} />
                      <span style={{ color: "#10b981", fontWeight: 600 }}>Auto-Pay Active</span>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Fixed Deposits */}
        <div className="glass-card" style={{ padding: "20px", animation: "slideUp 0.6s ease-out 550ms both" }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
            <Banknote size={18} style={{ color: "#10b981" }} />
            Fixed Deposits & Interest Rates
          </h3>
          
          <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
            <div style={{ flex: 1, padding: "10px", background: "rgba(var(--bw-rgb),0.02)", borderRadius: 8, border: "1px solid rgba(var(--bw-rgb),0.05)", textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>1 Year Rate</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#10b981" }}>7.10%</div>
            </div>
            <div style={{ flex: 1, padding: "10px", background: "rgba(var(--bw-rgb),0.02)", borderRadius: 8, border: "1px solid rgba(var(--bw-rgb),0.05)", textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>2 Year Rate</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#10b981" }}>7.25%</div>
            </div>
            <div style={{ flex: 1, padding: "10px", background: "rgba(var(--bw-rgb),0.02)", borderRadius: 8, border: "1px solid rgba(var(--bw-rgb),0.05)", textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>3 Year Rate</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#10b981" }}>7.50%</div>
            </div>
          </div>

          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 12 }}>Your Deposits</div>
          {(!customer.fixedDeposits || customer.fixedDeposits.length === 0) ? (
            <div style={{ fontSize: 13, color: "var(--text-muted)", textAlign: "center", padding: "10px" }}>No active FDs</div>
          ) : (
            customer.fixedDeposits.map((fd, i) => (
              <div key={i} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px",
                background: "rgba(var(--bw-rgb),0.03)", borderRadius: 10, marginBottom: 8,
              }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>₹{fd.amount.toLocaleString("en-IN")}</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{fd.durationMonths} Months @ {fd.interestRate}%</div>
                </div>
                <div style={{
                  padding: "4px 10px", borderRadius: 12, fontSize: 11, fontWeight: 600, textTransform: "capitalize",
                  background: fd.status === "approved" || fd.status === "active" ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.15)",
                  color: fd.status === "approved" || fd.status === "active" ? "#10b981" : "#ef4444",
                }}>
                  {fd.status}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Bottom Row: Predictions + Recent Transactions */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Top Predictions */}
        <div className="glass-card" style={{ padding: "20px", animation: "slideUp 0.6s ease-out 600ms both" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ fontSize: 15, fontWeight: 600 }}>🧠 AI Life Event Predictions</h3>
            <Link href="/predictions" style={{ fontSize: 12, color: "#667eea", textDecoration: "none", fontWeight: 500 }}>
              View All →
            </Link>
          </div>
          {predictions.slice(0, 3).map((pred) => (
            <div key={pred.id} style={{
              display: "flex", alignItems: "center", gap: 14, padding: "12px 0",
              borderBottom: "1px solid rgba(var(--bw-rgb),0.05)",
            }}>
              <div style={{ fontSize: 24, width: 44, height: 44, borderRadius: 12,
                background: "rgba(var(--bw-rgb),0.04)", display: "flex",
                alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>{pred.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{pred.event}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{pred.timeframe}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: getScoreColor(pred.confidence) }}>
                  {pred.confidence}%
                </div>
                <div className={`tag tag-${pred.priority}`} style={{ fontSize: 10 }}>
                  {pred.priority}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Transactions */}
        <div className="glass-card" style={{ padding: "20px", animation: "slideUp 0.6s ease-out 700ms both" }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Recent Transactions</h3>
          {customer.recentTransactions.slice(0, 6).map((tx) => (
            <div key={tx.id} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "10px 0",
              borderBottom: "1px solid rgba(var(--bw-rgb),0.05)",
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: tx.type === "credit" ? "rgba(16,185,129,0.12)" : "rgba(239,68,68,0.12)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                {tx.type === "credit" ? <TrendingUp size={16} style={{ color: "#10b981" }} /> : <TrendingDown size={16} style={{ color: "#f87171" }} />}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{tx.description}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{tx.date}</div>
              </div>
              <div style={{
                fontSize: 14, fontWeight: 600,
                color: tx.type === "credit" ? "#10b981" : "#f87171",
              }}>
                {tx.type === "credit" ? "+" : "-"}₹{tx.amount.toLocaleString("en-IN")}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
