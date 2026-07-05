"use client";
import { useCustomer } from "@/lib/customer-context";
import { calculateFinancialHealth } from "@/lib/financial-health";
import { getPredictionsByCustomer } from "@/data/predictions";
import { getScoreColor } from "@/lib/utils";
import { useState, useEffect } from "react";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
} from "recharts";
import { User, MapPin, Briefcase, CreditCard, Shield, TrendingUp } from "lucide-react";

export default function DigitalTwinPage() {
  const { customer } = useCustomer();
  const health = calculateFinancialHealth(customer);
  const predictions = getPredictionsByCustomer(customer.id);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  const latest = customer.monthlyData[customer.monthlyData.length - 1];
  const savingsRate = ((latest.savings / (latest.income || 1)) * 100);
  const totalEMI = customer.existingLoans.reduce((s, l) => s + l.emi, 0);

  // Radar data
  const radarData = health.breakdown.map((b) => ({
    subject: b.label,
    score: Math.round((b.score / b.maxScore) * 100),
    fullMark: 100,
  }));

  // Project future net worth
  const currentNetWorth = customer.accountBalance + customer.savingsBalance + customer.fdBalance;
  const monthlyInvestment = latest.investments;
  const projections = [
    { year: "Now", netWorth: currentNetWorth },
    { year: "1Y", netWorth: Math.round(currentNetWorth + (latest.savings * 12) + (monthlyInvestment * 12 * 0.12)) },
    { year: "2Y", netWorth: Math.round(currentNetWorth + (latest.savings * 24) + (monthlyInvestment * 24 * 0.24)) },
    { year: "3Y", netWorth: Math.round(currentNetWorth + (latest.savings * 36) + (monthlyInvestment * 36 * 0.4)) },
    { year: "5Y", netWorth: Math.round(currentNetWorth + (latest.savings * 60) + (monthlyInvestment * 60 * 0.8)) },
  ];

  return (
    <div style={{ maxWidth: 1000 }}>
      <div style={{ marginBottom: 28, animation: "slideUp 0.4s ease-out" }}>
        <h1 style={{ fontSize: 28, fontWeight: 700 }}>
          🪞 <span className="gradient-text">Digital Twin</span>
        </h1>
        <p style={{ color: "var(--text-secondary)", marginTop: 4, fontSize: 14 }}>
          Your AI-generated virtual financial profile — see past, present, and future
        </p>
      </div>

      {/* Profile Card */}
      <div className="glass-card" style={{
        padding: "28px", marginBottom: 24, display: "flex", gap: 24, alignItems: "center",
        animation: "slideUp 0.5s ease-out 100ms both",
      }}>
        <div style={{
          width: 80, height: 80, borderRadius: 20,
          background: "linear-gradient(135deg, #667eea, #764ba2)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 28, fontWeight: 700, color: "white", flexShrink: 0,
        }}>{customer.avatar}</div>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: 22, fontWeight: 700 }}>{customer.name}</h2>
          <div style={{ display: "flex", gap: 16, marginTop: 8, flexWrap: "wrap" }}>
            {[
              { icon: Briefcase, text: customer.occupation },
              { icon: MapPin, text: customer.city },
              { icon: CreditCard, text: customer.accountType },
              { icon: Shield, text: `Credit Score: ${customer.creditScore}` },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--text-secondary)" }}>
                  <Icon size={14} /> {item.text}
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 36, fontWeight: 700, color: getScoreColor(health.overallScore) }}>
            {health.overallScore}
          </div>
          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Health Score</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 24 }}>
        {/* Financial DNA Radar */}
        <div className="glass-card" style={{ padding: "24px", animation: "slideUp 0.5s ease-out 200ms both" }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>🧬 Financial DNA</h3>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(var(--bw-rgb),0.1)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "var(--text-secondary)", fontSize: 11 }} />
              <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
              <Radar name="Score" dataKey="score" stroke="#667eea" fill="#667eea" fillOpacity={0.2} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Key Attributes */}
        <div className="glass-card" style={{ padding: "24px", animation: "slideUp 0.5s ease-out 300ms both" }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>📊 Financial Attributes</h3>
          {[
            { label: "Monthly Income", value: `₹${latest.income.toLocaleString("en-IN")}`, color: "#667eea" },
            { label: "Savings Rate", value: `${savingsRate.toFixed(1)}%`, color: savingsRate > 20 ? "#10b981" : "#f59e0b" },
            { label: "Net Worth", value: `₹${currentNetWorth.toLocaleString("en-IN")}`, color: "#8b5cf6" },
            { label: "Monthly Investment", value: `₹${latest.investments.toLocaleString("en-IN")}`, color: "#06b6d4" },
            { label: "Total EMI", value: totalEMI > 0 ? `₹${totalEMI.toLocaleString("en-IN")}` : "None", color: totalEMI > 0 ? "#f59e0b" : "#10b981" },
            { label: "Credit Utilization", value: `${((customer.creditCardUsed / customer.creditCardLimit) * 100).toFixed(1)}%`, color: (customer.creditCardUsed / customer.creditCardLimit) < 0.3 ? "#10b981" : "#f59e0b" },
            { label: "FD Holdings", value: `₹${customer.fdBalance.toLocaleString("en-IN")}`, color: "#f59e0b" },
            { label: "Active Predictions", value: `${predictions.length} events`, color: "#8b5cf6" },
          ].map((attr, i) => (
            <div key={i} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "8px 0", borderBottom: i < 7 ? "1px solid rgba(var(--bw-rgb),0.04)" : "none",
            }}>
              <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>{attr.label}</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: attr.color }}>{attr.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Future Projections */}
      <div className="glass-card" style={{ padding: "24px", marginBottom: 24, animation: "slideUp 0.5s ease-out 400ms both" }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
          <TrendingUp size={18} style={{ display: "inline", color: "#10b981", marginRight: 8 }} />
          Projected Net Worth
        </h3>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={projections}>
            <defs>
              <linearGradient id="nwGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(var(--bw-rgb),0.05)" />
            <XAxis dataKey="year" stroke="rgba(var(--bw-rgb),0.3)" fontSize={12} />
            <YAxis stroke="rgba(var(--bw-rgb),0.3)" fontSize={12} tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} />
            <Tooltip
              contentStyle={{ background: "rgba(17,24,39,0.95)", border: "1px solid rgba(var(--bw-rgb),0.1)", borderRadius: 10, fontSize: 13 }}
              formatter={(value: any) => [`₹${Number(value).toLocaleString("en-IN")}`, "Net Worth"]}
            />
            <Area type="monotone" dataKey="netWorth" stroke="#10b981" fill="url(#nwGrad)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* AI-Detected Personality Tags */}
      <div className="glass-card" style={{ padding: "24px", animation: "slideUp 0.5s ease-out 500ms both" }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>🏷️ AI-Detected Financial Personality</h3>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {customer.tags.map((tag, i) => (
            <span key={i} style={{
              padding: "8px 16px", borderRadius: 20,
              background: "linear-gradient(135deg, rgba(102,126,234,0.1), rgba(139,92,246,0.1))",
              border: "1px solid rgba(102,126,234,0.15)",
              fontSize: 13, fontWeight: 500, color: "#818cf8",
              textTransform: "capitalize",
            }}>
              {tag.replace(/-/g, " ")}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
