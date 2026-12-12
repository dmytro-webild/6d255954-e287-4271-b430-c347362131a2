import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { Target, Calendar, Activity, Sliders, CheckCircle2 } from "lucide-react";

export default function HowTrainingIsBuilt() {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const pillars = [
    {
      num: "01",
      title: "Assess",
      icon: Target,
      description:
        "Comprehensive evaluation of your current capacity, schedule constraints, movement history, and exact equipment setup.",
    },
    {
      num: "02",
      title: "Program",
      icon: Calendar,
      description:
        "Customized, zero-fluff training protocols built specifically for your available days, equipment, and targeted outcomes.",
    },
    {
      num: "03",
      title: "Coach",
      icon: Activity,
      description:
        "Direct 1:1 live guidance, technical movement audits, tempo enforcement, and immediate feedback during every rep.",
    },
    {
      num: "04",
      title: "Adjust",
      icon: Sliders,
      description:
        "Continuous feedback loop. Performance metrics drive systematic progression and intelligent workload adjustments.",
    },
  ];

  const titleWords = ["How", "Your", "Training", "Is", "Built"];

  return (
    <section id="how-built" className="relative py-[var(--section-space)] text-foreground">
      <div className="w-[var(--container)] mx-auto">
        <div className="kit-glass flex flex-col p-[1.375rem] lg:p-[clamp(2rem,3vw,3rem)]">
          {/* Section Mono Tag */}
          <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase text-[#244BE8]">
            <span className="size-2 rounded-full bg-[#244BE8]" />
            <span>METHODOLOGY</span>
          </div>

          {/* Title & Lead Description */}
          <div className="mt-6 flex flex-col gap-6 lg:mt-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2 aria-label="How Your Training Is Built" className="min-w-0 text-balance text-[length:var(--text-h2)] leading-[1.05] tracking-[-0.045em] font-[family-name:var(--font-heading)] font-semibold">
              {titleWords.map((word, i) => (
                <div key={i} aria-hidden="true" className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom mr-[0.25em] last:mr-0">
                  <motion.div
                    initial={reduce ? false : { y: "110%" }}
                    whileInView={{ y: "0%" }}
                    viewport={{ once: true }}
                    transition={{ duration: kit.base, ease: kit.ease, delay: i * 0.04 }}
                    className="inline-block"
                  >
                    {word}
                  </motion.div>
                </div>
              ))}
            </h2>

            <p className="max-w-[28rem] shrink-0 text-balance text-[length:var(--text-body-lg)] leading-[1.4] text-muted-foreground">
              Every client protocol is built from scratch around your real life, your equipment, and your specific physical target. No templated workouts, no generic apps.
            </p>
          </div>

          {/* 4 Pillars Grid */}
          <ul className="mt-[clamp(2rem,3.5vw,3.5rem)] grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4 xl:grid-cols-4">
            {pillars.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.li
                  key={p.num}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: kit.slow, ease: kit.ease, delay: i * 0.08 }}
                  className={i === 0 ? "bg-accent text-accent-foreground p-[1.75rem] flex flex-col justify-between min-h-[17rem]" : "kit-card p-[1.75rem] flex flex-col justify-between min-h-[17rem]"}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[length:var(--text-label)] font-semibold uppercase opacity-90">
                      {p.num} / 04
                    </span>
                    <Icon className="w-5 h-5 opacity-80" />
                  </div>

                  <div className="flex flex-col gap-2.5 mt-8">
                    <h3 className="text-balance text-[length:var(--text-h3)] leading-[1.1] font-[family-name:var(--font-heading)] font-semibold">
                      {p.title}
                    </h3>
                    <p className="text-[length:var(--text-body)] leading-[1.5] opacity-85">
                      {p.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ul>

          {/* Concrete Sample Goal Architecture Panel */}
          <div className="mt-8 kit-card p-6 sm:p-10 border border-border/40 space-y-8 relative overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-border/40 pb-6">
              <div className="space-y-1">
                <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#244BE8] font-semibold">
                  REAL CLIENT PROGRAMMING ARCHITECTURE
                </span>
                <h3 className="text-[length:var(--text-h3)] font-semibold leading-tight font-[family-name:var(--font-heading)]">
                  Sample Goal: Getting Stronger with Dumbbells at Home
                </h3>
              </div>
              <div className="px-3 py-1 rounded font-mono text-[length:var(--text-label)] text-[#244BE8] bg-[#244BE8]/10 border border-[#244BE8]/30 w-fit">
                2 Days / Week Available
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2 p-5 kit-card border border-border/30">
                <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#244BE8]" />
                  <span>1. Initial Structure</span>
                </div>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                  Client has 2 available days. Starts with 2 full-body sessions engineered specifically for dumbbell home efficiency.
                </p>
              </div>

              <div className="space-y-2 p-5 kit-card border border-border/30">
                <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#244BE8]" />
                  <span>2. Execution Tracking</span>
                </div>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                  Client tracks exact completed reps, movement control/tempo, and working load for every set in real time.
                </p>
              </div>

              <div className="space-y-2 p-5 kit-card border border-border/30">
                <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#244BE8]" />
                  <span>3. Coach Adjustment</span>
                </div>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                  Coach uses tracking metrics to continuously adjust loads, modify volume, and advance exercise variations each week.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 font-mono text-[length:var(--text-label)] text-muted-foreground bg-[#244BE8]/10 border border-[#244BE8]/20 p-4">
              <span className="w-2 h-2 rounded-full bg-[#244BE8] shrink-0" />
              <span>
                Result: Predictable progressive overload, zero wasted time, and maximum adaptation using only home dumbbells.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
