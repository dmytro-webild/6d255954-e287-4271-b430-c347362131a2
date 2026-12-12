import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useSiteForm } from "@/components/kit/submitForm";
import { Check, Send, CheckCircle2, AlertCircle, ShieldCheck, Video, MapPin, Plane } from "lucide-react";

export default function ApplyPage() {
  const [searchParams] = useSearchParams();
  const form = useSiteForm();

  const selectedPackageParam = searchParams.get("package") || "virtual";
  const [selectedPackage, setSelectedPackage] = useState(selectedPackageParam);

  useEffect(() => {
    if (searchParams.get("package")) {
      setSelectedPackage(searchParams.get("package")!);
    }
  }, [searchParams]);

  const packages = [
    {
      id: "virtual",
      name: "Live Virtual 1:1",
      price: "$560",
      period: "per four weeks",
      icon: Video,
      summary: "Eight live 45-minute sessions, workouts built around client equipment & goals, weekly check-in.",
    },
    {
      id: "in-person",
      name: "Traveling In-Person 1:1",
      price: "From $125",
      period: "per 60-minute session",
      icon: MapPin,
      summary: "In-person 1:1 sessions in cities with confirmed availability.",
    },
    {
      id: "travel",
      name: "Dedicated Travel",
      price: "From $750",
      period: "plus travel expenses",
      icon: Plane,
      summary: "Dedicated travel coaching. Confirm dates, scope, and total before payment.",
    },
  ];

  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="w-[var(--container)] mx-auto max-w-4xl space-y-4 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#244BE8]/40 bg-[#244BE8]/10 text-[#244BE8] text-xs font-mono uppercase tracking-widest font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>CONFIDENTIAL CLIENT INTAKE</span>
        </div>
        <h1 className="font-heading text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground">
          Apply for Private Coaching
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Private coaching, by application. Please select your target training model and complete the intake details below.
        </p>
      </div>

      <div className="w-[var(--container)] mx-auto max-w-4xl space-y-10">
        {/* Step 1: Package Selection Cards */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-border/40 pb-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#244BE8] font-bold">
              STEP 1: SELECT TRAINING PACKAGE
            </span>
            <span className="text-xs font-mono text-muted-foreground">
              Transparent USD Pricing
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {packages.map((pkg) => {
              const Icon = pkg.icon;
              const isSelected = selectedPackage === pkg.id;
              return (
                <div
                  key={pkg.id}
                  onClick={() => setSelectedPackage(pkg.id)}
                  className={`p-6 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between space-y-4 ${
                    isSelected
                      ? "bg-gradient-to-b from-[#1a2138] to-card border-2 border-[#244BE8] shadow-lg shadow-[#244BE8]/20"
                      : "bg-card border-border/50 hover:border-[#244BE8]/40"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="p-2 rounded-lg bg-[#244BE8]/15 text-[#244BE8]">
                        <Icon className="w-5 h-5" />
                      </div>
                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-[#244BE8] text-white flex items-center justify-center">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-base text-foreground">
                        {pkg.name}
                      </h3>
                      <div className="mt-1 font-heading text-xl font-extrabold text-[#244BE8]">
                        {pkg.price}{" "}
                        <span className="text-[10px] font-mono text-muted-foreground uppercase font-normal">
                          {pkg.period}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {pkg.summary}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 2: Application Intake Form */}
        <div className="p-8 sm:p-12 rounded-3xl bg-card border border-[#244BE8]/30 shadow-2xl relative isolate">
          {form.sent ? (
            <div className="py-12 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#244BE8]/20 border border-[#244BE8] text-[#244BE8] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="font-heading text-3xl font-bold text-foreground">
                Application Submitted Successfully
              </h2>
              <p className="text-base text-muted-foreground max-w-md mx-auto leading-relaxed">
                Thank you for applying. Your intake details have been received. We review all applications within 24 hours and will reach out via your preferred contact method.
              </p>
            </div>
          ) : (
            <form onSubmit={form.onSubmit} className="space-y-6">
              {form.honeypot}
              <input type="hidden" name="selected_package" value={selectedPackage} />

              <div className="flex items-center justify-between border-b border-border/40 pb-3">
                <span className="text-xs font-mono uppercase tracking-widest text-[#244BE8] font-bold">
                  STEP 2: CLIENT PROFILE & GOALS
                </span>
                <span className="text-xs font-mono text-muted-foreground">
                  Confidential
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                    First Name / Initials *
                  </label>
                  <input
                    type="text"
                    name="client_name"
                    required
                    placeholder="e.g. M. K. or Marcus"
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
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                    Location (City & Country) *
                  </label>
                  <input
                    type="text"
                    name="location"
                    required
                    placeholder="e.g. London, UK or New York, US"
                    className="w-full px-4 py-3.5 rounded-xl bg-background border border-border text-foreground text-sm focus:border-[#244BE8] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                    Available Days Per Week *
                  </label>
                  <select
                    name="weekly_days"
                    className="w-full px-4 py-3.5 rounded-xl bg-background border border-border text-foreground text-sm focus:border-[#244BE8] focus:outline-none transition-colors"
                  >
                    <option value="2">2 Days / Week</option>
                    <option value="3">3 Days / Week</option>
                    <option value="4">4 Days / Week</option>
                    <option value="5+">5+ Days / Week</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                  Primary Physical Goal *
                </label>
                <input
                  type="text"
                  name="primary_goal"
                  required
                  placeholder="e.g. Home dumbbell strength, body composition, athletic performance"
                  className="w-full px-4 py-3.5 rounded-xl bg-background border border-border text-foreground text-sm focus:border-[#244BE8] focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                  Available Equipment Setup
                </label>
                <textarea
                  name="equipment_setup"
                  rows={3}
                  placeholder="e.g. 2 pairs of dumbbells at home (25lb & 45lb), bench, resistance bands..."
                  className="w-full px-4 py-3.5 rounded-xl bg-background border border-border text-foreground text-sm focus:border-[#244BE8] focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                  Target Start Window & Additional Notes
                </label>
                <textarea
                  name="notes"
                  rows={3}
                  placeholder="Mention target start date or specific travel requirements..."
                  className="w-full px-4 py-3.5 rounded-xl bg-background border border-border text-foreground text-sm focus:border-[#244BE8] focus:outline-none transition-colors"
                />
              </div>

              {form.failed && (
                <div className="flex items-center gap-2 text-xs font-mono text-red-400 bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Submission failed. Please check required fields and retry.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={form.sending}
                className="w-full py-4 rounded-full bg-[#244BE8] text-white font-medium text-base hover:bg-[#1f40cd] transition-all shadow-lg shadow-[#244BE8]/30 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{form.sending ? "Submitting Application..." : "Submit Private Application"}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
