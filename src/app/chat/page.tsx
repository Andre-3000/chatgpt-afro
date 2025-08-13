"use client";
import { useState } from "react";

type Msg = { id: number; role: "user" | "assistant"; content: string };

export default function ChatPage() {
  const [messages, setMessages] = useState<Msg[]>([
    { id: 1, role: "assistant", content: "Welcome! Ask me anything." },
  ]);
  const [input, setInput] = useState("");

  const onSend = () => {
    const text = input.trim();
    if (!text) return;
    const nextId = messages[messages.length - 1]?.id + 1 || 1;
    setMessages((m) => [
      ...m,
      { id: nextId, role: "user", content: text },
      {
        id: nextId + 1,
        role: "assistant",
        content: `You said: ${text}`,
      },
    ]);
    setInput("");
  };

  return (
    <main className="mx-auto flex min-h-[100dvh] max-w-4xl flex-col px-6 py-8">
      <h1 className="pb-4 text-center text-lg font-semibold">Chat demo</h1>
      <div className="flex-1 space-y-3 rounded-xl border border-white/10 bg-card/40 p-4">
        {messages.map((m) => (
          <div key={m.id} className="flex gap-3">
            <div
              className={
                "h-8 w-8 shrink-0 rounded-md text-center font-semibold leading-8 " +
                (m.role === "assistant"
                  ? "bg-emerald-600/30 ring-1 ring-emerald-400/30"
                  : "bg-amber-400 text-zinc-900")
              }
            >
              {m.role === "assistant" ? "A" : "U"}
            </div>
            <div className="prose prose-invert max-w-none text-sm text-foreground/90">
              {m.content}
            </div>
          </div>
        ))}
      </div>
      <div className="sticky bottom-0 mt-4 rounded-xl border border-white/10 bg-background/80 p-2 backdrop-blur">
        <div className="flex gap-2">
          <input
            className="flex-1 rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none ring-amber-400/0 focus:ring-2 focus:ring-amber-400/50"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                onSend();
              }
            }}
          />
          <button
            className="rounded-md bg-amber-400 px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-amber-300"
            onClick={onSend}
          >
            Send
          </button>
        </div>
      </div>
    </main>
  );
}
