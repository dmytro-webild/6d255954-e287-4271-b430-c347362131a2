import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import {
  ShieldCheck,
  EyeOff,
  Award,
  Sparkles,
  Target,
  CalendarCheck,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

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
    example: "Feel more comfortable in my clothes",
    milestone: "Build a consistent training routine over four weeks",
    thisWeek: "Complete two coached sessions and schedule three walks",
    focusTag: "CALORIC CONTROL & CONSISTENCY",
    impactMetric: "-2 to -4 lbs fat loss / month with muscle preservation",
  },
  {
    id: "get-stronger",
    name: "Get Stronger",
    example: "Increase main compound lifts while staying completely injury-free.",
    milestone: "Add 15% load capacity across primary movements in 6 weeks",
    thisWeek: "Complete three strength sessions & log top-set weights",
    focusTag: "PROGRESSIVE OVERLOAD",
    impactMetric: "+15% compound lift baseline capacity",
  },
  {
    id: "get-leaner",
    name: "Get Leaner & More Defined",
    example: "Achieve crisp muscle definition and trim overall body composition.",
    milestone: "Maintain caloric precision and resistance training for 8 weeks",
    thisWeek: "Execute three coached workouts and log daily hydration",
    focusTag: "BODY RECOMPOSITION",
    impactMetric: "Visible abdominal & shoulder definition",
  },
  {
    id: "build-endurance",
    name: "Build Endurance",
    example: "Sustain high-output work capacity across demanding days and workouts.",
    milestone: "Expand aerobic threshold and recovery capacity over 4 weeks",
    thisWeek: "Complete two strength-endurance sessions & two zone-2 cardio walks",
    focusTag: "CARDIOVASCULAR & STAMINA",
    impactMetric: "+25% fatigue resistance threshold",
  },
  {
    id: "build-muscle",
    name: "Build Muscle",
    example: "Add functional, lean muscular volume to shoulders, chest, and legs.",
    milestone: "Hit progressive hypertrophy overload benchmarks over 6 weeks",
    thisWeek: "Execute four targeted workouts with strict eccentric tempo",
    focusTag: "HYPERTROPHY & DENSITY",
    impactMetric: "+3 to +5 lbs lean muscular mass",
  },
];

export default function MyVision() {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [activeGoalIndex, setActiveGoalIndex] = useState(0);

  const activeGoal = GOALS[activeGoalIndex];

  const philosophyPoints = [
    {
      title: "Faceless & Unfiltered",
      icon: EyeOff,
      description:
        "No social media performative fluff, no fitness influencer theatrics. 100% of my focus goes into your programming and physical transformation.",
    },
    {
      title: "Absolute Discretion",
      icon: ShieldCheck,
      description:
        "Designed for high-performing executives, athletes, and individuals who demand private, quiet accountability.",
    },
    {
      title: "Coaching By Application",
      icon: Award,
      description:
        "Roster sizes are strictly capped to ensure every client receives direct live 1:1 attention and tailored feedback.",
    },
    {
      title: "Equipment Mastery Everywhere",
      icon: Sparkles,
      description:
        "Whether training with dumbbells at home, a hotel gym while traveling, or a private facility, your protocol delivers results.",
    },
  ];

  const titleWords = ["My", "Vision:", "Pure", "Focus.", "Zero", "Performative", "Fluff."];

  return (
    <section id="vision" className="relative py-[var(--section-space)] text-foreground">
      {/* 1. Philosophy & Faceless Brand Section */}
      <div className="w-[var(--container)] mx-auto mb-[clamp(2rem,3.5vw,3.5rem)]">
        <div className="kit-glass flex flex-col p-[1.375rem] lg:p-[clamp(2rem,3vw,3rem)]">
          <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase text-[#244BE8]">
            <span className="size-2 rounded-full bg-[#244BE8]" />
            <span>THE PHILOSOPHY</span>
          </div>

          <div className="mt-6 flex flex-col gap-6 lg:mt-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2 aria-label="My Vision: Pure Focus. Zero Performative Fluff." className="min-w-0 text-balance text-[length:var(--text-h2)] leading-[1.05] tracking-[-0.045em] font-[family-name:var(--font-heading)] font-semibold">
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
              BUILT BY CHOICE was founded on a simple premise: genuine physical transformation doesn’t require a celebrity face, a viral social media account, or dramatic gym videos. It requires intelligent assessment, relentless execution, and high accountability.
            </p>
          </div>

          <div className="mt-[clamp(2rem,3.5vw,3.5rem)] grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-stretch">
            <div className="lg:col-span-5 kit-card p-[1.75rem] flex flex-col justify-between border border-[#244BE8]/40 bg-[#244BE8]/5 space-y-4">
              <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#244BE8] font-semibold">
                CORE PRINCIPLE
              </span>
              <p className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] font-medium leading-snug text-foreground">
                "We do not train for the crowd. We train for who we are becoming when nobody is watching."
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
              {philosophyPoints.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="kit-card p-5 space-y-2 border border-border/40 hover:border-[#244BE8]/40 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-[#244BE8] shrink-0" />
                      <h3 className="font-[family-name:var(--font-heading)] font-semibold text-sm text-foreground">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Full-Width Cobalt Section: My Vision Goal Simulator */}
      <div className="w-full bg-[#244BE8] text-white py-[clamp(3rem,4vw,4.5rem)] px-4 sm:px-6 lg:px-8 relative shadow-2xl isolate">
        <div className="w-[var(--container)] mx-auto space-y-10 relative z-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 text-white font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-semibold backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>INTERACTIVE GOAL ROADMAP</span>
            </div>
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] font-semibold tracking-[-0.045em] text-white leading-[1.05]">
              See your goal. Know what to do this week.
            </h2>
            <p className="text-white/80 text-[length:var(--text-body)] max-w-xl mx-auto leading-relaxed">
              Select your physical focus below to preview a sample target, 4-6 week milestone, and immediate weekly action plan.
            </p>
          </div>

          {/* Goal Selectors (Tabs) */}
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
                  id={`tab-${goal.id}`}
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${goal.id}`}
                  tabIndex={0}
                  onClick={() => setActiveGoalIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight") {
                      setActiveGoalIndex((idx + 1) % GOALS.length);
                    } else if (e.key === "ArrowLeft") {
                      setActiveGoalIndex((idx - 1 + GOALS.length) % GOALS.length);
                    }
                  }}
                  className={`px-5 py-3 rounded-full font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-semibold transition-all duration-300 min-h-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isSelected
                      ? "bg-[#F6F3EC] text-[#244BE8] shadow-lg scale-105"
                      : "bg-white/10 text-white hover:bg-white/20 border border-white/20"
                  }`}
                >
                  {goal.name}
                </button>
              );
            })}
          </div>

          {/* Dimensional Goal Card */}
          <div className="max-w-3xl mx-auto perspective-1000">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGoal.id}
                id={`panel-${activeGoal.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${activeGoal.id}`}
                initial={
                  reduce
                    ? { opacity: 0 }
                    : { opacity: 0, rotateX: 8, scale: 0.98, y: 16 }
                }
                animate={
                  reduce
                    ? { opacity: 1 }
                    : { opacity: 1, rotateX: 0, scale: 1, y: 0 }
                }
                exit={
                  reduce
                    ? { opacity: 0 }
                    : { opacity: 0, rotateX: -8, scale: 0.98, y: -16 }
                }
                transition={{ duration: reduce ? 0.2 : 0.35, ease: "easeOut" }}
                className="kit-card bg-[#111318] border border-white/20 p-6 sm:p-8 lg:p-10 text-foreground relative overflow-hidden space-y-6"
              >
                {/* Top Accent Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/40 pb-5">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 bg-[#244BE8]/20 border border-[#244BE8]/40 font-mono text-[11px] uppercase tracking-widest text-[#244BE8] font-bold">
                      Sample goal card
                    </span>
                    <span className="text-xs font-mono text-muted-foreground hidden sm:inline-block">
                      {activeGoal.focusTag}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#244BE8] font-medium">
                    <TrendingUp className="w-4 h-4" />
                    <span>{activeGoal.impactMetric}</span>
                  </div>
                </div>

                {/* Main Content Grid */}
                <div className="space-y-6">
                  {/* Goal Header */}
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                      GOAL OBJECTIVE
                    </span>
                    <h3 className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl font-semibold text-foreground leading-snug">
                      "{activeGoal.example}"
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    {/* Milestone */}
                    <div className="p-5 kit-card border border-border/50 space-y-2">
                      <div className="flex items-center gap-2 text-[#244BE8] text-xs font-mono uppercase font-bold">
                        <Target className="w-4 h-4" />
                        <span>4-6 WEEK MILESTONE</span>
                      </div>
                      <p className="text-sm font-medium text-foreground leading-relaxed">
                        {activeGoal.milestone}
                      </p>
                    </div>

                    {/* Weekly Action */}
                    <div className="p-5 kit-card bg-[#244BE8]/10 border border-[#244BE8]/30 space-y-2">
                      <div className="flex items-center gap-2 text-[#244BE8] text-xs font-mono uppercase font-bold">
                        <CalendarCheck className="w-4 h-4" />
                        <span>THIS WEEK'S ACTION</span>
                      </div>
                      <p className="text-sm font-medium text-foreground leading-relaxed">
                        {activeGoal.thisWeek}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="pt-4 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-[#244BE8]" />
                    <span>Intake customized to your gear & schedule</span>
                  </div>

                  <Link
                    to={`/apply?goal=${encodeURIComponent(activeGoal.name)}`}
                    className="btn-primary group w-full sm:w-auto justify-between px-6 py-3.5"
                  >
                    <span className="btn-label">Start With This Goal</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 12 12"
                      fill="none"
                      className="size-3 shrink-0 transition-transform duration-[450ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-[2px] group-hover:translate-x-[2px]"
                    >
                      <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.2" />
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
