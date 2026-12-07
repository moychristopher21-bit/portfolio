"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import Markdown from "./Markdown";
import {
  DISCLAIMER,
  ERROR_REPLY,
  GREETING,
  MAX_HISTORY,
  MAX_USER_CHARS,
  STARTERS,
  type ChatMessage,
} from "@/lib/chat/messages";

function sessionId(): string {
  try {
    let id = sessionStorage.getItem("ask-chris-session");
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem("ask-chris-session", id);
    }
    return id;
  } catch {
    return "";
  }
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    launcherRef.current?.focus();
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, waiting]);

  // Esc closes; Tab stays inside the panel while it is open.
  const onPanelKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      return;
    }
    if (e.key !== "Tab" || !panelRef.current) return;
    const items = panelRef.current.querySelectorAll<HTMLElement>(
      'button:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    );
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  async function send(question: string) {
    const q = question.trim().slice(0, MAX_USER_CHARS);
    if (!q || busy) return;
    const history: ChatMessage[] = [...messages, { role: "user", content: q }];
    setMessages(history);
    setInput("");
    setBusy(true);
    setWaiting(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Chat-Session": sessionId() },
        body: JSON.stringify({ messages: history.slice(-MAX_HISTORY) }),
      });
      if (!res.body) throw new Error("no body");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setWaiting(false);
        setMessages([...history, { role: "assistant", content: reply }]);
      }
      if (!reply.trim()) setMessages([...history, { role: "assistant", content: ERROR_REPLY }]);
    } catch {
      setMessages([...history, { role: "assistant", content: ERROR_REPLY }]);
    } finally {
      setBusy(false);
      setWaiting(false);
      inputRef.current?.focus();
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  const onInputKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        className="chat-launcher"
        aria-expanded={open}
        aria-controls="ask-chris"
        onClick={() => (open ? close() : setOpen(true))}
        hidden={open}
      >
        <span className="chat-launcher-dot" aria-hidden="true" />
        Ask Chris
      </button>

      {open && (
        <div
          id="ask-chris"
          ref={panelRef}
          className="chat-panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ask-chris-title"
          onKeyDown={onPanelKeyDown}
        >
          <div className="chat-head">
            <div>
              <h2 id="ask-chris-title" className="chat-title">
                Ask Chris
              </h2>
              <p className="chat-sub">AI assistant</p>
            </div>
            <button type="button" className="chat-close" onClick={close} aria-label="Close chat">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>

          <div ref={logRef} className="chat-log" role="log" aria-live="polite" aria-relevant="additions text">
            <div className="chat-msg chat-bot">
              <p>{GREETING}</p>
            </div>
            {messages.length === 0 && (
              <div className="chat-starters" role="group" aria-label="Suggested questions">
                {STARTERS.map((s) => (
                  <button key={s} type="button" className="chat-chip" onClick={() => send(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "chat-msg chat-user" : "chat-msg chat-bot"}>
                <span className="sr-only">{m.role === "user" ? "You: " : "Ask Chris: "}</span>
                {m.role === "user" ? <p>{m.content}</p> : <Markdown source={m.content} />}
              </div>
            ))}
            {waiting && (
              <div className="chat-msg chat-bot chat-typing" aria-label="Ask Chris is typing">
                <span />
                <span />
                <span />
              </div>
            )}
          </div>

          <form className="chat-form" onSubmit={onSubmit}>
            <label htmlFor="ask-chris-input" className="sr-only">
              Your question
            </label>
            <textarea
              id="ask-chris-input"
              ref={inputRef}
              rows={1}
              value={input}
              maxLength={MAX_USER_CHARS}
              placeholder="Ask a question"
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onInputKeyDown}
              disabled={busy}
            />
            <button type="submit" className="chat-send" disabled={busy || !input.trim()}>
              Send
            </button>
          </form>
          <p className="chat-disclaimer">{DISCLAIMER}</p>
        </div>
      )}
    </>
  );
}
