"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { INSPECTION_CONTACT } from "@/features/inspection/config";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/lib/routes";
import type { ConciergeResponse } from "../schema";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  action?: ConciergeResponse["action"];
}

const INITIAL_SUGGESTIONS = [
  "View available properties",
  "Book a site inspection",
  "How do payment plans work?",
  "Speak with an advisor",
];

function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
      <path d="M19 3v4M21 5h-4" />
    </svg>
  );
}

function ChatBubbleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 12a8.5 8.5 0 0 1-8.5 8.5c-1.4 0-2.8-.3-4-.9L3 21l1.4-5.2A8.5 8.5 0 1 1 21 12z" />
      <path d="M8.5 11.5h7M8.5 14.5h4.5" />
    </svg>
  );
}

function HeadsetIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <path d="M4 13a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2v-6H4zM20 13h-2v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2z" />
      <path d="M18 19a3 3 0 0 1-3 3h-3" />
    </svg>
  );
}

function SendIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 2L11 13" />
      <path d="M22 2L15 22l-4-9-9-4 20-7z" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

function ArrowUpRightIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 17L17 7M7 7h10v10" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.5-5.3A8.5 8.5 0 1 1 21 11.5z" />
      <path d="M9.5 8.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.4.5c-.1.1-.2.3-.1.5.4.8 1.1 1.5 1.9 1.9.2.1.4 0 .5-.1l.5-.4c.2-.2.4-.2.6-.1l1.7.7c.3.1.4.3.4.5v.5c0 .3 0 .5-.4.7-.5.3-1.4.5-2.6.1-1.6-.6-3.4-2.3-4-4-.4-1.2-.2-2.1.1-2.6z" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 1.9z" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

export function ConciergeWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"assistant" | "support">("assistant");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Welcome to Dexta Africa. Ask me about our active residential developments, site inspections, pricing plans, or connect directly with our advisory desk.",
    },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, tab]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${nextIdRef.current++}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);
    trackEvent("cta_click", {
      action: "concierge_message_sent",
      page: pathname,
      length: trimmed.length,
    });

    try {
      const response = await fetch("/api/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, pagePath: pathname }),
      });

      const data = (await response.json()) as ConciergeResponse;

      if (!response.ok || !data.reply) {
        throw new Error("Unable to get response");
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${nextIdRef.current++}`,
          role: "assistant",
          text: data.reply,
          action: data.action,
        },
      ]);
      if (data.suggestions?.length) {
        setSuggestions(data.suggestions);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-error-${nextIdRef.current++}`,
          role: "assistant",
          text: "I could not complete that request right now. Switch to Live Support to reach an advisor immediately on WhatsApp or phone.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      {open ? (
        <section
          aria-label="Dexta Africa Virtual Assistant and Customer Support"
          className="animate-chat-pop fixed inset-x-3 bottom-20 z-50 flex max-h-[calc(100dvh-6.5rem)] flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.22)] sm:inset-x-auto sm:right-7 sm:bottom-24 sm:h-136 sm:w-98"
        >
          {/* Header */}
          <div className="bg-linear-to-br from-[#0b0b0b] via-[#151515] to-[#260909] px-4 pt-4 pb-3.5 text-white sm:px-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="relative flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15 backdrop-blur-sm">
                  <SparkleIcon className="text-accent size-5" />
                  <span className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full bg-emerald-400 ring-2 ring-[#111]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-body-sm font-semibold text-white">Dexta Concierge</p>
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300 ring-1 ring-emerald-400/25">
                      Online
                    </span>
                  </div>
                  <p className="mt-0.5 text-caption text-white/65">
                    AI Property Advisor &amp; Support Desk
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close virtual assistant"
                className="flex size-8 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                <CloseIcon className="size-4" />
              </button>
            </div>

            {/* Mode Switcher */}
            <div className="mt-3.5 grid grid-cols-2 gap-1 rounded-xl bg-white/8 p-1">
              <button
                type="button"
                onClick={() => setTab("assistant")}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-lg py-2 text-caption font-medium transition-all",
                  tab === "assistant"
                    ? "bg-white text-[#111] shadow-sm"
                    : "text-white/75 hover:text-white",
                )}
              >
                <SparkleIcon className="size-3.5" />
                <span>AI Concierge</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab("support");
                  trackEvent("cta_click", {
                    action: "concierge_support_tab_opened",
                    page: pathname,
                  });
                }}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-lg py-2 text-caption font-medium transition-all",
                  tab === "support"
                    ? "bg-white text-[#111] shadow-sm"
                    : "text-white/75 hover:text-white",
                )}
              >
                <HeadsetIcon className="size-3.5" />
                <span>Live Support</span>
              </button>
            </div>
          </div>

          {tab === "assistant" ? (
            <>
              <div
                ref={scrollRef}
                className="flex-1 space-y-3.5 overflow-y-auto overscroll-contain bg-[#fafaf9] px-4 py-4"
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex items-end gap-2",
                      msg.role === "user" ? "justify-end" : "justify-start",
                    )}
                  >
                    {msg.role === "assistant" ? (
                      <span className="mb-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#111] text-white">
                        <SparkleIcon className="text-accent size-3.5" />
                      </span>
                    ) : null}
                    <div
                      className={cn(
                        "max-w-[82%] rounded-2xl px-3.5 py-2.5 text-body-sm leading-relaxed shadow-xs",
                        msg.role === "user"
                          ? "bg-accent rounded-br-sm text-white"
                          : "rounded-bl-sm border border-black/8 bg-white text-[#1f1f1f]",
                      )}
                    >
                      <p>{msg.text}</p>
                      {msg.action ? (
                        msg.action.external ? (
                          <a
                            href={msg.action.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent mt-2 inline-flex items-center gap-1 text-caption font-medium hover:underline"
                          >
                            <span>{msg.action.label}</span>
                            <ArrowUpRightIcon className="size-3.5" />
                          </a>
                        ) : (
                          <Link
                            href={msg.action.href as Route}
                            onClick={() => setOpen(false)}
                            className="text-accent mt-2 inline-flex items-center gap-1 text-caption font-medium hover:underline"
                          >
                            <span>{msg.action.label}</span>
                            <ArrowUpRightIcon className="size-3.5" />
                          </Link>
                        )
                      ) : null}
                    </div>
                  </div>
                ))}

                {isLoading ? (
                  <div className="flex items-end gap-2">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#111] text-white">
                      <SparkleIcon className="text-accent size-3.5" />
                    </span>
                    <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-black/8 bg-white px-4 py-3 shadow-xs">
                      <span className="size-1.5 animate-bounce rounded-full bg-neutral-400" />
                      <span className="size-1.5 animate-bounce rounded-full bg-neutral-400 [animation-delay:140ms]" />
                      <span className="size-1.5 animate-bounce rounded-full bg-neutral-400 [animation-delay:280ms]" />
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Quick suggestions */}
              <div className="flex gap-1.5 overflow-x-auto border-t border-black/8 bg-white px-3 py-2.5">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => sendMessage(suggestion)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-black/12 bg-[#fafaf9] px-3 py-1.5 text-caption text-[#222] transition-all hover:border-black/30 hover:bg-white active:scale-95"
                  >
                    <SparkleIcon className="text-accent size-3" />
                    <span>{suggestion}</span>
                  </button>
                ))}
              </div>

              {/* Input Bar */}
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  void sendMessage(input);
                }}
                className="flex items-center gap-2 border-t border-black/8 bg-white px-3 py-2.5"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask about properties, prices, inspections..."
                  aria-label="Message Dexta AI Concierge"
                  className="h-10 flex-1 rounded-xl bg-[#f5f5f4] px-3.5 text-base text-[#111] placeholder:text-neutral-500 focus:ring-1 focus:ring-black/20 focus:outline-none sm:text-body-sm"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  aria-label="Send message"
                  className="bg-accent flex size-10 shrink-0 items-center justify-center rounded-xl text-white transition-all hover:brightness-110 active:scale-95 disabled:opacity-40"
                >
                  <SendIcon className="size-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-[#fafaf9] p-4 sm:p-5">
              <div className="rounded-xl border border-black/8 bg-white p-3.5">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-emerald-500" />
                  <p className="text-body-sm font-medium text-[#111]">
                    Dedicated Customer Advisory
                  </p>
                </div>
                <p className="mt-1 text-caption leading-relaxed text-neutral-600">
                  Available Mon–Sat, 8:00 AM – 6:00 PM WAT for private inspections, title
                  documentation, and investment inquiries.
                </p>
              </div>

              <a
                href={INSPECTION_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("contact_channel_click", {
                    channel: "whatsapp",
                    source: "concierge",
                    page: pathname,
                  })
                }
                className="flex items-center justify-between gap-3 rounded-xl border border-black/10 bg-white p-3.5 transition-all hover:-translate-y-0.5 hover:border-black/25 hover:shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <WhatsAppIcon className="size-5" />
                  </span>
                  <div>
                    <p className="text-body-sm font-medium text-[#111]">WhatsApp Live Desk</p>
                    <p className="text-caption text-neutral-600">
                      Instant reply from a property advisor
                    </p>
                  </div>
                </div>
                <ArrowUpRightIcon className="text-accent size-4 shrink-0" />
              </a>

              <a
                href={INSPECTION_CONTACT.phoneHref}
                onClick={() =>
                  trackEvent("contact_channel_click", {
                    channel: "phone",
                    source: "concierge",
                    page: pathname,
                  })
                }
                className="flex items-center justify-between gap-3 rounded-xl border border-black/10 bg-white p-3.5 transition-all hover:-translate-y-0.5 hover:border-black/25 hover:shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="bg-accent/10 text-accent flex size-10 shrink-0 items-center justify-center rounded-xl">
                    <PhoneIcon className="size-5" />
                  </span>
                  <div>
                    <p className="text-body-sm font-medium text-[#111]">Call Advisory Team</p>
                    <p className="text-caption text-neutral-600">
                      {INSPECTION_CONTACT.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRightIcon className="text-accent size-4 shrink-0" />
              </a>

              <a
                href={INSPECTION_CONTACT.emailHref}
                className="flex items-center justify-between gap-3 rounded-xl border border-black/10 bg-white p-3.5 transition-all hover:-translate-y-0.5 hover:border-black/25 hover:shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-[#111]">
                    <MailIcon className="size-5" />
                  </span>
                  <div>
                    <p className="text-body-sm font-medium text-[#111]">Email Client Services</p>
                    <p className="text-caption text-neutral-600">{INSPECTION_CONTACT.email}</p>
                  </div>
                </div>
                <ArrowUpRightIcon className="text-accent size-4 shrink-0" />
              </a>

              <Link
                href={ROUTES.CONTACT}
                onClick={() => setOpen(false)}
                className="bg-accent flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-body-sm font-medium text-white transition-all hover:brightness-110 active:scale-95"
              >
                <span>Open Direct Inquiry Form</span>
                <ArrowUpRightIcon className="size-4" />
              </Link>
            </div>
          )}
        </section>
      ) : null}

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => {
          const next = !open;
          setOpen(next);
          if (next) {
            trackEvent("cta_click", {
              action: "concierge_opened",
              page: pathname,
            });
          }
        }}
        aria-expanded={open}
        aria-label={
          open ? "Close Dexta Africa Virtual Assistant" : "Open Dexta Africa Virtual Assistant"
        }
        className={cn(
          "group fixed right-4 bottom-4 z-50 flex items-center gap-2.5 rounded-full border border-white/15 bg-linear-to-r from-[#111] to-[#1f1f1f] px-4 py-3 text-white shadow-[0_14px_34px_rgba(0,0,0,0.3)] transition-all duration-300 hover:scale-105 hover:border-white/30 active:scale-95 sm:right-7 sm:bottom-6",
          !open && "animate-concierge-float",
        )}
      >
        <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10">
          {!open ? (
            <span className="bg-accent/45 absolute inset-0 animate-ping rounded-full" />
          ) : null}
          {open ? (
            <CloseIcon className="relative size-4 text-white" />
          ) : (
            <ChatBubbleIcon className="text-accent relative size-4" />
          )}
        </span>
        <span className="text-body-sm font-medium">{open ? "Close" : "Ask Dexta"}</span>
      </button>
    </>
  );
}
