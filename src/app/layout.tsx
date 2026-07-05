import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/layout/ClientLayout";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SBI LifeGraph AI – Predictive Banking Intelligence",
  description:
    "An AI-powered Life Event Prediction Engine that analyzes banking behavior to predict financial life events and proactively recommends the right SBI services.",
  keywords: "SBI, AI, predictive banking, financial health, life events, banking intelligence",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
