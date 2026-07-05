"use client";
import { useState, useEffect, useRef } from "react";
import { suggestedQuestions, getAIResponse, ChatMessage } from "@/data/chat";
import { useCustomer } from "@/lib/customer-context";
import { Send, Bot, User, Sparkles } from "lucide-react";

function SimpleMarkdown({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="chat-markdown">
      {lines.map((line, i) => {
        if (!line.trim()) return <br key={i} />;
        // Headers
        if (line.startsWith("### ")) return <h3 key={i}>{line.slice(4)}</h3>;
        if (line.startsWith("## ")) return <h2 key={i}>{line.slice(3)}</h2>;
        // Table rows
        if (line.startsWith("|")) {
          const cells = line.split("|").filter(Boolean).map((c) => c.trim());
          if (cells.every((c) => c.match(/^-+$/))) return null;
          const isHeader = i < lines.length - 1 && lines[i + 1]?.includes("---");
          return (
            <table key={i}><tbody><tr>
              {cells.map((cell, j) => isHeader ? <th key={j}>{cell}</th> : <td key={j}>{cell}</td>)}
            </tr></tbody></table>
          );
        }
        // List items
        if (line.match(/^[-•] /)) {
          const content = line.replace(/^[-•] /, "");
          return <div key={i} style={{ paddingLeft: 16, position: "relative", margin: "4px 0" }}>
            <span style={{ position: "absolute", left: 0 }}>•</span>
            <span dangerouslySetInnerHTML={{ __html: content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
          </div>;
        }
        if (line.match(/^\d+\. /)) {
          return <div key={i} style={{ paddingLeft: 16, margin: "4px 0" }}>
            <span dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
          </div>;
        }
        // Bold text
        return <p key={i} dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />;
      })}
    </div>
  );
}

export default function AssistantPage() {
  const { customer } = useCustomer();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `Hello ${customer.name.split(" ")[0]}! 👋 I'm your SBI LifeGraph AI Assistant.\n\nI've analyzed your complete banking profile and I'm ready to help you with personalized financial advice.\n\n**Quick highlights:**\n- 💰 Your savings rate is strong\n- 📈 I've detected ${customer.tags.length} financial patterns\n- 🎯 You have active AI predictions to explore\n\nWhat would you like to know?`,
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [mounted, setMounted] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = getAIResponse(text);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: "assistant",
        content: response,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  if (!mounted) return null;

  return (
    <div style={{ maxWidth: 800, height: "calc(100vh - 48px)", display: "flex", flexDirection: "column" }}>
      <div style={{ marginBottom: 20, animation: "slideUp 0.4s ease-out" }}>
        <h1 style={{ fontSize: 28, fontWeight: 700 }}>
          🤖 <span className="gradient-text">AI Financial Assistant</span>
        </h1>
        <p style={{ color: "var(--text-secondary)", marginTop: 4, fontSize: 14 }}>
          Ask me anything about your finances — I have full context of your banking data
        </p>
      </div>

      {/* Chat Messages */}
      <div className="glass-card" style={{
        flex: 1, padding: "20px", overflowY: "auto", marginBottom: 16,
        display: "flex", flexDirection: "column", gap: 16,
      }}>
        {messages.map((msg) => (
          <div key={msg.id} style={{
            display: "flex", gap: 12,
            justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
            animation: "fadeIn 0.3s ease",
          }}>
            {msg.role === "assistant" && (
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                background: "linear-gradient(135deg, #667eea, #764ba2)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <Bot size={16} color="white" />
              </div>
            )}
            <div className={msg.role === "user" ? "chat-user" : "chat-assistant"} style={{
              padding: "14px 18px", maxWidth: "80%", fontSize: 13, lineHeight: 1.6,
            }}>
              {msg.role === "assistant" ? <SimpleMarkdown text={msg.content} /> : msg.content}
            </div>
            {msg.role === "user" && (
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                background: "linear-gradient(135deg, #10b981, #059669)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <User size={16} color="white" />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div style={{ display: "flex", gap: 12, animation: "fadeIn 0.3s ease" }}>
            <div style={{
              width: 32, height: 32, borderRadius: 10,
              background: "linear-gradient(135deg, #667eea, #764ba2)",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            }}>
              <Bot size={16} color="white" />
            </div>
            <div className="chat-assistant" style={{ padding: "14px 18px" }}>
              <div style={{ display: "flex", gap: 4 }}>
                {[0, 1, 2].map((i) => (
                  <div key={i} style={{
                    width: 8, height: 8, borderRadius: "50%", background: "var(--text-muted)",
                    animation: `pulse-glow 1s ease-in-out ${i * 200}ms infinite`,
                  }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Suggested Questions */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
        {suggestedQuestions.slice(0, 4).map((q, i) => (
          <button
            key={i}
            onClick={() => sendMessage(q)}
            style={{
              padding: "7px 14px", borderRadius: 20, fontSize: 12,
              background: "rgba(102,126,234,0.08)", border: "1px solid rgba(102,126,234,0.15)",
              color: "#818cf8", cursor: "pointer", transition: "all 0.2s",
              display: "flex", alignItems: "center", gap: 6,
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(102,126,234,0.15)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(102,126,234,0.08)"; }}
          >
            <Sparkles size={12} /> {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div style={{ display: "flex", gap: 12 }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
          placeholder="Ask about your finances..."
          style={{
            flex: 1, padding: "14px 18px", borderRadius: 14,
            background: "rgba(var(--bw-rgb),0.04)", border: "1px solid rgba(var(--bw-rgb),0.1)",
            color: "var(--text-primary)", fontSize: 14, outline: "none",
          }}
        />
        <button
          onClick={() => sendMessage(input)}
          className="btn-primary"
          style={{ padding: "14px 20px", borderRadius: 14, display: "flex", alignItems: "center", gap: 8 }}
        >
          <Send size={16} /> Send
        </button>
      </div>
    </div>
  );
}
