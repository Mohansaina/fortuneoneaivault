"use client";

import React, { useState } from "react";
import { LifeBuoy, ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { EscalationFormData } from "@/types/concierge";

interface EscalationCardProps {
  initialSummary?: string;
}

export function EscalationCard({ initialSummary = "" }: EscalationCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState<EscalationFormData>({
    fullName: "",
    email: "",
    phone: "",
    issueCategory: initialSummary.toLowerCase().includes("companion") || initialSummary.toLowerCase().includes("accessible")
      ? "Accessibility & Companion"
      : "Ticketing & ACL Refund",
    questionSummary: initialSummary,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 800);
  };

  return (
    <div className="my-3 rounded-xl border border-red-950/40 bg-gradient-to-br from-[#181113] via-[#121215] to-[#121215] p-4 text-zinc-100 shadow-lg">
      <div className="flex items-start gap-3">
        <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 shrink-0">
          <LifeBuoy className="w-5 h-5" />
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold tracking-wider uppercase text-red-400 bg-red-950/50 px-2 py-0.5 rounded border border-red-800/30">
              Executive Escalation
            </span>
            <span className="text-xs text-zinc-500">• Direct Desk</span>
          </div>

          <h4 className="text-sm font-semibold text-white mt-1">
            Need Dedicated Human Support?
          </h4>
          <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
            Our Senior Delegate Experience team handles refund inquiries under Australian Consumer Law, Companion Cards, and special medical accommodations.
          </p>

          {!isOpen && !isSuccess && (
            <button
              onClick={() => setIsOpen(true)}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-zinc-800 hover:bg-zinc-700 hover:text-[#D4AF37] px-3.5 py-2 rounded-lg border border-zinc-700 transition-all cursor-pointer"
            >
              <span>Escalate to Fortuna Support</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          {isOpen && !isSuccess && (
            <form onSubmit={handleSubmit} className="mt-4 space-y-3 pt-3 border-t border-zinc-800 animate-in fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-zinc-400 uppercase tracking-wider mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-[#09090B] border border-zinc-800 focus:border-red-500 focus:ring-1 focus:ring-red-500 rounded-lg px-3 py-2 text-xs text-white placeholder-zinc-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-zinc-400 uppercase tracking-wider mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="attendee@domain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#09090B] border border-zinc-800 focus:border-red-500 focus:ring-1 focus:ring-red-500 rounded-lg px-3 py-2 text-xs text-white placeholder-zinc-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-zinc-400 uppercase tracking-wider mb-1">
                  Issue Classification
                </label>
                <select
                  value={formData.issueCategory}
                  onChange={(e) =>
                    setFormData({ ...formData, issueCategory: e.target.value as EscalationFormData["issueCategory"] })
                  }
                  className="w-full bg-[#09090B] border border-zinc-800 focus:border-red-500 rounded-lg px-2.5 py-2 text-xs text-white outline-none cursor-pointer"
                >
                  <option value="Ticketing & ACL Refund">Ticketing & ACL Inquiries</option>
                  <option value="Accessibility & Companion">Accessibility & Companion Card Booking</option>
                  <option value="VIP Accommodations">VIP Accommodations & Special Dietary</option>
                  <option value="Medical Exception">Medical & Bag Security Exceptions</option>
                  <option value="Other">Other Escalation</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-zinc-400 uppercase tracking-wider mb-1">
                  Details for Senior Desk *
                </label>
                <textarea
                  required
                  rows={2}
                  placeholder="Provide your order # or specific seating / card details..."
                  value={formData.questionSummary}
                  onChange={(e) => setFormData({ ...formData, questionSummary: e.target.value })}
                  className="w-full bg-[#09090B] border border-zinc-800 focus:border-red-500 focus:ring-1 focus:ring-red-500 rounded-lg p-2.5 text-xs text-white placeholder-zinc-500 outline-none resize-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-red-600 hover:bg-red-500 text-white font-semibold text-xs py-2 px-3 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  {isSubmitting ? (
                    <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Dispatch Priority Ticket</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-2 text-xs text-zinc-400 hover:text-white rounded-lg bg-zinc-900 hover:bg-zinc-800"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {isSuccess && (
            <div className="mt-3 p-3 bg-red-950/30 border border-red-900/40 rounded-lg text-xs space-y-1.5 text-zinc-300 animate-in fade-in">
              <div className="flex items-center gap-2 text-emerald-400 font-medium">
                <CheckCircle2 className="w-4 h-4" />
                <span>Ticket Dispatched to support@fortunaone.com.au</span>
              </div>
              <p className="text-[11px] text-zinc-400">
                Ticket reference <strong className="text-white font-mono">#FO-{Math.floor(10000 + Math.random() * 90000)}</strong>. A senior support representative will reply directly to <strong className="text-white">{formData.email}</strong> within 4 business hours.
              </p>
            </div>
          )}

          <div className="mt-2 text-[11px] text-zinc-500 flex items-center gap-1">
            <ShieldAlert className="w-3 h-3 text-zinc-400" />
            <span>Direct desk: support@fortunaone.com.au</span>
          </div>
        </div>
      </div>
    </div>
  );
}
