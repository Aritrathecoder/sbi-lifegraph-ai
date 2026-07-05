"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCustomer } from "@/lib/customer-context";
import { useTheme } from "@/lib/theme-context";
import {
  LayoutDashboard, Brain, HeartPulse, Clock, FlaskConical,
  Users, MessageSquare, ShieldAlert, ChevronDown, Moon, Sun
} from "lucide-react";
import { useState, useEffect } from "react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/predictions", label: "AI Predictions", icon: Brain },
  { href: "/health", label: "Financial Health", icon: HeartPulse },
  { href: "/timeline", label: "AI Timeline", icon: Clock },
  { href: "/simulator", label: "What-If Simulator", icon: FlaskConical },
  { href: "/digital-twin", label: "Digital Twin", icon: Users },
  { href: "/assistant", label: "AI Assistant", icon: MessageSquare },
  { href: "/fraud", label: "Risk Monitor", icon: ShieldAlert },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { customer, setCustomerId, allCustomers } = useCustomer();
  const { theme, toggleTheme } = useTheme();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => setMounted(true), []);

  return (
    <aside className="sidebar-desktop" style={{
      position: "fixed", top: 0, left: 0, width: 260, height: "100vh",
      background: "#0a192f", borderRight: "1px solid rgba(255,255,255,0.1)",
      display: "flex", flexDirection: "column", zIndex: 50,
      backdropFilter: "blur(20px)",
    }}>
      {/* Logo */}
      <div style={{ padding: "24px 20px 24px", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", justifyContent: "center" }}>
        <Image src="/sbi-logo.svg" alt="SBI Logo" width={56} height={56} style={{ flexShrink: 0 }} />
      </div>

      {/* Navigation */}
      <nav style={{ padding: "12px 12px", flex: 1, overflowY: "auto" }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.5)", padding: "8px 16px", textTransform: "uppercase", letterSpacing: 1 }}>
          Navigation
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} className={`sidebar-link ${isActive ? "active" : ""}`}>
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Theme Toggle */}
      <div style={{ padding: "0 12px 12px" }}>
        <button
          onClick={toggleTheme}
          style={{
            width: "100%", padding: "10px 14px", borderRadius: 12,
            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
            color: "#ffffff", cursor: "pointer",
            display: "flex", alignItems: "center", gap: 10, fontSize: 13,
            transition: "all 0.2s", justifyContent: "space-between"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {mounted && theme === "dark" ? <Moon size={16} /> : <Sun size={16} />}
            <span style={{ fontWeight: 500 }}>
              {mounted ? (theme === "dark" ? "Dark Mode" : "Light Mode") : "Theme"}
            </span>
          </div>
        </button>
      </div>

      {/* Profile Switcher */}
      <div style={{ padding: "12px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.5)", padding: "4px 16px 8px", textTransform: "uppercase", letterSpacing: 1 }}>
          Demo Profile
        </div>
        <button
          onClick={() => setShowProfileMenu(!showProfileMenu)}
          style={{
            width: "100%", padding: "10px 14px", borderRadius: 12,
            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
            color: "#ffffff", cursor: "pointer",
            display: "flex", alignItems: "center", gap: 10, fontSize: 13,
            transition: "all 0.2s",
          }}
        >
          <div style={{
            width: 32, height: 32, borderRadius: "50%",
            background: "linear-gradient(135deg, #06b6d4, #3b82f6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 12, fontWeight: 600, color: "white", flexShrink: 0,
          }}>{customer.avatar}</div>
          <div style={{ flex: 1, textAlign: "left" }}>
            <div style={{ fontWeight: 600, fontSize: 13 }}>{customer.name}</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>{customer.occupation}</div>
          </div>
          <ChevronDown size={14} style={{
            color: "rgba(255,255,255,0.6)",
            transform: showProfileMenu ? "rotate(180deg)" : "rotate(0)",
            transition: "transform 0.2s",
          }} />
        </button>

        {showProfileMenu && (
          <div style={{
            position: "absolute", bottom: 80, left: 12, right: 12,
            background: "#0a192f", border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: 12, overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.8)",
          }}>
            {allCustomers.map((c) => (
              <button
                key={c.id}
                onClick={() => { setCustomerId(c.id); setShowProfileMenu(false); }}
                style={{
                  width: "100%", padding: "10px 14px", display: "flex", alignItems: "center",
                  gap: 10, border: "none", cursor: "pointer", fontSize: 13,
                  background: c.id === customer.id ? "rgba(6,182,212,0.15)" : "transparent",
                  color: "#ffffff", borderBottom: "1px solid rgba(255,255,255,0.05)",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = c.id === customer.id ? "rgba(6,182,212,0.15)" : "transparent")}
              >
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: "linear-gradient(135deg, #06b6d4, #3b82f6)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 600, color: "white",
                }}>{c.avatar}</div>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontWeight: 500 }}>{c.name}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>{c.occupation}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
