"use client";
import { useCustomer } from "@/lib/customer-context";
import { getTimelineByCustomer } from "@/data/timeline";
import { getScoreColor } from "@/lib/utils";
import { useState, useEffect } from "react";
import { CheckCircle, Circle, Clock, Sparkles } from "lucide-react";

export default function TimelinePage() {
  const { customer } = useCustomer();
  const milestones = getTimelineByCustomer(customer.id);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle size={20} style={{ color: "#10b981" }} />;
      case "current": return <Sparkles size={20} style={{ color: "#667eea" }} />;
      case "upcoming": return <Clock size={20} style={{ color: "#f59e0b" }} />;
      default: return <Circle size={20} style={{ color: "var(--text-muted)" }} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "#10b981";
      case "current": return "#667eea";
      case "upcoming": return "#f59e0b";
      default: return "var(--text-muted)";
    }
  };

  return (
    <div style={{ maxWidth: 800 }}>
      <div style={{ marginBottom: 32, animation: "slideUp 0.4s ease-out" }}>
        <h1 style={{ fontSize: 28, fontWeight: 700 }}>
          🗺️ <span className="gradient-text">AI Financial Timeline</span>
        </h1>
        <p style={{ color: "var(--text-secondary)", marginTop: 4, fontSize: 14 }}>
          Your personalized financial roadmap — powered by AI predictions
        </p>
      </div>

      {/* Financial Profile Summary */}
      <div className="glass-card" style={{ padding: "20px 24px", marginBottom: 32, animation: "slideUp 0.5s ease-out" }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
          <Sparkles size={18} style={{ color: "#10b981" }} />
          Financial Capacity for Future Goals
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          <div style={{ padding: "14px", background: "rgba(var(--bw-rgb),0.03)", borderRadius: 12 }}>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 4 }}>Current Monthly Income</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#667eea" }}>
              ₹{customer.monthlyData[customer.monthlyData.length - 1].income.toLocaleString("en-IN")}
            </div>
          </div>
          <div style={{ padding: "14px", background: "rgba(var(--bw-rgb),0.03)", borderRadius: 12 }}>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 4 }}>Monthly Spending</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#f59e0b" }}>
              ₹{customer.monthlyData[customer.monthlyData.length - 1].spending.toLocaleString("en-IN")}
            </div>
          </div>
          <div style={{ padding: "14px", background: "rgba(16,185,129,0.05)", borderRadius: 12, border: "1px solid rgba(16,185,129,0.2)" }}>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 4 }}>Required Income Increment</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#10b981" }}>+12% in 1 Year</div>
            <div style={{ fontSize: 11, color: "var(--text-secondary)", marginTop: 4 }}>To comfortably afford a ₹45L Home Loan</div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div style={{ position: "relative", paddingLeft: 40 }}>
        {/* Vertical Line */}
        <div style={{
          position: "absolute", left: 15, top: 0, bottom: 0, width: 3,
          borderRadius: 2, overflow: "hidden",
        }}>
          <div className="timeline-line" style={{ width: "100%", height: "100%" }} />
        </div>

        {milestones.map((milestone, i) => (
          <div key={milestone.id} style={{
            position: "relative", marginBottom: 8,
            animation: `slideUp 0.5s ease-out ${i * 100}ms both`,
          }}>
            {/* Dot on timeline */}
            <div style={{
              position: "absolute", left: -32, top: 24,
              width: 14, height: 14, borderRadius: "50%",
              background: getStatusColor(milestone.status),
              border: `3px solid var(--bg-primary)`,
              boxShadow: milestone.status === "current" ? `0 0 12px ${getStatusColor(milestone.status)}80` : "none",
              zIndex: 2,
            }} />

            {/* Card */}
            <div className="glass-card" style={{
              padding: "20px 24px", marginBottom: 12,
              borderLeft: milestone.status === "current" ? `3px solid #667eea` : undefined,
              opacity: milestone.status === "future" ? 0.7 : 1,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: 24 }}>{milestone.emoji}</span>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 600 }}>{milestone.title}</div>
                    <div style={{
                      display: "inline-flex", alignItems: "center", gap: 6, marginTop: 4,
                      padding: "3px 10px", borderRadius: 12, fontSize: 11, fontWeight: 600,
                      textTransform: "uppercase", letterSpacing: 0.5,
                      background: `${getStatusColor(milestone.status)}15`,
                      color: getStatusColor(milestone.status),
                    }}>
                      {getStatusIcon(milestone.status)}
                      {milestone.timeframe}
                    </div>
                  </div>
                </div>

                {milestone.status !== "completed" && (
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 13, color: "var(--text-muted)" }}>Confidence</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: getScoreColor(milestone.confidence) }}>
                      {milestone.confidence}%
                    </div>
                  </div>
                )}
              </div>

              <p style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 12, lineHeight: 1.6 }}>
                {milestone.description}
              </p>

              <div style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                marginTop: 14, paddingTop: 14, borderTop: "1px solid rgba(var(--bw-rgb),0.05)",
              }}>
                <div>
                  <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Action Required: </span>
                  <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{milestone.actionRequired}</span>
                </div>
                <div style={{
                  padding: "4px 12px", borderRadius: 8,
                  background: "rgba(var(--bw-rgb),0.04)", fontSize: 12, fontWeight: 600,
                  color: "#667eea",
                }}>
                  Target: {milestone.financialTarget}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
