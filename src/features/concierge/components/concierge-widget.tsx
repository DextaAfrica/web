"use client";

import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { INSPECTION_CONTACT } from "@/features/inspection/config";
import { PROJECT_LISTINGS } from "@/features/projects/data";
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

const FEATURED_DEVELOPMENTS = PROJECT_LISTINGS.slice(0, 4);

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

function BuildingIcon({ className }: { className?: string }) {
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
      <path d="M3 21h18" />
      <path d="M5 21V7l8-4v18" />
      <path d="M19 21V11l-6-4" />
      <path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01" />
    </svg>
  );
}

function CalendarIcon({ className }: { className?: string }) {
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
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function WalletIcon({ className }: { className?: string }) {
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
      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
    </svg>
  );
}

function RefreshIcon({ className }: { className?: string }) {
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
      <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
      <path d="M3 21v-5h5" />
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
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, tab, isLoading]);

  function resetConversation() {
    setMessages([]);
    setSuggestions(INITIAL_SUGGESTIONS);
    setInput("");
  }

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

  const hasStartedChat = messages.length > 0;

  return (
    <>
      {open ? (
        <section
          aria-label="Dexta Africa Virtual Assistant and Customer Support"
          className="animate-chat-pop fixed inset-x-2.5 bottom-19 z-50 flex max-h-[calc(100dvh-5.75rem)] min-h-0 flex-col overflow-hidden rounded-2xl border border-black/12 bg-[#f6f5f2] shadow-[0_28px_70px_rgba(0,0,0,0.28)] sm:inset-x-auto sm:right-7 sm:bottom-24 sm:h-[min(36rem,calc(100dvh-7.5rem))] sm:w-104"
        >
          {/* Header */}
          <div className="shrink-0 bg-linear-to-br from-[#0a0a0a] via-[#141414] to-[#2a0909] px-3.5 pt-3.5 pb-3 text-white sm:px-5 sm:pt-4 sm:pb-3.5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="relative flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15 backdrop-blur-sm sm:size-10">
                  <SparkleIcon className="text-accent size-4.5 sm:size-5" />
                  <span className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full bg-emerald-400 ring-2 ring-[#111]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-body-sm font-semibold tracking-tight text-white">
                      Dexta Assistant
                    </p>
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300 ring-1 ring-emerald-400/25">
                      Online
                    </span>
                  </div>
                  <p className="mt-0.5 text-caption text-white/65">
                    Virtual Property Advisor &amp; Support
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {hasStartedChat && tab === "assistant" ? (
                  <button
                    type="button"
                    onClick={resetConversation}
                    aria-label="Start new conversation"
                    title="Start new conversation"
                    className="flex size-8 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <RefreshIcon className="size-3.5" />
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close virtual assistant"
                  className="flex size-8 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <CloseIcon className="size-4" />
                </button>
              </div>
            </div>

            {/* Mode Switcher */}
            <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl bg-white/8 p-1 sm:mt-3.5">
              <button
                type="button"
                onClick={() => setTab("assistant")}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-caption font-medium transition-all sm:py-2",
                  tab === "assistant"
                    ? "bg-white text-[#111] shadow-sm"
                    : "text-white/75 hover:text-white",
                )}
              >
                <SparkleIcon className="size-3.5" />
                <span>AI Assistant</span>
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
                className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-3.5 py-3.5 sm:px-4 sm:py-4"
              >
                {!hasStartedChat ? (
                  <div className="animate-msg-in space-y-4">
                    {/* Editorial Welcome Hero Card */}
                    <div className="rounded-2xl border border-black/8 bg-white p-4 shadow-xs">
                      <p className="text-accent text-[11px] font-semibold tracking-[0.14em] uppercase">
                        Dexta Private Advisory
                      </p>
                      <h3 className="mt-1.5 text-lg leading-snug font-semibold tracking-tight text-[#111]">
                        How can we help you move forward today?
                      </h3>
                      <p className="mt-1.5 text-caption leading-relaxed text-neutral-600">
                        Explore active Lagos &amp; Ogun developments, review flexible payment plans,
                        or schedule a private site inspection.
                      </p>

                      {/* 2x2 Action Grid */}
                      <div className="mt-3.5 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => void sendMessage("View available properties")}
                          className="group flex flex-col items-start rounded-xl border border-black/8 bg-[#fafaf9] p-2.5 text-left transition-all hover:border-black/20 hover:bg-white hover:shadow-xs active:scale-98"
                        >
                          <span className="bg-accent/10 text-accent flex size-7 items-center justify-center rounded-lg">
                            <BuildingIcon className="size-3.5" />
                          </span>
                          <span className="mt-2 text-caption font-semibold text-[#111]">
                            Properties
                          </span>
                          <span className="text-[11px] text-neutral-500">Active estates</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => void sendMessage("Book a site inspection")}
                          className="group flex flex-col items-start rounded-xl border border-black/8 bg-[#fafaf9] p-2.5 text-left transition-all hover:border-black/20 hover:bg-white hover:shadow-xs active:scale-98"
                        >
                          <span className="flex size-7 items-center justify-center rounded-lg bg-neutral-900 text-white">
                            <CalendarIcon className="size-3.5" />
                          </span>
                          <span className="mt-2 text-caption font-semibold text-[#111]">
                            Book Visit
                          </span>
                          <span className="text-[11px] text-neutral-500">Private tour</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => void sendMessage("How do payment plans work?")}
                          className="group flex flex-col items-start rounded-xl border border-black/8 bg-[#fafaf9] p-2.5 text-left transition-all hover:border-black/20 hover:bg-white hover:shadow-xs active:scale-98"
                        >
                          <span className="flex size-7 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                            <WalletIcon className="size-3.5" />
                          </span>
                          <span className="mt-2 text-caption font-semibold text-[#111]">
                            Payment Plans
                          </span>
                          <span className="text-[11px] text-neutral-500">Flexible milestones</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setTab("support")}
                          className="group flex flex-col items-start rounded-xl border border-black/8 bg-[#fafaf9] p-2.5 text-left transition-all hover:border-black/20 hover:bg-white hover:shadow-xs active:scale-98"
                        >
                          <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                            <HeadsetIcon className="size-3.5" />
                          </span>
                          <span className="mt-2 text-caption font-semibold text-[#111]">
                            Live Advisor
                          </span>
                          <span className="text-[11px] text-neutral-500">WhatsApp &amp; call</span>
                        </button>
                      </div>
                    </div>

                    {/* Featured Developments Mini-Carousel */}
                    <div>
                      <div className="mb-2 flex items-center justify-between px-0.5">
                        <p className="text-[11px] font-semibold tracking-[0.12em] text-neutral-500 uppercase">
                          Featured Developments
                        </p>
                        <Link
                          href={ROUTES.PROPERTIES}
                          onClick={() => setOpen(false)}
                          className="text-accent text-[11px] font-medium hover:underline"
                        >
                          View all
                        </Link>
                      </div>
                      <div className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-1">
                        {FEATURED_DEVELOPMENTS.map((project) => (
                          <button
                            key={project.id}
                            type="button"
                            onClick={() => void sendMessage(`Tell me about ${project.name}`)}
                            className="group w-42 shrink-0 snap-start overflow-hidden rounded-xl border border-black/8 bg-white text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-black/20 hover:shadow-sm sm:w-46"
                          >
                            <div className="relative h-24 w-full overflow-hidden bg-neutral-200">
                              <Image
                                src={project.image}
                                alt={project.name}
                                fill
                                sizes="184px"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                              <span className="absolute top-2 left-2 rounded-full bg-black/75 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs">
                                From {project.price}
                              </span>
                            </div>
                            <div className="p-2.5">
                              <p className="truncate text-caption font-semibold text-[#111]">
                                {project.name}
                              </p>
                              <p className="mt-0.5 truncate text-[11px] text-neutral-500">
                                {project.location}
                              </p>
                              <p className="text-accent mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium">
                                <span>Ask advisor</span>
                                <ArrowUpRightIcon className="size-3" />
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={cn(
                          "animate-msg-in flex items-end gap-2",
                          msg.role === "user" ? "justify-end" : "justify-start",
                        )}
                      >
                        {msg.role === "assistant" ? (
                          <span className="mb-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#111] text-white shadow-xs">
                            <SparkleIcon className="text-accent size-3.5" />
                          </span>
                        ) : null}
                        <div
                          className={cn(
                            "max-w-[84%] rounded-2xl px-3.5 py-2.5 text-body-sm leading-relaxed",
                            msg.role === "user"
                              ? "rounded-br-sm bg-linear-to-br from-[#e21b1b] to-[#b91414] text-white shadow-sm"
                              : "rounded-bl-sm border border-black/8 bg-white text-[#1f1f1f] shadow-xs",
                          )}
                        >
                          {msg.role === "assistant" ? (
                            <p className="mb-1 text-[10px] font-semibold tracking-wider text-neutral-400 uppercase">
                              Dexta AI
                            </p>
                          ) : null}
                          <p>{msg.text}</p>
                          {msg.action ? (
                            msg.action.external ? (
                              <a
                                href={msg.action.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:bg-accent mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-[#111] px-3 py-1.5 text-caption font-medium text-white transition-colors"
                              >
                                <span>{msg.action.label}</span>
                                <ArrowUpRightIcon className="size-3.5" />
                              </a>
                            ) : (
                              <Link
                                href={msg.action.href as Route}
                                onClick={() => setOpen(false)}
                                className="hover:bg-accent mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-[#111] px-3 py-1.5 text-caption font-medium text-white transition-colors"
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
                      <div className="animate-msg-in flex items-end gap-2">
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#111] text-white shadow-xs">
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
                )}
              </div>

              {/* Follow-up suggestions bar once chat starts */}
              {hasStartedChat ? (
                <div className="flex gap-1.5 overflow-x-auto border-t border-black/8 bg-white px-3 py-2">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => void sendMessage(suggestion)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-black/12 bg-[#fafaf9] px-3 py-1 text-caption text-[#222] transition-all hover:border-black/30 hover:bg-white active:scale-95"
                    >
                      <SparkleIcon className="text-accent size-3" />
                      <span>{suggestion}</span>
                    </button>
                  ))}
                </div>
              ) : null}

              {/* Modern Input Bar */}
              <div className="border-t border-black/8 bg-white px-3 pt-2.5 pb-3">
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    void sendMessage(input);
                  }}
                  className="flex items-center gap-2 rounded-xl border border-black/10 bg-[#f6f5f2] p-1.5 transition-all focus-within:border-black/25 focus-within:bg-white focus-within:shadow-xs"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    placeholder="Ask about properties, prices, inspections..."
                    aria-label="Message Dexta AI Concierge"
                    className="h-9 flex-1 bg-transparent px-2.5 text-base text-[#111] placeholder:text-neutral-500 focus:outline-none sm:text-body-sm"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    aria-label="Send message"
                    className="bg-accent flex size-9 shrink-0 items-center justify-center rounded-lg text-white shadow-xs transition-all hover:brightness-110 active:scale-95 disabled:opacity-40"
                  >
                    <SendIcon className="size-4" />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="animate-msg-in min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-3.5 sm:p-5">
              {/* Luxury Support Status Card */}
              <div className="rounded-2xl bg-linear-to-br from-[#121212] to-[#260a0a] p-4 text-white shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-emerald-400" />
                    <p className="text-body-sm font-semibold">Client Advisory Desk</p>
                  </div>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-medium text-white/90">
                    ~5 min reply
                  </span>
                </div>
                <p className="mt-1.5 text-caption leading-relaxed text-white/75">
                  Speak directly with a Dexta Africa property specialist for private inspections,
                  title verification, and milestone plans (Mon–Sat, 8 AM – 6 PM WAT).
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
                className="flex items-center justify-between gap-3 rounded-xl border border-black/10 bg-white p-3.5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-black/25 hover:shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <WhatsAppIcon className="size-5" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-body-sm font-semibold text-[#111]">WhatsApp Live Desk</p>
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                        Fastest
                      </span>
                    </div>
                    <p className="text-caption text-neutral-600">Instant chat with an advisor</p>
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
                className="flex items-center justify-between gap-3 rounded-xl border border-black/10 bg-white p-3.5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-black/25 hover:shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="bg-accent/10 text-accent flex size-10 shrink-0 items-center justify-center rounded-xl">
                    <PhoneIcon className="size-5" />
                  </span>
                  <div>
                    <p className="text-body-sm font-semibold text-[#111]">Call Advisory Team</p>
                    <p className="text-caption text-neutral-600">
                      {INSPECTION_CONTACT.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRightIcon className="text-accent size-4 shrink-0" />
              </a>

              <a
                href={INSPECTION_CONTACT.emailHref}
                className="flex items-center justify-between gap-3 rounded-xl border border-black/10 bg-white p-3.5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-black/25 hover:shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-[#111]">
                    <MailIcon className="size-5" />
                  </span>
                  <div>
                    <p className="text-body-sm font-semibold text-[#111]">Email Client Services</p>
                    <p className="text-caption text-neutral-600">{INSPECTION_CONTACT.email}</p>
                  </div>
                </div>
                <ArrowUpRightIcon className="text-accent size-4 shrink-0" />
              </a>

              <Link
                href={ROUTES.CONTACT}
                onClick={() => setOpen(false)}
                className="bg-accent flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-body-sm font-medium text-white shadow-xs transition-all hover:brightness-110 active:scale-95"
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
          "group fixed right-3.5 bottom-3.5 z-50 flex items-center gap-2.5 rounded-full border border-white/20 bg-linear-to-r from-[#111] via-[#1c1c1c] to-[#2a0a0a] py-2 pr-4 pl-2 text-white shadow-[0_14px_36px_rgba(0,0,0,0.34)] transition-all duration-300 hover:scale-105 hover:border-white/35 active:scale-95 sm:right-7 sm:bottom-6 sm:py-2.5 sm:pr-4.5 sm:pl-2.5",
          !open && "animate-concierge-float",
        )}
      >
        <span className="bg-accent relative flex size-9 shrink-0 items-center justify-center rounded-full shadow-[0_4px_14px_rgba(226,27,27,0.45)]">
          {!open ? (
            <span className="bg-accent/55 absolute inset-0 animate-ping rounded-full" />
          ) : null}
          {open ? (
            <CloseIcon className="relative size-4 text-white" />
          ) : (
            <ChatBubbleIcon className="relative size-4 text-white" />
          )}
          {!open ? (
            <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-emerald-400 ring-2 ring-[#141414]" />
          ) : null}
        </span>
        <span className="text-body-sm font-medium tracking-tight">
          {open ? "Close" : "Ask Dexta"}
        </span>
      </button>
    </>
  );
}
