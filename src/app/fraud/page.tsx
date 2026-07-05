"use client";
import { useCustomer } from "@/lib/customer-context";
import { useState, useEffect } from "react";
import { Shield, AlertTriangle, CheckCircle, Clock, Eye, XCircle } from "lucide-react";

interface Alert {
  id: string;
  type: "high" | "medium" | "low";
  title: string;
  description: string;
  timestamp: string;
  status: "active" | "resolved" | "monitoring";
  category: string;
}

function getAlerts(customerId: string): Alert[] {
  const baseAlerts: Record<string, Alert[]> = {
    "cust-001": [
      { id: "a1", type: "low", title: "New Device Login", description: "Login detected from a new device (Pixel 9 Pro) in Bangalore. Location matches your profile.", timestamp: "2 hours ago", status: "resolved", category: "Authentication" },
      { id: "a2", type: "low", title: "Large UPI Transaction", description: "UPI payment of ₹25,000 to SBI MF — matches your recurring SIP pattern.", timestamp: "1 day ago", status: "resolved", category: "Transaction" },
      { id: "a3", type: "medium", title: "Property Portal Payments", description: "Multiple payments to property websites detected. Verified as intentional browsing.", timestamp: "3 days ago", status: "monitoring", category: "Pattern" },
    ],
    "cust-002": [
      { id: "a1", type: "low", title: "Late Night Transaction", description: "Transaction at 2:30 AM on Swiggy — flagged but matches student pattern.", timestamp: "5 hours ago", status: "resolved", category: "Transaction" },
      { id: "a2", type: "medium", title: "Unusual Spending Spike", description: "Education expenses spiked by 80% this month — likely semester fees.", timestamp: "2 days ago", status: "monitoring", category: "Pattern" },
    ],
    "cust-003": [
      { id: "a1", type: "medium", title: "International Transaction", description: "Flight booking of ₹65,000 to an international airline. First international transaction in 3 months.", timestamp: "1 day ago", status: "monitoring", category: "Transaction" },
      { id: "a2", type: "low", title: "High-Value Client Dinner", description: "Restaurant transaction of ₹8,500 — matches business entertainment pattern.", timestamp: "3 days ago", status: "resolved", category: "Transaction" },
      { id: "a3", type: "low", title: "Multiple Investment Transfers", description: "3 transfers to mutual fund accounts in single day — matches SIP schedule.", timestamp: "5 days ago", status: "resolved", category: "Transaction" },
    ],
    "cust-004": [
      { id: "a1", type: "high", title: "Spending Exceeds Income", description: "Monthly spending has exceeded income for 3 consecutive months. Financial stress indicators detected.", timestamp: "Today", status: "active", category: "Risk" },
      { id: "a2", type: "high", title: "Credit Card Approaching Limit", description: "Credit card utilization at 47.5% and rising. Risk of exceeding safe threshold.", timestamp: "Today", status: "active", category: "Risk" },
      { id: "a3", type: "medium", title: "Large Jewellery Purchase", description: "₹45,000 at Tanishq Jewellers — unusual category. Possibly wedding-related.", timestamp: "2 days ago", status: "monitoring", category: "Transaction" },
      { id: "a4", type: "medium", title: "Savings Depletion Warning", description: "Emergency fund depleting at current spending rate. 4 months of coverage remaining.", timestamp: "1 week ago", status: "active", category: "Risk" },
    ],
  };
  return baseAlerts[customerId] || [];
}

export default function FraudPage() {
  const { customer } = useCustomer();
  const alerts = getAlerts(customer.id);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  const highAlerts = alerts.filter((a) => a.type === "high" && a.status === "active").length;
  const riskScore = Math.max(0, 100 - (highAlerts * 25) - (alerts.filter((a) => a.type === "medium").length * 10));

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "high": return <XCircle size={18} style={{ color: "#ef4444" }} />;
      case "medium": return <AlertTriangle size={18} style={{ color: "#f59e0b" }} />;
      default: return <CheckCircle size={18} style={{ color: "#10b981" }} />;
    }
  };

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = { active: "#ef4444", monitoring: "#f59e0b", resolved: "#10b981" };
    return (
      <span style={{
        padding: "3px 10px", borderRadius: 12, fontSize: 11, fontWeight: 600,
        background: `${colors[status]}15`, color: colors[status], textTransform: "capitalize",
      }}>{status}</span>
    );
  };

  return (
    <div style={{ maxWidth: 1000 }}>
      <div style={{ marginBottom: 28, animation: "slideUp 0.4s ease-out" }}>
        <h1 style={{ fontSize: 28, fontWeight: 700 }}>
          🛡️ <span className="gradient-text">Fraud & Risk Monitor</span>
        </h1>
        <p style={{ color: "var(--text-secondary)", marginTop: 4, fontSize: 14 }}>
          AI-powered transaction monitoring and risk assessment
        </p>
      </div>

      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
        {[
          {
            label: "Security Score",
            value: `${riskScore}/100`,
            color: riskScore >= 80 ? "#10b981" : riskScore >= 50 ? "#f59e0b" : "#ef4444",
            icon: Shield,
            bg: "metric-green",
          },
          {
            label: "Active Alerts",
            value: alerts.filter((a) => a.status === "active").length.toString(),
            color: highAlerts > 0 ? "#ef4444" : "#10b981",
            icon: AlertTriangle,
            bg: highAlerts > 0 ? "metric-gold" : "metric-green",
          },
          {
            label: "Monitoring",
            value: alerts.filter((a) => a.status === "monitoring").length.toString(),
            color: "#f59e0b",
            icon: Eye,
            bg: "metric-gold",
          },
          {
            label: "Resolved",
            value: alerts.filter((a) => a.status === "resolved").length.toString(),
            color: "#10b981",
            icon: CheckCircle,
            bg: "metric-blue",
          },
        ].map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className={`glass-card ${card.bg}`} style={{
              padding: "20px",
              animation: `slideUp 0.5s ease-out ${i * 100}ms both`,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>{card.label}</span>
                <Icon size={18} style={{ color: card.color }} />
              </div>
              <div style={{ fontSize: 28, fontWeight: 700, color: card.color }}>{card.value}</div>
            </div>
          );
        })}
      </div>

      {/* Alert List */}
      <div className="glass-card" style={{ padding: "24px", animation: "slideUp 0.5s ease-out 400ms both" }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20 }}>Recent Alerts</h3>
        {alerts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px", color: "var(--text-muted)" }}>
            <Shield size={48} style={{ marginBottom: 12, opacity: 0.5 }} />
            <div style={{ fontSize: 15 }}>All clear! No security alerts.</div>
          </div>
        ) : (
          alerts.map((alert, i) => (
            <div key={alert.id} style={{
              display: "flex", gap: 16, padding: "16px 0",
              borderBottom: i < alerts.length - 1 ? "1px solid rgba(var(--bw-rgb),0.05)" : "none",
              animation: `slideUp 0.4s ease-out ${(i + 5) * 80}ms both`,
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                background: alert.type === "high" ? "rgba(239,68,68,0.1)" : alert.type === "medium" ? "rgba(245,158,11,0.1)" : "rgba(16,185,129,0.1)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {getAlertIcon(alert.type)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                  <span style={{ fontSize: 14, fontWeight: 600 }}>{alert.title}</span>
                  {getStatusBadge(alert.status)}
                  <span className={`tag tag-${alert.type === "high" ? "high" : alert.type === "medium" ? "medium" : "low"}`}>
                    {alert.category}
                  </span>
                </div>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>{alert.description}</p>
              </div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", whiteSpace: "nowrap", flexShrink: 0 }}>
                <Clock size={12} style={{ display: "inline", marginRight: 4 }} />
                {alert.timestamp}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Security Tips */}
      <div className="glass-card" style={{ padding: "24px", marginTop: 24, animation: "slideUp 0.5s ease-out 600ms both" }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>🔒 Security Recommendations</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[
            "Enable 2-factor authentication on all accounts",
            "Set up transaction alerts for amounts above ₹5,000",
            "Review authorized devices monthly",
            "Use SBI YONO app for secure transactions",
          ].map((tip, i) => (
            <div key={i} style={{
              padding: "12px 16px", borderRadius: 10,
              background: "rgba(102,126,234,0.05)", border: "1px solid rgba(102,126,234,0.1)",
              fontSize: 13, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 10,
            }}>
              <Shield size={14} style={{ color: "#667eea", flexShrink: 0 }} />
              {tip}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
