import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";
import { ShieldCheck, EyeOff, Award, Sparkles } from "lucide-react";

export default function MyVision() {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const visionPoints = [
    {
      title: "Faceless & Unfiltered",
      icon: EyeOff,
      description:
        "No social media performative fluff, no fitness influencer theatrics, no self-promotion. 100% of my focus goes into your programming, mechanics, and physical transformation.",
    },
    {
      title: "Absolute Discretion",
      icon: ShieldCheck,
      description:
        "Designed for high-performing executives, athletes, and individuals who demand private, quiet accountability without public broadcast.",
    },
    {
      title: "Private Coaching, By Application",
      icon: Award,
      description:
        "Roster sizes are strictly capped to ensure every client receives direct live 1:1 attention, immediate plan adjustments, and tailored feedback.",
    },
    {
      title: "Equipment Mastery Everywhere",
      icon: Sparkles,
      description:
        "Whether training with a single pair of dumbbells at home, a hotel gym while traveling, or a full private facility, your programming delivers real progressive overload.",
    },
  ];

  const titleWords = ["My", "Vision:", "Pure", "Focus.", "Zero", "Performative", "Fluff."];

  return (
    <section id="vision" className="relative py-[var(--section-space)] text-foreground">
      <div className="w-[var(--container)] mx-auto">
        <div className="kit-glass flex flex-col p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
          {/* Section Mono Tag */}
          <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase text-[#244BE8]">
            <span className="size-2 rounded-full bg-[#244BE8]" />
            <span>THE PHILOSOPHY</span>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Vision Statement */}
            <div className="lg:col-span-6 space-y-6">
              <h2 aria-label="My Vision: Pure Focus. Zero Performative Fluff." className="text-balance text-[length:var(--text-h2)] leading-[1.05] tracking-[-0.045em] font-[family-name:var(--font-heading)] font-semibold">
                {titleWords.map((word, i) => (
                  <div key={i} aria-hidden="true" className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom mr-[0.25em] last:mr-0">
                    <motion.div
                      initial={reduce ? false : { y: "110%" }}
                      whileInView={{ y: "0%" }}
                      viewport={{ once: true }}
                      transition={{ duration: kit.base, ease: kit.ease, delay: i * 0.04 }}
                      className={i >= 2 ? "text-[#244BE8] inline-block" : "inline-block"}
                    >
                      {word}
                    </motion.div>
                  </div>
                ))}
              </h2>

              <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
                BUILT BY CHOICE was founded on a simple premise: genuine physical transformation doesn’t require a celebrity face, a viral social media account, or dramatic gym videos. It requires intelligent assessment, relentless execution, and high accountability.
              </p>

              <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                By keeping the public identity faceless, the spotlight remains entirely where it belongs: on your performance, your consistency, and who you are becoming through daily choices.
              </p>

              {/* Core Principle Card */}
              <div className="kit-card p-6 border border-[#244BE8]/30 space-y-2.5">
                <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#244BE8] font-semibold">
                  CORE PRINCIPLE
                </span>
                <p className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] font-medium leading-snug text-foreground">
                  "We do not train for the crowd. We train for who we are becoming when nobody is watching."
                </p>
              </div>
            </div>

            {/* Right Column: Equipment Image & Vision Cards */}
            <div className="lg:col-span-6 space-y-6">
              <div className="relative kit-card overflow-hidden border border-border/40 aspect-video group">
                <Media
                  src="photo://sleek dumbbells arranged on dark rack in minimalist gym"
                  alt="Minimalist dark gym equipment"
                  className="w-full h-full object-cover filter brightness-75 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111318] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-5 left-5 right-5 space-y-1">
                  <span className="font-mono text-[length:var(--text-label)] text-[#244BE8] uppercase tracking-[var(--label-tracking)] font-semibold">
                    PRECISION EQUIPMENT INTEGRATION
                  </span>
                  <p className="text-xs text-foreground/90 font-medium">
                    Built to turn any environment—home, hotel, or private studio—into a high-yield training lab.
                  </p>
                </div>
              </div>

              {/* 4 Pillars Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {visionPoints.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={reduce ? false : { opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: kit.slow, ease: kit.ease, delay: idx * 0.06 }}
                      className="kit-card p-5 space-y-2 border border-border/30 hover:border-[#244BE8]/40 transition-colors"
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
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
