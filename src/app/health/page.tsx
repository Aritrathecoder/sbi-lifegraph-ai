"use client";
import { useCustomer } from "@/lib/customer-context";
import { calculateFinancialHealth } from "@/lib/financial-health";
import { getScoreColor, getScoreLabel } from "@/lib/utils";
import { useState, useEffect } from "react";
import { TrendingUp, Info } from "lucide-react";

export default function HealthPage() {
  const { customer } = useCustomer();
  const health = calculateFinancialHealth(customer);
  const [animatedScore, setAnimatedScore] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setAnimatedScore(0);
    const timer = setTimeout(() => setAnimatedScore(health.overallScore), 100);
    return () => clearTimeout(timer);
  }, [health.overallScore]);

  if (!mounted) return null;

  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  return (
    <div style={{ maxWidth: 1000 }}>
      <div style={{ marginBottom: 28, animation: "slideUp 0.4s ease-out" }}>
        <h1 style={{ fontSize: 28, fontWeight: 700 }}>
          ❤️ <span className="gradient-text">Financial Health Score</span>
        </h1>
        <p style={{ color: "var(--text-secondary)", marginTop: 4, fontSize: 14 }}>
          A comprehensive analysis of your financial wellness across 5 key dimensions
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {/* Score Gauge */}
        <div className="glass-card" style={{
          padding: "40px", display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          animation: "slideUp 0.5s ease-out 100ms both",
        }}>
          <svg width="220" height="220" viewBox="0 0 220 220">
            <circle cx="110" cy="110" r={radius} fill="none" stroke="rgba(var(--bw-rgb),0.06)" strokeWidth="12" />
            <circle
              cx="110" cy="110" r={radius} fill="none"
              stroke={getScoreColor(animatedScore)}
              strokeWidth="12" strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              transform="rotate(-90 110 110)"
              style={{ transition: "stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.5s ease" }}
            />
            <text x="110" y="100" textAnchor="middle" fill="var(--text-primary)" fontSize="48" fontWeight="700">
              {animatedScore}
            </text>
            <text x="110" y="125" textAnchor="middle" fill="var(--text-secondary)" fontSize="14">
              out of 100
            </text>
          </svg>

          <div style={{
            marginTop: 20, padding: "8px 24px", borderRadius: 20,
            background: `${getScoreColor(health.overallScore)}20`,
            color: getScoreColor(health.overallScore),
            fontSize: 16, fontWeight: 600,
          }}>
            {health.label}
          </div>

          <p style={{ textAlign: "center", color: "var(--text-secondary)", marginTop: 16, fontSize: 13, lineHeight: 1.6, maxWidth: 320 }}>
            Your financial health is calculated from savings rate, debt management, emergency preparedness, investment habits, and credit utilization.
          </p>
        </div>

        {/* Breakdown */}
        <div className="glass-card" style={{
          padding: "28px",
          animation: "slideUp 0.5s ease-out 200ms both",
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20 }}>Score Breakdown</h3>
          {health.breakdown.map((item, i) => (
            <div key={i} style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 18 }}>{item.icon}</span>
                  <span style={{ fontSize: 14, fontWeight: 500 }}>{item.label}</span>
                </div>
                <span style={{ fontSize: 14, fontWeight: 600, color: getScoreColor((item.score / item.maxScore) * 100) }}>
                  {item.score}/{item.maxScore}
                </span>
              </div>
              {/* Progress bar */}
              <div style={{
                height: 8, borderRadius: 4, background: "rgba(var(--bw-rgb),0.06)", overflow: "hidden",
              }}>
                <div style={{
                  height: "100%", borderRadius: 4,
                  width: `${(item.score / item.maxScore) * 100}%`,
                  background: `linear-gradient(90deg, ${getScoreColor((item.score / item.maxScore) * 100)}, ${getScoreColor((item.score / item.maxScore) * 100)}aa)`,
                  transition: "width 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
                  transitionDelay: `${i * 150}ms`,
                }} />
              </div>
              <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div className="glass-card" style={{
        padding: "24px", marginTop: 24,
        animation: "slideUp 0.5s ease-out 400ms both",
      }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
          <TrendingUp size={18} style={{ color: "#10b981" }} />
          How to Improve Your Score
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 12 }}>
          {health.tips.map((tip, i) => (
            <div key={i} style={{
              padding: "14px 16px", borderRadius: 10,
              background: "rgba(16,185,129,0.06)", border: "1px solid rgba(16,185,129,0.12)",
              fontSize: 13, color: "var(--text-secondary)", display: "flex", alignItems: "start", gap: 10,
            }}>
              <Info size={16} style={{ color: "#10b981", flexShrink: 0, marginTop: 1 }} />
              {tip}
            </div>
          ))}
        </div>
      </div>

      {/* Peer Comparison */}
      <div className="glass-card" style={{
        padding: "24px", marginTop: 24,
        animation: "slideUp 0.5s ease-out 500ms both",
      }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>📊 How You Compare</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {[
            { label: "Your Score", value: health.overallScore, subtitle: "Top 22% in your age group" },
            { label: "Age Group Average", value: 62, subtitle: `${customer.age - 5}-${customer.age + 5} years old` },
            { label: "SBI Average", value: 58, subtitle: "All SBI customers" },
          ].map((item, i) => (
            <div key={i} style={{
              textAlign: "center", padding: "20px",
              background: "rgba(var(--bw-rgb),0.02)", borderRadius: 12,
              border: i === 0 ? "1px solid rgba(102,126,234,0.2)" : "1px solid rgba(var(--bw-rgb),0.05)",
            }}>
              <div style={{ fontSize: 32, fontWeight: 700, color: getScoreColor(item.value) }}>{item.value}</div>
              <div style={{ fontSize: 14, fontWeight: 500, marginTop: 4 }}>{item.label}</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>{item.subtitle}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
