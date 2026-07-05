"use client";
import { useCustomer } from "@/lib/customer-context";
import { scenarioPresets, runSimulation, SimulationResult } from "@/lib/simulator";
import { getScoreColor } from "@/lib/utils";
import { useState, useEffect } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { ArrowRight, AlertTriangle, CheckCircle, Info, TrendingDown, TrendingUp } from "lucide-react";

export default function SimulatorPage() {
  const { customer } = useCustomer();
  const [selectedScenario, setSelectedScenario] = useState(scenarioPresets[0].id);
  const [amount, setAmount] = useState(scenarioPresets[0].defaultAmount);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const scenario = scenarioPresets.find((s) => s.id === selectedScenario);
    if (scenario) setAmount(scenario.defaultAmount);
  }, [selectedScenario]);

  const handleSimulate = () => {
    const res = runSimulation(customer, selectedScenario, amount);
    setResult(res);
  };

  if (!mounted) return null;

  const scenario = scenarioPresets.find((s) => s.id === selectedScenario)!;

  return (
    <div style={{ maxWidth: 1000 }}>
      <div style={{ marginBottom: 28, animation: "slideUp 0.4s ease-out" }}>
        <h1 style={{ fontSize: 28, fontWeight: 700 }}>
          🔮 <span className="gradient-text">What-If Simulator</span>
        </h1>
        <p style={{ color: "var(--text-secondary)", marginTop: 4, fontSize: 14 }}>
          Simulate financial decisions before making them — see the impact instantly
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {/* Scenario Selection */}
        <div className="glass-card" style={{ padding: "24px", animation: "slideUp 0.5s ease-out 100ms both" }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Choose a Scenario</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 24 }}>
            {scenarioPresets.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedScenario(s.id)}
                style={{
                  padding: "14px 16px", borderRadius: 12, textAlign: "left",
                  background: selectedScenario === s.id ? "rgba(102,126,234,0.12)" : "rgba(var(--bw-rgb),0.03)",
                  border: selectedScenario === s.id ? "1px solid rgba(102,126,234,0.3)" : "1px solid rgba(var(--bw-rgb),0.06)",
                  color: "var(--text-primary)", cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                <div style={{ fontSize: 22, marginBottom: 6 }}>{s.emoji}</div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{s.name}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{s.description}</div>
              </button>
            ))}
          </div>

          {/* Amount Slider */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                {scenario.type === "income_change" ? "Increase %" : scenario.type === "emergency" ? "Duration" : "Amount"}
              </span>
              <span style={{ fontSize: 15, fontWeight: 600, color: "#667eea" }}>
                {scenario.type === "income_change" ? `${amount}%` : scenario.type === "emergency" ? "6 months" : `₹${amount.toLocaleString("en-IN")}`}
              </span>
            </div>
            {scenario.type !== "emergency" && (
              <input
                type="range"
                min={scenario.type === "income_change" ? 5 : scenario.id === "sip_increase" ? 1000 : 100000}
                max={scenario.type === "income_change" ? 100 : scenario.id === "sip_increase" ? 50000 : scenario.id === "home" ? 10000000 : 3000000}
                step={scenario.type === "income_change" ? 5 : scenario.id === "sip_increase" ? 1000 : 100000}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                style={{ width: "100%" }}
              />
            )}
          </div>

          <button onClick={handleSimulate} className="btn-primary" style={{
            width: "100%", padding: "14px", fontSize: 15, display: "flex",
            alignItems: "center", justifyContent: "center", gap: 8,
          }}>
            Run Simulation <ArrowRight size={16} />
          </button>
        </div>

        {/* Results */}
        <div className="glass-card" style={{ padding: "24px", animation: "slideUp 0.5s ease-out 200ms both" }}>
          {!result ? (
            <div style={{
              height: "100%", display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", color: "var(--text-muted)",
            }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🔮</div>
              <div style={{ fontSize: 15, fontWeight: 500 }}>Select a scenario and run the simulation</div>
              <div style={{ fontSize: 13, marginTop: 4 }}>See how financial decisions impact your future</div>
            </div>
          ) : (
            <div style={{ animation: "fadeIn 0.4s ease" }}>
              {/* Verdict */}
              <div style={{
                padding: "16px", borderRadius: 12, marginBottom: 20,
                background: result.verdict === "positive" ? "rgba(16,185,129,0.08)" :
                  result.verdict === "negative" ? "rgba(239,68,68,0.08)" :
                  result.verdict === "risky" ? "rgba(245,158,11,0.08)" : "rgba(102,126,234,0.08)",
                border: `1px solid ${
                  result.verdict === "positive" ? "rgba(16,185,129,0.2)" :
                  result.verdict === "negative" ? "rgba(239,68,68,0.2)" :
                  result.verdict === "risky" ? "rgba(245,158,11,0.2)" : "rgba(102,126,234,0.2)"
                }`,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  {result.verdict === "positive" ? <CheckCircle size={18} style={{ color: "#10b981" }} /> :
                   result.verdict === "risky" ? <AlertTriangle size={18} style={{ color: "#f59e0b" }} /> :
                   result.verdict === "negative" ? <AlertTriangle size={18} style={{ color: "#ef4444" }} /> :
                   <Info size={18} style={{ color: "#667eea" }} />}
                  <span style={{ fontSize: 14, fontWeight: 600 }}>{result.scenarioName}</span>
                </div>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>{result.verdictText}</p>
              </div>

              {/* Score Comparison */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 12, marginBottom: 20, alignItems: "center" }}>
                <div style={{ textAlign: "center", padding: "16px", background: "rgba(var(--bw-rgb),0.03)", borderRadius: 12 }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>Current Score</div>
                  <div style={{ fontSize: 28, fontWeight: 700, color: getScoreColor(result.currentHealthScore) }}>
                    {result.currentHealthScore}
                  </div>
                </div>
                <div style={{ fontSize: 20, color: result.scoreChange >= 0 ? "#10b981" : "#ef4444" }}>
                  {result.scoreChange >= 0 ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
                </div>
                <div style={{ textAlign: "center", padding: "16px", background: "rgba(var(--bw-rgb),0.03)", borderRadius: 12 }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>Projected Score</div>
                  <div style={{ fontSize: 28, fontWeight: 700, color: getScoreColor(result.projectedHealthScore) }}>
                    {result.projectedHealthScore}
                  </div>
                </div>
              </div>

              {/* Key Metrics */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
                {result.monthlyEMI > 0 && (
                  <div style={{ padding: "12px", borderRadius: 10, background: "rgba(var(--bw-rgb),0.03)", border: "1px solid rgba(var(--bw-rgb),0.06)" }}>
                    <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Monthly EMI</div>
                    <div style={{ fontSize: 16, fontWeight: 600, color: "#f87171" }}>₹{result.monthlyEMI.toLocaleString("en-IN")}</div>
                  </div>
                )}
                <div style={{ padding: "12px", borderRadius: 10, background: "rgba(var(--bw-rgb),0.03)", border: "1px solid rgba(var(--bw-rgb),0.06)" }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Savings Impact</div>
                  <div style={{ fontSize: 16, fontWeight: 600, color: result.monthlySavingsImpact >= 0 ? "#10b981" : "#f87171" }}>
                    {result.monthlySavingsImpact >= 0 ? "+" : ""}₹{result.monthlySavingsImpact.toLocaleString("en-IN")}/mo
                  </div>
                </div>
                <div style={{ padding: "12px", borderRadius: 10, background: "rgba(var(--bw-rgb),0.03)", border: "1px solid rgba(var(--bw-rgb),0.06)" }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Emergency Fund</div>
                  <div style={{ fontSize: 16, fontWeight: 600 }}>{result.projectedEmergencyMonths} months</div>
                </div>
                <div style={{ padding: "12px", borderRadius: 10, background: "rgba(var(--bw-rgb),0.03)", border: "1px solid rgba(var(--bw-rgb),0.06)" }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Score Change</div>
                  <div style={{ fontSize: 16, fontWeight: 600, color: result.scoreChange >= 0 ? "#10b981" : "#f87171" }}>
                    {result.scoreChange >= 0 ? "+" : ""}{result.scoreChange} points
                  </div>
                </div>
              </div>

              {/* AI Advice */}
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8, color: "#f59e0b" }}>💡 AI Advice</div>
                {result.advice.map((tip, i) => (
                  <div key={i} style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 4, paddingLeft: 12, borderLeft: "2px solid rgba(245,158,11,0.3)" }}>
                    {tip}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Projection Chart */}
      {result && (
        <div className="glass-card" style={{ padding: "24px", marginTop: 24, animation: "slideUp 0.5s ease-out" }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>📈 12-Month Savings Projection</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={result.projections}>
              <defs>
                <linearGradient id="savGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#667eea" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#667eea" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(var(--bw-rgb),0.05)" />
              <XAxis dataKey="month" stroke="rgba(var(--bw-rgb),0.3)" fontSize={12} />
              <YAxis stroke="rgba(var(--bw-rgb),0.3)" fontSize={12} tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} />
              <Tooltip
                contentStyle={{
                  background: "rgba(17,24,39,0.95)", border: "1px solid rgba(var(--bw-rgb),0.1)",
                  borderRadius: 10, fontSize: 13,
                }}
                formatter={(value: any) => [`₹${Number(value).toLocaleString("en-IN")}`, "Savings"]}
              />
              <Area type="monotone" dataKey="savings" stroke="#667eea" fill="url(#savGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
