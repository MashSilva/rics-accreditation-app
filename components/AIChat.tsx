"use client";

import { useEffect, useRef, useState } from "react";

// Small client-side mock AI assistant UI.
// Replace the `mockSend` function with real AI calls (OpenAI, Anthropic, etc.)
// when ready. Keep API keys server-side and call through an API route.

type Message = { id: string; role: "user" | "assistant"; text: string };

export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: "m1", role: "assistant", text: "Hi — I can help with study plans, practice questions and submission tips. Try asking: 'Give me a mock interview question on Contract Practice'." },
  ]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, open]);

  function mockSend(text: string) {
    // Basic mock responses — swap this for a real AI API call via server-side endpoint.
    const userMsg: Message = { id: String(Date.now()), role: "user", text };
    setMessages((m) => [...m, userMsg]);

    setTimeout(() => {
      let reply = "Thanks — I can help with that. Could you give more context?";
      if (/mock|practice/i.test(text)) {
        reply = "Mock question (Contract Practice): Describe a situation where you managed a contractor's claim for prolongation. Structure your answer with STAR and mention the contract clauses relied upon.";
      } else if (/cpd/i.test(text)) {
        reply = "To log CPD hours effectively: include date, title, learning outcome, hours and link to evidence. Keep formal and informal hours separate.";
      } else if (/submission|final/i.test(text)) {
        reply = "For the submission builder: ensure each competency has supporting evidence, cross-reference diary entries and include a clear chronology in your case study.";
      }
      const assistantMsg: Message = { id: String(Date.now() + 1), role: "assistant", text: reply };
      setMessages((m) => [...m, assistantMsg]);
    }, 700 + Math.random() * 800);
  }

  return (
    <div className="ai-floating">
      {open && (
        <div className="ai-modal">
          <div className="ai-chat">
            <div className="header">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">APC Assistant</div>
                  <div className="text-xs muted">Mock AI helper — no external calls</div>
                </div>
                <div>
                  <button className="btn btn-ghost" onClick={() => setOpen(false)}>Close</button>
                </div>
              </div>
            </div>

            <div className="messages" ref={listRef}>
              {messages.map((m) => (
                <div key={m.id} className={`mb-3 ${m.role === 'assistant' ? 'text-sm' : 'text-sm text-right'}`}>
                  <div className={m.role === 'assistant' ? 'muted' : ''}>{m.text}</div>
                </div>
              ))}
            </div>

            <div className="composer">
              <div className="flex gap-2">
                <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask the assistant..." className="flex-1 rounded border border-slate-200 px-3 py-2" />
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    if (!input.trim()) return;
                    mockSend(input.trim());
                    setInput("");
                  }}
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <button
        aria-label="Open APC Assistant"
        className="ai-button"
        onClick={() => setOpen((s) => !s)}
        title="APC Assistant"
      >
        AI
      </button>
    </div>
  );
}
