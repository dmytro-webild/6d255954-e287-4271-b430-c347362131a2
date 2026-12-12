import { useSiteForm } from "@/components/kit/submitForm";
import { Mail, ShieldCheck, Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactPage() {
  const form = useSiteForm();

  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="w-[var(--container)] mx-auto max-w-3xl space-y-10">
        <div className="space-y-4 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#244BE8]/40 bg-[#244BE8]/10 text-[#244BE8] text-xs font-mono uppercase tracking-widest font-semibold">
            <Mail className="w-3.5 h-3.5" />
            <span>CONFIDENTIAL INQUIRY</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-6xl font-extrabold text-foreground">
            Contact BUILT BY CHOICE
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            For travel inquiries, bespoke coaching arrangements, or client support. All messages are encrypted and handled directly by the coach.
          </p>
        </div>

        <div className="p-8 sm:p-12 rounded-3xl bg-card border border-[#244BE8]/30 shadow-2xl relative isolate">
          {form.sent ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#244BE8] mx-auto" />
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Message Received
              </h2>
              <p className="text-sm text-muted-foreground">
                Thank you for reaching out. Confidential response will be dispatched within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={form.onSubmit} className="space-y-6">
              {form.honeypot}

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                  Name / Initials *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your name or initials"
                  className="w-full px-4 py-3.5 rounded-xl bg-background border border-border text-foreground text-sm focus:border-[#244BE8] focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder=""
                  className="w-full px-4 py-3.5 rounded-xl bg-background border border-border text-foreground text-sm focus:border-[#244BE8] focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                  Inquiry Message *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="State your question or inquiry..."
                  className="w-full px-4 py-3.5 rounded-xl bg-background border border-border text-foreground text-sm focus:border-[#244BE8] focus:outline-none transition-colors"
                />
              </div>

              {form.failed && (
                <div className="flex items-center gap-2 text-xs font-mono text-red-400 bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Submission failed. Please check fields and retry.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={form.sending}
                className="w-full py-4 rounded-full bg-[#244BE8] text-white font-medium text-base hover:bg-[#1f40cd] transition-all shadow-lg shadow-[#244BE8]/30 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{form.sending ? "Sending Message..." : "Send Confidential Message"}</span>
              </button>
            </form>
          )}

          <div className="mt-8 pt-6 border-t border-border/40 flex items-center justify-between text-xs font-mono text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#244BE8]" />
              Strict Discretion Assured
            </span>
            <span>Response within 24h</span>
          </div>
        </div>
      </div>
    </div>
  );
}
