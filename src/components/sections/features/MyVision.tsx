import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { Target, CalendarCheck, CheckCircle2, Award, ShieldCheck, EyeOff, Sparkles } from "lucide-react";

interface GoalData {
  id: string;
  name: string;
  example: string;
  milestone: string;
  thisWeek: string;
  focusTag: string;
  impactMetric: string;
}

const GOALS: GoalData[] = [
  {
    id: "lose-weight",
    name: "Lose Weight",
    example: "Feel more comfortable in my clothes and build sustainable energy.",
    milestone: "Build a consistent training routine over 4 consecutive weeks.",
    thisWeek: "Complete two coached sessions and schedule three 30-minute walks.",
    focusTag: "CONSISTENCY & NUTRITIONAL CONTROL",
    impactMetric: "Consistency Benchmark: 100% weekly workout completion",
  },
  {
    id: "get-stronger",
    name: "Get Stronger",
    example: "Increase main compound lifts while staying completely injury-free.",
    milestone: "Add 15% load capacity across primary movements in 6 weeks.",
    thisWeek: "Complete three strength sessions & log top-set working weights.",
    focusTag: "PROGRESSIVE OVERLOAD",
    impactMetric: "+15% compound lift baseline capacity",
  },
  {
    id: "get-leaner",
    name: "Get Leaner & More Defined",
    example: "Achieve crisp muscle definition and trim overall body composition.",
    milestone: "Maintain caloric precision and structured resistance training for 8 weeks.",
    thisWeek: "Execute three coached workouts and log daily hydration.",
    focusTag: "BODY RECOMPOSITION",
    impactMetric: "Visible abdominal & shoulder definition",
  },
  {
    id: "build-endurance",
    name: "Build Endurance",
    example: "Sustain high-output work capacity across demanding days and workouts.",
    milestone: "Expand aerobic threshold and recovery capacity over 4 weeks.",
    thisWeek: "Complete two strength-endurance sessions & two zone-2 cardio sessions.",
    focusTag: "CARDIOVASCULAR & STAMINA",
    impactMetric: "+25% fatigue resistance threshold",
  },
  {
    id: "build-muscle",
    name: "Build Muscle",
    example: "Add functional, lean muscular volume to shoulders, chest, and legs.",
    milestone: "Hit progressive hypertrophy overload benchmarks over 6 weeks.",
    thisWeek: "Execute four targeted workouts with strict eccentric tempo.",
    focusTag: "HYPERTROPHY & DENSITY",
    impactMetric: "+3 to +5 lbs lean muscular mass",
  },
];

export default function MyVision() {
  const reduce = useReducedMotion();
  const [activeGoalIndex, setActiveGoalIndex] = useState(0);

  const activeGoal = GOALS[activeGoalIndex];

  return (
    <section id="vision-section" className="relative py-[var(--section-space)] text-foreground bg-background">
      <div className="w-[var(--container)] mx-auto space-y-12">
        {/* Philosophy Intro */}
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D6AA58] font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D6AA58]" />
                <span>THE PHILOSOPHY</span>
              </p>
              <JetexTitle heavy="My Vision: Pure Focus." serif="Dedicated 1:1 Coaching." />
            </div>
            <p className="max-w-md text-sm sm:text-base text-muted-foreground leading-relaxed">
              BUILT BY CHOICE requires no theatrics. Intelligent assessment, relentless execution, and absolute privacy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-[var(--gap)] pt-2">
            <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.1} className="rounded-[var(--radius-card)]">
              <div className="p-6 kit-card border border-border space-y-3 h-full">
                <div className="flex items-center gap-2 text-[#D6AA58] font-mono text-xs uppercase font-bold">
                  <EyeOff className="w-4 h-4" />
                  <span>Direct 1:1 Focus</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  No influencer theatrics. 100% focus on your programming and live form checks.
                </p>
              </div>
            </ColorBlockReveal>

            <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.2} className="rounded-[var(--radius-card)]">
              <div className="p-6 kit-card border border-border space-y-3 h-full">
                <div className="flex items-center gap-2 text-[#D6AA58] font-mono text-xs uppercase font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Complete Privacy</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Designed for high-performing executives and athletes who demand private accountability.
                </p>
              </div>
            </ColorBlockReveal>

            <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.3} className="rounded-[var(--radius-card)]">
              <div className="p-6 kit-card border border-border space-y-3 h-full">
                <div className="flex items-center gap-2 text-[#D6AA58] font-mono text-xs uppercase font-bold">
                  <Award className="w-4 h-4" />
                  <span>Capped Client Roster</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Roster strictly limited to ensure every client receives direct live attention.
                </p>
              </div>
            </ColorBlockReveal>
          </div>
        </div>

        {/* Goal Roadmap Simulator Box */}
        <div className="kit-card p-6 sm:p-10 border border-[#D6AA58]/30 space-y-8 bg-card">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D6AA58]/15 border border-[#D6AA58]/30 text-[#D6AA58] font-mono text-xs uppercase tracking-widest font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>INTERACTIVE GOAL ROADMAP</span>
            </div>
            <JetexTitle heavy="See your goal." serif="Know what to do this week." align="center" />
            <p className="text-sm sm:text-base text-muted-foreground">
              Select your target focus below to view a 3-part sample blueprint.
            </p>
          </div>

          {/* Goal Selectors (Tabs with Gold Active State) */}
          <div
            role="tablist"
            aria-label="Target training goals"
            className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 max-w-4xl mx-auto"
          >
            {GOALS.map((goal, idx) => {
              const isSelected = activeGoalIndex === idx;
              return (
                <button
                  key={goal.id}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveGoalIndex(idx)}
                  className={`px-4 sm:px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider font-extrabold transition-all duration-200 min-h-[44px] cursor-pointer ${
                    isSelected
                      ? "bg-[#D6AA58] text-[#0D0C0B] shadow-lg scale-105"
                      : "bg-background text-foreground/80 hover:text-[#D6AA58] border border-border hover:border-[#D6AA58]/50"
                  }`}
                >
                  {goal.name}
                </button>
              );
            })}
          </div>

          {/* 3-Part Goal Card */}
          <div className="max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGoal.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: reduce ? 0.1 : 0.25 }}
                className="kit-card bg-background border border-[#D6AA58]/40 p-6 sm:p-8 space-y-6"
              >
                {/* 1. Goal Objective */}
                <div className="space-y-2 border-b border-border pb-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-widest text-[#D6AA58] font-bold">
                      1. THE GOAL
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {activeGoal.focusTag}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-accent)] font-normal italic text-xl sm:text-2xl text-foreground">
                    "{activeGoal.example}"
                  </h3>
                </div>

                {/* 2 & 3: Milestone & This Week */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* 2. Milestone */}
                  <div className="p-4 rounded-[var(--radius-card)] border border-border bg-card space-y-2">
                    <div className="flex items-center gap-2 text-[#D6AA58] font-mono text-xs uppercase font-bold">
                      <Target className="w-4 h-4 shrink-0" />
                      <span>2. THE MILESTONE</span>
                    </div>
                    <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                      {activeGoal.milestone}
                    </p>
                  </div>

                  {/* 3. This Week's Action */}
                  <div className="p-4 rounded-[var(--radius-card)] border border-[#D6AA58]/30 bg-[#D6AA58]/10 space-y-2">
                    <div className="flex items-center gap-2 text-[#D6AA58] font-mono text-xs uppercase font-bold">
                      <CalendarCheck className="w-4 h-4 shrink-0" />
                      <span>3. THIS WEEK’S ACTION</span>
                    </div>
                    <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                      {activeGoal.thisWeek}
                    </p>
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-[#D6AA58]" />
                    <span>{activeGoal.impactMetric}</span>
                  </div>

                  <Link
                    to={`/apply?goal=${encodeURIComponent(activeGoal.name)}`}
                    className="btn-primary w-full sm:w-auto min-w-[14rem] inline-flex items-center justify-between"
                  >
                    <span>START WITH THIS GOAL</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 12 12"
                      fill="none"
                      className="size-3 shrink-0 ml-2"
                    >
                      <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}