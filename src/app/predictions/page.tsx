"use client";
import { useCustomer } from "@/lib/customer-context";
import { getPredictionsByCustomer } from "@/data/predictions";
import { getScoreColor } from "@/lib/utils";
import { useState, useEffect } from "react";
import { ChevronDown, ChevronUp, Lightbulb, Filter } from "lucide-react";

export default function PredictionsPage() {
  const { customer } = useCustomer();
  const predictions = getPredictionsByCustomer(customer.id);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const categories = ["all", "loan", "investment", "lifestyle", "risk", "insurance"];
  const filtered = filter === "all" ? predictions : predictions.filter((p) => p.category === filter);

  if (!mounted) return null;

  return (
    <div style={{ maxWidth: 1000 }}>
      <div style={{ marginBottom: 28, animation: "slideUp 0.4s ease-out" }}>
        <h1 style={{ fontSize: 28, fontWeight: 700 }}>
          🧠 <span className="gradient-text">AI Life Event Predictions</span>
        </h1>
        <p style={{ color: "var(--text-secondary)", marginTop: 4, fontSize: 14 }}>
          Our AI has analyzed your banking behavior and predicted these upcoming life events
        </p>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap", animation: "slideUp 0.5s ease-out 100ms both" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: "7px 16px", borderRadius: 20, fontSize: 13, fontWeight: 500,
              border: "1px solid", cursor: "pointer", textTransform: "capitalize",
              transition: "all 0.2s",
              background: filter === cat ? "linear-gradient(135deg, #667eea, #764ba2)" : "rgba(var(--bw-rgb),0.04)",
              borderColor: filter === cat ? "transparent" : "rgba(var(--bw-rgb),0.1)",
              color: filter === cat ? "white" : "var(--text-secondary)",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Prediction Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {filtered.map((pred, i) => {
          const isExpanded = expandedId === pred.id;
          return (
            <div key={pred.id} className="glass-card" style={{
              padding: 0, overflow: "hidden",
              animation: `slideUp 0.5s ease-out ${(i + 1) * 80}ms both`,
            }}>
              {/* Card Header */}
              <div
                style={{
                  padding: "20px 24px", display: "flex", alignItems: "center", gap: 16,
                  cursor: "pointer",
                }}
                onClick={() => setExpandedId(isExpanded ? null : pred.id)}
              >
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: "rgba(var(--bw-rgb),0.04)", display: "flex",
                  alignItems: "center", justifyContent: "center", fontSize: 28, flexShrink: 0,
                }}>{pred.emoji}</div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 17, fontWeight: 600 }}>{pred.event}</span>
                    <span className={`tag tag-${pred.priority}`}>{pred.priority}</span>
                  </div>
                  <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 4 }}>{pred.description}</div>
                </div>

                {/* Confidence Ring */}
                <div style={{ textAlign: "center", flexShrink: 0, marginRight: 8 }}>
                  <svg width="56" height="56" viewBox="0 0 56 56">
                    <circle cx="28" cy="28" r="24" fill="none" stroke="rgba(var(--bw-rgb),0.06)" strokeWidth="4" />
                    <circle
                      cx="28" cy="28" r="24" fill="none"
                      stroke={getScoreColor(pred.confidence)}
                      strokeWidth="4" strokeLinecap="round"
                      strokeDasharray={`${(pred.confidence / 100) * 150.8} 150.8`}
                      transform="rotate(-90 28 28)"
                      style={{ transition: "stroke-dasharray 1s ease" }}
                    />
                    <text x="28" y="32" textAnchor="middle" fill="var(--text-primary)" fontSize="14" fontWeight="700">
                      {pred.confidence}%
                    </text>
                  </svg>
                  <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 2 }}>confidence</div>
                </div>

                <div style={{ fontSize: 13, color: "var(--text-secondary)", minWidth: 80, textAlign: "right" }}>
                  {pred.timeframe}
                </div>

                {isExpanded ? <ChevronUp size={18} style={{ color: "var(--text-muted)" }} /> : <ChevronDown size={18} style={{ color: "var(--text-muted)" }} />}
              </div>

              {/* Expanded Content */}
              {isExpanded && (
                <div style={{
                  padding: "0 24px 24px",
                  borderTop: "1px solid rgba(var(--bw-rgb),0.06)",
                  animation: "fadeIn 0.3s ease",
                }}>
                  {/* Why Section */}
                  <div style={{ marginTop: 20, marginBottom: 20 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                      <Lightbulb size={16} style={{ color: "#f59e0b" }} />
                      <span style={{ fontSize: 14, fontWeight: 600, color: "#f59e0b" }}>Why did AI predict this?</span>
                    </div>
                    <ul style={{ paddingLeft: 20, margin: 0 }}>
                      {pred.explanation.map((exp, idx) => (
                        <li key={idx} style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 6, lineHeight: 1.5 }}>
                          {exp}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Data Points */}
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 20 }}>
                    {pred.dataPoints.map((dp, idx) => (
                      <div key={idx} style={{
                        padding: "10px 16px", borderRadius: 10,
                        background: "rgba(var(--bw-rgb),0.03)", border: "1px solid rgba(var(--bw-rgb),0.06)",
                        flex: "1 1 140px",
                      }}>
                        <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>{dp.label}</div>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <span style={{ fontSize: 15, fontWeight: 600 }}>{dp.value}</span>
                          <span style={{
                            fontSize: 10,
                            color: dp.trend === "up" ? "#10b981" : dp.trend === "down" ? "#f87171" : "#94a3b8",
                          }}>
                            {dp.trend === "up" ? "↑" : dp.trend === "down" ? "↓" : "→"}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Recommended Action */}
                  <div style={{
                    padding: "16px 20px", borderRadius: 12,
                    background: "linear-gradient(135deg, rgba(102,126,234,0.1), rgba(118,75,162,0.08))",
                    border: "1px solid rgba(102,126,234,0.15)",
                    display: "flex", alignItems: "center", gap: 14,
                  }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#818cf8", marginBottom: 4 }}>
                        {pred.recommendedProduct}
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 500 }}>{pred.recommendedAction}</div>
                    </div>
                    <button className="btn-primary" style={{ whiteSpace: "nowrap" }}>Apply Now</button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
