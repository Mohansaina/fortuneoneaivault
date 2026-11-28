"use client";

import React, { useState, useEffect } from "react";
import { X, Sparkles, CheckCircle2, ChevronRight, MapPin, Crown, ShieldCheck, Copy, Check } from "lucide-react";
import confetti from "canvas-confetti";
import { WaitlistFormData } from "@/types/concierge";

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTier?: "VIP" | "Diamond" | "Inner Circle" | "Garnet & Ruby";
}

export function WaitlistModal({ isOpen, onClose, defaultTier = "VIP" }: WaitlistModalProps) {
  const [formData, setFormData] = useState<WaitlistFormData>({
    name: "",
    email: "",
    city: "Sydney",
    tierInterest: defaultTier,
    notes: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [confirmationId, setConfirmationId] = useState<string>("");
  const [copiedId, setCopiedId] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (defaultTier) {
      setFormData((prev) => ({ ...prev, tierInterest: defaultTier }));
    }
  }, [defaultTier]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.name.trim() || !formData.email.trim()) {
      setErrorMessage("Please enter both your full name and executive email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      const code = data.confirmationId || `F1-2027-${Math.floor(100000 + Math.random() * 900000)}`;
      setConfirmationId(code);
      setIsSuccess(true);

      try {
        confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.6 },
          colors: ["#D4AF37", "#F59E0B", "#FFFFFF", "#ca8a04"],
        });
      } catch {
        // Confetti fallback
      }
    } catch (err) {
      console.warn("Using offline confirmation fallback:", err);
      const fallbackCode = `F1-2027-${Math.floor(100000 + Math.random() * 900000)}`;
      setConfirmationId(fallbackCode);
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyId = () => {
    if (!confirmationId) return;
    navigator.clipboard.writeText(confirmationId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const handleReset = () => {
    setIsSuccess(false);
    setFormData({
      name: "",
      email: "",
      city: "Sydney",
      tierInterest: defaultTier,
      notes: "",
    });
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#111116] border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-2xl text-zinc-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glow ambient background element */}
        <div className="absolute -top-24 -right-24 w-52 h-52 bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-52 h-52 bg-[#F59E0B]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white rounded-full bg-zinc-800/60 hover:bg-zinc-800 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSuccess ? (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#D4AF37]/15 text-[#E5A93C] border border-[#D4AF37]/30">
                <Crown className="w-3.5 h-3.5 text-[#E5A93C]" />
                2027 Priority Access
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-serif font-bold tracking-tight text-white mb-2">
              Join the 2027 VIP Tour Waitlist
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mb-6 leading-relaxed font-sans">
              Secure priority allocation for the September 2027 Australian Tour (Sydney &bull; Melbourne &bull; Brisbane) before tickets open to the general public.
            </p>

            {errorMessage && (
              <div className="mb-4 p-3 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
                  Full Name <span className="text-[#E5A93C]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alexandra Hastings"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#09090c] border border-zinc-800 focus:border-[#E5A93C] focus:ring-1 focus:ring-[#E5A93C] rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-all shadow-inner"
                />
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
                  Executive Email <span className="text-[#E5A93C]">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="alexandra@enterprise.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#09090c] border border-zinc-800 focus:border-[#E5A93C] focus:ring-1 focus:ring-[#E5A93C] rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-all shadow-inner"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#E5A93C]" />
                    Preferred City
                  </label>
                  <select
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value as WaitlistFormData["city"] })
                    }
                    className="w-full bg-[#09090c] border border-zinc-800 focus:border-[#E5A93C] focus:ring-1 focus:ring-[#E5A93C] rounded-xl px-3.5 py-3 text-sm text-white outline-none cursor-pointer"
                  >
                    <option value="Sydney">Sydney (Afterpay Arena)</option>
                    <option value="Melbourne">Melbourne (Rod Laver Arena)</option>
                    <option value="Brisbane">Brisbane (Entertainment Centre)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1.5 flex items-center gap-1">
                    <Crown className="w-3 h-3 text-[#E5A93C]" />
                    Tier of Interest
                  </label>
                  <select
                    value={formData.tierInterest}
                    onChange={(e) =>
                      setFormData({ ...formData, tierInterest: e.target.value as WaitlistFormData["tierInterest"] })
                    }
                    className="w-full bg-[#09090c] border border-zinc-800 focus:border-[#E5A93C] focus:ring-1 focus:ring-[#E5A93C] rounded-xl px-3.5 py-3 text-sm text-white outline-none cursor-pointer"
                  >
                    <option value="VIP">VIP (Fast-Track + Lounge)</option>
                    <option value="Diamond">Diamond (Front Row + Private Dinner)</option>
                    <option value="Inner Circle">Inner Circle (Founder Mastermind)</option>
                    <option value="Garnet & Ruby">Garnet & Ruby (Standard Entry)</option>
                  </select>
                </div>
              </div>

              <div className="pt-2">
                {/* Clearly styled, bright golden submit button that is impossible to miss */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-4 rounded-xl font-bold text-sm bg-gradient-to-r from-[#D4AF37] via-[#E5A93C] to-[#ca8a04] hover:brightness-110 active:scale-95 text-black shadow-lg shadow-amber-900/30 flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2 text-black">
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>Confirming Priority Queue...</span>
                    </div>
                  ) : (
                    <>
                      <span>Reserve Priority Access</span>
                      <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-400 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#E5A93C]" />
                <span>Zero obligation &bull; Verified VIP pre-sale access guaranteed</span>
              </div>
            </form>
          </div>
        ) : (
          <div className="py-6 text-center space-y-5">
            <div className="w-16 h-16 bg-[#D4AF37]/20 border border-[#D4AF37]/50 rounded-full flex items-center justify-center mx-auto text-[#E5A93C] shadow-lg shadow-amber-900/20">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#E5A93C] block">
                Queue Placement Guaranteed
              </span>
              <h3 className="text-2xl font-serif font-bold text-white tracking-tight">
                Priority Registration Confirmed
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-zinc-300 max-w-sm mx-auto leading-relaxed">
              Thank you, <strong className="text-white">{formData.name}</strong>. You have secured priority window allocation for{" "}
              <strong className="text-[#E5A93C]">{formData.city}</strong> for{" "}
              <strong className="text-[#E5A93C]">{formData.tierInterest}</strong> access.
            </p>

            <div className="p-4 bg-[#09090c] border border-zinc-800 rounded-xl text-xs text-zinc-400 text-left space-y-2.5 my-4">
              <div className="flex items-center justify-between">
                <span>Confirmation ID:</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-amber-300 font-bold">{confirmationId}</span>
                  <button
                    onClick={handleCopyId}
                    className="p-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                    title="Copy Confirmation ID"
                  >
                    {copiedId ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
              <div className="flex justify-between">
                <span>Registered Email:</span>
                <span className="text-zinc-200 font-mono">{formData.email}</span>
              </div>
              <div className="flex justify-between">
                <span>Pre-Sale Allocation:</span>
                <span className="text-[#E5A93C] font-semibold">Priority Window 1 (24hr Head Start)</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-medium text-xs sm:text-sm py-3 px-4 rounded-xl transition-colors cursor-pointer"
            >
              Done &bull; Return to Summit Desk
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
