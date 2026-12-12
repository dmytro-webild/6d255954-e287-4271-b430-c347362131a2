import HowTrainingIsBuilt from "@/components/sections/features/HowTrainingIsBuilt";
import MyVision from "@/components/sections/features/MyVision";
import { Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function HowItWorksPage() {
  const onboardingSteps = [
    {
      step: "01",
      title: "Submit Application",
      description:
        "Complete the 3-step private application detailing your goals, available equipment, schedule, and location.",
    },
    {
      step: "02",
      title: "Alignment Audit",
      description:
        "Review of your intake form to confirm schedule compatibility, equipment feasibility, and target alignment.",
    },
    {
      step: "03",
      title: "Program Calibration",
      description:
        "Your initial multi-week protocol is constructed around your exact days and gear, with clear tracking guidelines.",
    },
    {
      step: "04",
      title: "Live Execution & Adjustment",
      description:
        "Training begins. Every session is audited, reps and loads are recorded, and your plan evolves systematically.",
    },
  ];

  return (
    <div className="pt-24 pb-16 space-y-20 bg-[#0D0C0B] text-[#F4EFE6]">
      {/* Page Header */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="w-[var(--container)] mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D6AA58]/40 bg-[#D6AA58]/10 text-[#D6AA58] text-xs font-mono uppercase tracking-widest font-bold">
            THE SYSTEM & FLOW
          </div>
          <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight text-[#F4EFE6] max-w-4xl">
            How It Works
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed font-sans">
            From initial assessment to continuous workload adjustments. A transparent, high-accountability framework built for physical results.
          </p>
        </div>
      </section>

      {/* Interactive My Vision Section */}
      <MyVision />

      {/* 4 Pillars & Dumbbell Case Study Section */}
      <HowTrainingIsBuilt />

      {/* Onboarding Flow Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-[#121110] border-t border-[#F4EFE6]/10">
        <div className="w-[var(--container)] mx-auto space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#D6AA58] font-bold">
              CLIENT ONBOARDING WORKFLOW
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl font-normal text-[#F4EFE6]">
              What Happens After You Apply
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {onboardingSteps.map((s) => (
              <div
                key={s.step}
                className="p-8 rounded-2xl bg-[#161412] border border-[#F4EFE6]/15 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <span className="font-mono text-xs font-bold text-[#D6AA58] px-3 py-1 rounded-full bg-[#D6AA58]/15 inline-block">
                    STEP {s.step}
                  </span>
                  <h3 className="font-[family-name:var(--font-heading)] text-2xl font-normal text-[#F4EFE6]">
                    {s.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {s.description}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#D6AA58] pt-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verified Standard</span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-8 text-center">
            <Link
              to="/apply"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#D6AA58] text-[#0D0C0B] font-mono font-extrabold text-xs tracking-widest uppercase hover:bg-[#e2b968] transition-all shadow-lg"
            >
              <span>APPLY FOR COACHING</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}