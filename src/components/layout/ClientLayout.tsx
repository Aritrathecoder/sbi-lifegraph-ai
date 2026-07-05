"use client";
import { ThemeProvider } from "@/lib/theme-context";
import { CustomerProvider } from "@/lib/customer-context";
import Sidebar from "@/components/layout/Sidebar";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <ThemeProvider>
      <CustomerProvider>
        <div style={{ display: "flex", minHeight: "100vh" }}>
          <Sidebar />

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden"
          style={{
            position: "fixed", top: 16, left: 16, zIndex: 60,
            background: "rgba(17,24,39,0.9)", border: "1px solid rgba(var(--bw-rgb),0.1)",
            borderRadius: 10, padding: 8, color: "white", cursor: "pointer",
            display: "none",
          }}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Main content */}
        <main style={{
          marginLeft: 260, flex: 1, minHeight: "100vh",
          padding: "24px 32px", position: "relative", zIndex: 1,
        }}>
          {children}
        </main>
      </div>
    </CustomerProvider>
    </ThemeProvider>
  );
}
