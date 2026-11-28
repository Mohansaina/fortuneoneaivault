"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Send,
  Sparkles,
  Bot,
  User,
  Crown,
  Calendar,
  Shield,
  LifeBuoy,
  RotateCcw,
  Clock,
  Briefcase,
  ChevronRight,
  MessageSquare,
  HelpCircle,
  ExternalLink,
  MapPin,
  CheckCircle,
  ArrowUpRight,
  Volume2,
  Copy,
  Check,
  Zap,
  Mic,
  Share2,
  X,
} from "lucide-react";
import { Message } from "@/types/concierge";
import { WaitlistModal } from "./WaitlistModal";
import { EscalationCard } from "./EscalationCard";
import { TierDrawer } from "./TierDrawer";

const TEST_PROMPT_CHIPS = [
  { label: "🎒 Backpack & Bag Rules", query: "Can I bring a backpack to Afterpay Arena?" },
  { label: "👑 VIP vs. Diamond Perks", query: "Compare VIP vs. Diamond perks" },
  { label: "🎤 Tony Robbins", query: "What time is Tony Robbins speaking and what is his topic?" },
  { label: "🎟️ Transfer Ticket", query: "Can I transfer my ticket to a friend or colleague?" },
  { label: "📍 2027 Tour Dates", query: "When and where are the 2027 Australian Tour dates?" },
  { label: "♿ Companion Card", query: "I need wheelchair accessible seating and companion card assistance" },
];

const INITIAL_MESSAGES: Message[] = [
  {
    id: "welcome-1",
    role: "assistant",
    content: `| Feature | VIP Access | Diamond Privileges |
| :--- | :--- | :--- |
| **Limitless X Coaching** | Extended webinar trial access | 6 Full Months of business execution coaching |
| **Fortuna Community** | Lifetime Access | Lifetime Access |

*Both tiers include summit workbooks, materials, and digital mastermind accountability pods.*`,
    createdAt: new Date().toISOString(),
    triggerCard: "waitlist",
    suggestedFollowUps: [
      "How can I join the 2027 Australian Tour waitlist?",
      "What is included in the Limitless X trial?",
      "Who is eligible for the Diamond Private Dinner?",
    ],
  },
];

interface ChatInterfaceProps {
  onClose?: () => void;
}

export function ChatInterface({ onClose }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isWaitlistModalOpen, setIsWaitlistModalOpen] = useState(false);
  const [isTierDrawerOpen, setIsTierDrawerOpen] = useState(false);
  const [selectedWaitlistTier, setSelectedWaitlistTier] = useState<"VIP" | "Diamond" | "Inner Circle" | "Garnet & Ruby">("VIP");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isLoading) {
      if (!text && inputRef.current) inputRef.current.focus();
      return;
    }

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    const assistantMessageId = `assistant-${Date.now()}`;
    const assistantMessagePlaceholder: Message = {
      id: assistantMessageId,
      role: "assistant",
      content: "",
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, assistantMessagePlaceholder]);

    // Safety timeout to ensure loading never gets permanently stuck
    const timeoutId = setTimeout(() => {
      setIsLoading(false);
    }, 12000);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok || !response.body) {
        throw new Error("Chat request failed");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let accumulatedContent = "";
      let returnedTriggerCard: "waitlist" | "escalation" | null = null;
      let returnedFollowUps: string[] = [];

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed) continue;

          try {
            const data = JSON.parse(trimmed);
            if (data.type === "token") {
              accumulatedContent += data.text;
              setMessages((prev) =>
                prev.map((msg) =>
                  msg.id === assistantMessageId
                    ? { ...msg, content: accumulatedContent }
                    : msg
                )
              );
            } else if (data.type === "metadata") {
              returnedTriggerCard = data.triggerCard;
              returnedFollowUps = data.suggestedFollowUps;
              setMessages((prev) =>
                prev.map((msg) =>
                  msg.id === assistantMessageId
                    ? {
                        ...msg,
                        triggerCard: returnedTriggerCard,
                        suggestedFollowUps: returnedFollowUps,
                      }
                    : msg
                )
              );
            }
          } catch (e) {
            console.error("Error parsing chunk", e);
          }
        }
      }
    } catch (error) {
      console.error("Error handling message:", error);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessageId
            ? {
                ...msg,
                content:
                  "I apologize, but I encountered a momentary connection interruption. Please feel free to re-enter your question or contact our direct support desk at **support@fortunaone.com.au**.",
              }
            : msg
        )
      );
    } finally {
      clearTimeout(timeoutId);
      setIsLoading(false);
    }
  };

  const handleOpenWaitlist = (tier: "VIP" | "Diamond" | "Inner Circle" | "Garnet & Ruby" = "VIP") => {
    setSelectedWaitlistTier(tier);
    setIsWaitlistModalOpen(true);
  };

  const handleResetChat = () => {
    setMessages(INITIAL_MESSAGES);
    setInputValue("");
    setIsLoading(false);
    if (inputRef.current) inputRef.current.focus();
  };

  return (
    <div className="flex flex-col h-full w-full bg-[#09090B] text-zinc-100 shadow-2xl relative border-l border-[#27272A] antialiased select-text">
      
      {/* 1. Header matching Screenshot 1 */}
      <header className="sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 py-4 bg-[#09090B]/98 backdrop-blur-md border-b border-[#27272A] shadow-md">
        
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="relative w-9 h-9 rounded-lg bg-[#101014] border border-[#D4AF37]/70 flex items-center justify-center shrink-0 shadow-sm">
            <span className="font-serif font-black text-xs tracking-wider text-[#D4AF37]">
              FI
            </span>
            <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[#09090B]" />
          </div>

          <div className="flex flex-col truncate">
            <div className="flex items-center gap-2">
              <span className="font-serif font-bold tracking-wider text-sm sm:text-base text-white truncate">
                FORTUNA ONE
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase bg-black text-emerald-400 border border-emerald-500/40 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                LIVE CONCIERGE
              </span>
            </div>
            <span className="text-[10px] text-zinc-400 truncate mt-0.5">
              Gianni Michelini &amp; Paul Siderovski Summit Desk &bull; 2027 Australian Tour
            </span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 shrink-0 ml-2">
          <button
            onClick={handleResetChat}
            className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-all cursor-pointer"
            title="Reset conversation"
            aria-label="Reset conversation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsTierDrawerOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#121215] hover:bg-[#18181c] text-[#E5A93C] border border-[#E5A93C]/50 transition-all cursor-pointer shadow"
          >
            <Crown className="w-3.5 h-3.5 text-[#E5A93C]" />
            <span className="hidden sm:inline text-[11px] font-serif">2027 Waitlist Guide</span>
            <span className="sm:hidden text-[11px] font-serif">Guide</span>
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors ml-0.5 cursor-pointer"
              aria-label="Close Concierge"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </header>

      {/* 2. Messages Container */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-5">
        
        {messages.map((message) => {
          const isUser = message.role === "user";

          return (
            <div
              key={message.id}
              className={`flex flex-col ${isUser ? "items-end" : "items-start"} animate-in fade-in duration-200`}
            >
              <div className="flex items-start gap-2.5 max-w-[98%] sm:max-w-[92%]">
                {!isUser && (
                  <div className="w-7 h-7 rounded-lg bg-[#18181b] border border-[#D4AF37]/40 flex items-center justify-center shrink-0 text-[#D4AF37] shadow mt-0.5">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}

                <div className="flex flex-col group min-w-0 w-full">
                  <div
                    className={`rounded-2xl px-4 py-3.5 text-xs sm:text-sm leading-relaxed shadow-lg ${
                      isUser
                        ? "bg-gradient-to-r from-[#D4AF37] via-[#E5A93C] to-[#CA8A04] text-black font-semibold rounded-tr-none selection:bg-black selection:text-white"
                        : "bg-[#101013] border border-[#27272A] text-zinc-100 rounded-tl-none whitespace-pre-wrap"
                    }`}
                  >
                    {message.content ? (
                      <div className="space-y-3">
                        {message.content.split("\n\n").map((para, idx) => {
                          if (para.startsWith("### ")) {
                            return (
                              <h4 key={idx} className="text-sm font-bold text-white tracking-wide border-b border-zinc-800 pb-1 mt-1 font-serif">
                                {para.replace("### ", "").replace(/\*\*/g, "")}
                              </h4>
                            );
                          }
                          
                          if (para.includes("|")) {
                            const rows = para.split("\n").filter((r) => r.trim().startsWith("|"));
                            if (rows.length >= 2) {
                              return (
                                <div key={idx} className="overflow-x-auto my-2.5 rounded-xl border border-zinc-800 bg-[#09090B] shadow-inner max-w-full">
                                  <table className="w-full text-[11px] sm:text-xs text-left min-w-[320px]">
                                    <tbody>
                                      {rows.map((row, rIdx) => {
                                        if (row.includes(":---") || row.includes("---")) return null;
                                        const cells = row.split("|").filter((c) => c !== "");
                                        const isHeader = rIdx === 0;
                                        return (
                                          <tr
                                            key={rIdx}
                                            className={
                                              isHeader
                                                ? "bg-zinc-800/90 font-semibold text-white border-b border-zinc-700"
                                                : "border-b border-zinc-800/60 hover:bg-zinc-800/30"
                                            }
                                          >
                                            {cells.map((cell, cIdx) => (
                                              <td key={cIdx} className="px-3.5 py-2.5">
                                                {cell.trim().replace(/\*\*/g, "")}
                                              </td>
                                            ))}
                                          </tr>
                                        );
                                      })}
                                    </tbody>
                                  </table>
                                </div>
                              );
                            }
                          }

                          if (para.startsWith("- ") || para.startsWith("* ")) {
                            const items = para.split("\n").filter((item) => item.trim().startsWith("- ") || item.trim().startsWith("* "));
                            return (
                              <ul key={idx} className="space-y-1.5 pl-1 my-1">
                                {items.map((item, iIdx) => {
                                  const textClean = item.replace(/^[-*]\s+/, "");
                                  return (
                                    <li key={iIdx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] mt-1.5 shrink-0" />
                                      <span>
                                        {textClean.split("**").map((chunk, cIdx) =>
                                          cIdx % 2 === 1 ? (
                                            <strong key={cIdx} className="text-white font-semibold">
                                              {chunk}
                                            </strong>
                                          ) : (
                                            chunk
                                          )
                                        )}
                                      </span>
                                    </li>
                                  );
                                })}
                              </ul>
                            );
                          }

                          if (para.startsWith("*") && para.endsWith("*") && !para.startsWith("**")) {
                            return (
                              <p key={idx} className="text-[11px] sm:text-xs text-zinc-400 italic font-sans leading-relaxed">
                                {para}
                              </p>
                            );
                          }

                          return (
                            <p key={idx} className={isUser ? "text-black" : "text-zinc-200"}>
                              {para.split("**").map((chunk, cIdx) =>
                                cIdx % 2 === 1 ? (
                                  <strong key={cIdx} className={isUser ? "font-bold text-black" : "text-white font-semibold"}>
                                    {chunk}
                                  </strong>
                                ) : (
                                  chunk
                                )
                              )}
                            </p>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 py-1 px-1">
                        <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce" />
                        <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce [animation-delay:0.2s]" />
                        <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce [animation-delay:0.4s]" />
                      </div>
                    )}
                  </div>

                  {!isUser && message.content && (
                    <div className="flex items-center gap-2 mt-1.5 px-1">
                      <button
                        onClick={() => handleCopy(message.id, message.content)}
                        className="text-[11px] text-zinc-400 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer py-1"
                      >
                        {copiedId === message.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy response</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  {!isUser && message.triggerCard === "waitlist" && (
                    <div className="mt-3 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#17140d] via-[#100f0c] to-[#0d0d0f] border border-[#E5A93C]/60 shadow-xl">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs font-serif font-bold text-[#E5A93C] uppercase tracking-wider">
                            <Crown className="w-4 h-4 text-[#E5A93C]" />
                            <span>2027 AUSTRALIAN TOUR WAITLIST</span>
                          </div>
                          <p className="text-xs text-zinc-300 leading-relaxed">
                            Sydney &bull; Melbourne &bull; Brisbane. Secure VIP &amp; Diamond allocations before general release.
                          </p>
                        </div>
                        <button
                          onClick={() => handleOpenWaitlist("VIP")}
                          className="px-5 py-2.5 bg-[#E5A93C] hover:bg-[#d6982b] text-black font-semibold text-xs rounded-xl shrink-0 flex items-center justify-center gap-1.5 cursor-pointer transition-all shadow-md active:scale-95 hover:shadow-amber-500/20"
                        >
                          <span>Join Waitlist &gt;</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {!isUser && message.triggerCard === "escalation" && (
                    <EscalationCard initialSummary={message.content} />
                  )}

                  {!isUser && message.suggestedFollowUps && message.suggestedFollowUps.length > 0 && (
                    <div className="mt-3 flex flex-col gap-2">
                      {message.suggestedFollowUps.map((chip, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSendMessage(chip)}
                          className="text-xs bg-[#121215] hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 hover:border-[#E5A93C]/50 px-3.5 py-2.5 rounded-full transition-all flex items-center gap-2.5 text-left cursor-pointer shadow-sm active:scale-[0.99]"
                        >
                          <HelpCircle className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                          <span>{chip}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {isUser && (
                  <div className="w-7 h-7 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center shrink-0 text-zinc-300 shadow mt-0.5">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            </div>
          );
        })}

        <div ref={messagesEndRef} />
      </div>

      {/* 3. Input Footer & Test Prompt Chips */}
      <div className="p-3 sm:p-4 bg-[#09090B] border-t border-[#27272A] space-y-2.5 mobile-safe-bottom">
        
        {/* Horizontally scrollable chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar touch-scroll">
          <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500 shrink-0 pl-1">
            TEST PROMPTS:
          </span>
          {TEST_PROMPT_CHIPS.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(chip.query)}
              className="text-xs shrink-0 whitespace-nowrap bg-[#121215] active:bg-zinc-700 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 hover:border-[#D4AF37]/50 px-3 py-1.5 rounded-full transition-all cursor-pointer shadow-sm touch-manipulation"
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Input Bar with robust enter key and click handler */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="relative flex items-center"
        >
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            placeholder="Ask about Afterpay Arena rules, VIP vs Diamond, Tony Robbins' session, or to..."
            disabled={isLoading}
            className="w-full bg-[#121215] border border-[#27272A] focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] rounded-xl pl-4 pr-12 py-3 text-xs sm:text-sm text-white placeholder-zinc-500 outline-none transition-all shadow-inner disabled:opacity-50"
          />

          <button
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            className="absolute right-1.5 p-2.5 rounded-lg bg-[#E5A93C] active:bg-[#c98d24] hover:bg-[#d6982b] text-black disabled:opacity-40 transition-all cursor-pointer shadow touch-manipulation"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <div className="flex items-center justify-between text-[10px] text-zinc-500 px-1">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Fortuna One Verified Knowledge</span>
          </div>
          <div>
            Support: <span className="text-zinc-400 font-mono">support@fortunaone.com.au</span>
          </div>
        </div>
      </div>

      {/* Modals & Drawers */}
      <WaitlistModal
        isOpen={isWaitlistModalOpen}
        onClose={() => setIsWaitlistModalOpen(false)}
        defaultTier={selectedWaitlistTier}
      />

      <TierDrawer
        isOpen={isTierDrawerOpen}
        onClose={() => setIsTierDrawerOpen(false)}
        onSelectTier={(tier) => handleOpenWaitlist(tier)}
      />
    </div>
  );
}
