import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { Target, Calendar, Activity, Sliders, CheckCircle2 } from "lucide-react";

export default function HowTrainingIsBuilt() {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const pillars = [
    {
      num: "01",
      title: "Assess",
      icon: Target,
      sentence: "We evaluate your movement, schedule, equipment, and goals.",
    },
    {
      num: "02",
      title: "Program",
      icon: Calendar,
      sentence: "We build your custom training plan tailored specifically to your life.",
    },
    {
      num: "03",
      title: "Coach",
      icon: Activity,
      sentence: "We guide your form, intensity, and execution in live 1:1 sessions.",
    },
    {
      num: "04",
      title: "Adjust",
      icon: Sliders,
      sentence: "We refine your workload each week based on real performance data.",
    },
  ];

  return (
    <section id="how-built-section" className="relative py-[var(--section-space)] text-foreground bg-background">
      <div className="w-[var(--container)] mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D6AA58] font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D6AA58]" />
              <span>METHODOLOGY</span>
            </p>
            <JetexTitle heavy="How Your Training" serif="Is Built" />
          </div>
          <p className="max-w-md text-sm sm:text-base text-muted-foreground leading-relaxed">
            Built from scratch around your real life, your equipment, and your physical target. Zero templated workouts.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[var(--gap)]">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <ColorBlockReveal
                key={p.num}
                flow
                direction="right"
                colorClassName="bg-current"
                delay={i * 0.1}
                className="h-full rounded-[var(--radius-card)]"
                contentClassName="kit-card p-6 border border-border flex flex-col justify-between space-y-6 h-full"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#D6AA58]">
                    {p.num} / 04
                  </span>
                  <Icon className="w-5 h-5 text-[#D6AA58]" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-[family-name:var(--font-heading)] text-2xl font-extrabold text-foreground uppercase tracking-tight">
                    {p.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {p.sentence}
                  </p>
                </div>
              </ColorBlockReveal>
            );
          })}
        </div>

        {/* Sample Plan Card */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: kit.slow, ease: kit.ease }}
          className="kit-card p-6 sm:p-8 border border-border space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
            <div className="space-y-1">
              <span className="font-mono text-xs uppercase tracking-widest text-[#D6AA58] font-bold">
                SAMPLE PLAN ARCHITECTURE
              </span>
              <h3 className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl font-extrabold text-foreground uppercase">
                Sample Plan: Getting Stronger with Dumbbells at Home
              </h3>
            </div>
            <div className="px-3 py-1 rounded-full font-mono text-xs text-[#D6AA58] bg-[#D6AA58]/10 border border-[#D6AA58]/30 w-fit shrink-0">
              2 Days / Week
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-[var(--radius-card)] border border-border space-y-2 bg-background/50">
              <div className="flex items-center gap-2 text-[#D6AA58] font-mono text-xs uppercase font-bold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>1. Initial Structure</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                2 full-body sessions engineered for dumbbell home efficiency.
              </p>
            </div>

            <div className="p-4 rounded-[var(--radius-card)] border border-border space-y-2 bg-background/50">
              <div className="flex items-center gap-2 text-[#D6AA58] font-mono text-xs uppercase font-bold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>2. Execution Tracking</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Log reps, movement control, and working load for every set.
              </p>
            </div>

            <div className="p-4 rounded-[var(--radius-card)] border border-border space-y-2 bg-background/50">
              <div className="flex items-center gap-2 text-[#D6AA58] font-mono text-xs uppercase font-bold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>3. Weekly Adjustment</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Coach refines load, volume, and exercise variations each week.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}