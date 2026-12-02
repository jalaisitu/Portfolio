import React, { useEffect, useRef, useState } from "react";
import { findAnswer } from "../chatKnowledge";
import { useI18n } from "../i18n";

const questions = [
  "Who are you?",
  "What projects have you built?",
  "What technologies do you use?",
  "How can I contact you?",
];
export default function Chatbot() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      text: "Hello! I am Jalal. Ask me about my projects, skills or what drives me. This chatbot uses prepared answers and never sends your questions to a server.",
    },
  ]);
  const field = useRef(null);
  const trigger = useRef(null);
  const log = useRef(null);
  // After the first screen the launcher shrinks to an icon on phones, so it
  // stops covering the text. Only a boolean changes, so scrolling stays cheap.
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const update = () => setCompact(window.scrollY > 240);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (open) field.current?.focus();
  }, [open]);
  useEffect(() => {
    if (open) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, open]);
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  const ask = (question) => {
    const text = question.trim().slice(0, 300);
    if (!text) return;
    const response = findAnswer(text);
    setMessages((previous) =>
      [
        ...previous,
        { text, user: true },
        { text: response.answer, link: response.link },
      ].slice(-40),
    );
    setInput("");
    field.current?.focus();
  };
  return (
    <aside
      className="chat-widget"
      data-compact={compact && !open}
      aria-label={t("Local portfolio chatbot")}
    >
      {open && (
        <section
          className="chat-panel"
          id="portfolio-chat"
          aria-labelledby="chat-title"
          onKeyDown={(event) => {
            if (event.key === "Escape") close();
          }}
        >
          <header className="chat-header">
            <div>
              <h2 id="chat-title">{t("Get to know me.")}</h2>
              <p>{t("Jalal · local answers")}</p>
            </div>
            <button onClick={close} aria-label={t("Close chatbot")}>
              ×
            </button>
          </header>
          <div
            className="chat-messages"
            data-lenis-prevent
            ref={log}
            role="log"
            aria-label={t("Conversation")}
            aria-live="polite"
            aria-relevant="additions"
            tabIndex="0"
          >
            {messages.map((message, index) => (
              <p
                key={index}
                className={`chat-message ${message.user ? "chat-user" : ""}`}
              >
                <strong>
                  {message.user ? t("You") : t("Jalal · local chat")}
                </strong>
                {message.user ? message.text : t(message.text)}
                {message.link && (
                  <a
                    href={message.link[1]}
                    onClick={() => {
                      close();
                      const target = document.querySelector(message.link[1]);
                      target?.setAttribute("tabindex", "-1");
                      target?.focus();
                    }}
                  >
                    {t(message.link[0])} ↗
                  </a>
                )}
              </p>
            ))}
          </div>
          <div className="chat-suggestions">
            {questions.map((question, i) => (
              <button key={question} onClick={() => ask(question)}>
                {t(["About me", "Projects", "Skills", "Contact"][i])}
              </button>
            ))}
          </div>
          <form
            className="chat-form"
            onSubmit={(event) => {
              event.preventDefault();
              ask(input);
            }}
          >
            <label className="sr-only" htmlFor="chat-input">
              {t("Your question")}
            </label>
            <input
              ref={field}
              id="chat-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={t("What would you like to know?")}
              maxLength={300}
              required
              autoComplete="off"
            />
            <button type="submit" aria-label={t("Send question")}>
              ↗
            </button>
          </form>
        </section>
      )}
      <button
        ref={trigger}
        className="chat-launcher"
        aria-expanded={open}
        aria-controls={open ? "portfolio-chat" : undefined}
        onClick={() => setOpen(!open)}
      >
        <span aria-hidden="true">✳</span>
        <span className="chat-launcher-label">{t("Ask me about myself")}</span>
      </button>
    </aside>
  );
}
