"use client";

import React, { useState } from "react";
import { X, Crown, Check, Sparkles, Calendar, MapPin, ChevronRight, Users, Shield, Zap, Clock, UserCheck } from "lucide-react";
import { FORTUNA_SPEAKERS, FORTUNA_SCHEDULE } from "@/lib/constants";

interface TierDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTier: (tier: "VIP" | "Diamond" | "Inner Circle" | "Garnet & Ruby") => void;
}

export function TierDrawer({ isOpen, onClose, onSelectTier }: TierDrawerProps) {
  const [activeTab, setActiveTab] = useState<"tiers" | "speakers" | "agenda">("tiers");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity animate-in fade-in"
      />

      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-[#121215] border-l border-[#27272A] shadow-2xl flex flex-col text-zinc-100 animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-5 border-b border-zinc-800 flex items-center justify-between bg-[#121215]/95 backdrop-blur sticky top-0 z-10">
            <div>
              <div className="flex items-center gap-2">
                <Crown className="w-4 h-4 text-[#D4AF37]" />
                <h3 className="text-sm sm:text-base font-bold text-white tracking-wide uppercase font-cinzel">
                  Fortuna One VIP Guide
                </h3>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                September 2027 Australian Tour (Sydney • Melbourne • Brisbane)
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white bg-zinc-800/60 hover:bg-zinc-800 transition-colors"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-zinc-800 bg-[#09090B]/80 px-4 pt-2 gap-2 text-xs">
            <button
              onClick={() => setActiveTab("tiers")}
              className={`pb-2.5 px-3 font-semibold border-b-2 transition-all cursor-pointer ${
                activeTab === "tiers"
                  ? "border-[#D4AF37] text-[#D4AF37]"
                  : "border-transparent text-zinc-400 hover:text-white"
              }`}
            >
              Ticket Tiers
            </button>
            <button
              onClick={() => setActiveTab("speakers")}
              className={`pb-2.5 px-3 font-semibold border-b-2 transition-all cursor-pointer ${
                activeTab === "speakers"
                  ? "border-[#D4AF37] text-[#D4AF37]"
                  : "border-transparent text-zinc-400 hover:text-white"
              }`}
            >
              Keynote Lineup
            </button>
            <button
              onClick={() => setActiveTab("agenda")}
              className={`pb-2.5 px-3 font-semibold border-b-2 transition-all cursor-pointer ${
                activeTab === "agenda"
                  ? "border-[#D4AF37] text-[#D4AF37]"
                  : "border-transparent text-zinc-400 hover:text-white"
              }`}
            >
              Summit Schedule
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {activeTab === "tiers" && (
              <>
                {/* Tour Status Alert */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-[#D4AF37]/15 to-transparent border border-[#D4AF37]/30">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#D4AF37] uppercase tracking-wider mb-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Priority Access: September 2027</span>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Priority waitlist members receive a 24-hour head start on seat selection before public release across Sydney, Melbourne, and Brisbane.
                  </p>
                  <div className="flex items-center gap-3 mt-3 text-[11px] text-zinc-400">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#D4AF37]" /> Sydney
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#D4AF37]" /> Melbourne
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#D4AF37]" /> Brisbane
                    </span>
                  </div>
                </div>

                {/* Tier 1: Diamond (Ultra VIP) */}
                <div className="relative rounded-2xl bg-gradient-to-b from-[#1c170d] to-[#121215] border border-[#D4AF37]/45 p-4 shadow-xl">
                  <div className="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-full bg-[#D4AF37] text-black text-[10px] font-black uppercase tracking-wider shadow">
                    Most Prestigious
                  </div>

                  <div className="flex items-center gap-2 mb-1.5">
                    <Crown className="w-4 h-4 text-[#D4AF37]" />
                    <h4 className="text-sm font-bold text-white tracking-wide font-cinzel">
                      Diamond Tier (Ultra-VIP)
                    </h4>
                  </div>
                  <p className="text-xs text-zinc-400 mb-3">
                    Ultimate executive immersion with keynote speakers, founders, and private dinner.
                  </p>

                  <ul className="space-y-1.5 text-xs text-zinc-300 mb-4">
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span><strong>Front-of-house premium seating</strong> (Rows 1–3 arena floor)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span><strong>Private Diamond Lounge</strong> with luxury all-day catering</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span><strong>Exclusive Private Dinner Invitation</strong> with summit speakers</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span><strong>6 Months Limitless X Coaching</strong> business execution access</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>Lifetime Fortuna One Mastermind Community entry</span>
                    </li>
                  </ul>

                  <button
                    onClick={() => {
                      onSelectTier("Diamond");
                      onClose();
                    }}
                    className="w-full gold-gradient-btn text-black font-semibold text-xs py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Reserve Diamond Priority Waitlist</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Tier 2: VIP */}
                <div className="rounded-2xl bg-[#15151a] border border-zinc-700/60 p-4 hover:border-[#D4AF37]/50 transition-colors">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <h4 className="text-sm font-bold text-white tracking-wide font-cinzel">
                      VIP Experience Tier
                    </h4>
                  </div>
                  <p className="text-xs text-zinc-400 mb-3">
                    Elevated comfort, fast-track access, and priority arena views.
                  </p>

                  <ul className="space-y-1.5 text-xs text-zinc-300 mb-4">
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span><strong>Priority Arena Seating</strong> close to the main stage</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span><strong>Dedicated Fast-Track VIP Check-in Lane</strong></span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span><strong>Exclusive VIP Lounge Access</strong> during breaks</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>Extended trial access to Limitless X execution webinars</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>Lifetime Fortuna One Community Membership</span>
                    </li>
                  </ul>

                  <button
                    onClick={() => {
                      onSelectTier("VIP");
                      onClose();
                    }}
                    className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 border border-zinc-600 transition-colors cursor-pointer"
                  >
                    <span>Reserve VIP Priority Waitlist</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Tier 3: Inner Circle */}
                <div className="rounded-2xl bg-[#15151a] border border-zinc-800 p-4">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Users className="w-4 h-4 text-purple-400" />
                    <h4 className="text-sm font-bold text-white tracking-wide font-cinzel">
                      Inner Circle Mastermind
                    </h4>
                  </div>
                  <p className="text-xs text-zinc-400 mb-2">
                    Application-only private cohort with direct founder and institutional investor deals.
                  </p>
                  <button
                    onClick={() => {
                      onSelectTier("Inner Circle");
                      onClose();
                    }}
                    className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold text-xs py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 border border-zinc-700 cursor-pointer"
                  >
                    <span>Apply for Inner Circle</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </>
            )}

            {activeTab === "speakers" && (
              <div className="space-y-3.5">
                {FORTUNA_SPEAKERS.map((sp, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#15151a] border border-zinc-800">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-white">{sp.name}</h4>
                        <span className="text-[11px] text-[#D4AF37] font-medium">{sp.role}</span>
                      </div>
                      <span className="p-1.5 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37]">
                        <UserCheck className="w-4 h-4" />
                      </span>
                    </div>
                    <div className="mt-2 text-xs font-semibold text-zinc-300">
                      Topic: &quot;{sp.topic}&quot;
                    </div>
                    <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                      {sp.bio}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "agenda" && (
              <div className="space-y-3">
                {FORTUNA_SCHEDULE.map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-[#15151a] border border-zinc-800 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-[#D4AF37] font-mono">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {item.time}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
                        {item.tierAccess}
                      </span>
                    </div>
                    <h5 className="text-xs font-bold text-white">{item.title}</h5>
                    <div className="text-[11px] text-zinc-300 font-medium">Presenter: {item.speaker}</div>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
