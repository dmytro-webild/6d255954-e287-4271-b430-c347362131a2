import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { Check, Video, Plane, MapPin } from "lucide-react";

export default function TrainingPackages() {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const packages = [
    {
      id: "virtual",
      name: "Live Virtual 1:1",
      badge: "MOST POPULAR",
      icon: Video,
      price: "$560",
      period: "per four weeks",
      description:
        "Eight live 45-minute sessions, workouts built around the client’s equipment and goals, and a weekly check-in.",
      features: [
        "Eight live 45-minute 1:1 video sessions",
        "Workouts built around your exact equipment",
        "Targeted weekly check-in & review",
        "Real-time movement feedback & load adjustments",
        "Direct communication between sessions",
      ],
      ctaText: "Apply for Live Virtual",
      popular: true,
    },
    {
      id: "in-person",
      name: "Traveling In-Person 1:1",
      badge: "CONFIRMED CITIES",
      icon: MapPin,
      price: "From $125",
      period: "per 60-minute session",
      description:
        "In-person 1:1 sessions in cities with confirmed availability. Direct technical coaching at your facility or hotel.",
      features: [
        "60-minute intensive 1:1 in-person session",
        "Available in cities with confirmed travel stops",
        "Hands-on cueing & technical mechanical analysis",
        "Equipment assessment at your home or facility",
        "Pre-session readiness audit",
      ],
      ctaText: "Apply for In-Person",
      popular: false,
    },
    {
      id: "travel",
      name: "Dedicated Travel",
      badge: "EXCLUSIVE BOOKING",
      icon: Plane,
      price: "From $750",
      period: "plus travel expenses",
      description:
        "Dedicated travel coaching. Confirm dates, scope, and total before payment. Complete private coaching at your destination.",
      features: [
        "Dedicated multi-day or full-week private coach travel",
        "Custom itinerary & destination training schedule",
        "Confirm dates, scope, and total before payment",
        "Comprehensive lifestyle & recovery management",
        "Worldwide availability upon approval",
      ],
      ctaText: "Apply for Dedicated Travel",
      popular: false,
    },
  ];

  const titleWords = ["Training", "Packages"];

  return (
    <section id="packages" className="relative py-[var(--section-space)] text-foreground">
      <div className="w-[var(--container)] mx-auto">
        <div className="kit-glass flex flex-col p-[1.375rem] lg:p-[clamp(2rem,3vw,3rem)]">
          {/* Section Tag */}
          <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase text-[#244BE8]">
            <span className="size-2 rounded-full bg-[#244BE8]" />
            <span>PRICING & ARCHITECTURE</span>
          </div>

          {/* Title & Subtitle */}
          <div className="mt-6 flex flex-col gap-6 lg:mt-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2 aria-label="Training Packages" className="min-w-0 text-balance text-[length:var(--text-h2)] leading-[1.05] tracking-[-0.045em] font-[family-name:var(--font-heading)] font-semibold">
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

            <p className="max-w-[32rem] shrink-0 text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
              Private coaching, by application. Transparent structure. Select the format that aligns with your schedule and location.
            </p>
          </div>

          {/* Packages Columns */}
          <ul className="mt-[clamp(2rem,3vw,3rem)] grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-4 items-stretch">
            {packages.map((pkg, index) => {
              const Icon = pkg.icon;
              return (
                <motion.li
                  key={pkg.id}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: kit.slow, ease: kit.ease, delay: index * 0.08 }}
                  className="h-full"
                >
                  <div
                    className={`kit-card flex h-full flex-col p-[clamp(1.25rem,1.8vw,1.75rem)] border relative ${
                      pkg.popular ? "border-[#244BE8] bg-gradient-to-b from-[#1b223c]/50 to-card" : "border-border/40"
                    }`}
                  >
                    {/* Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2.5 rounded bg-[#244BE8]/15 text-[#244BE8]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded border border-border/60 text-muted-foreground font-semibold">
                        {pkg.badge}
                      </span>
                    </div>

                    <h3 className="text-balance text-[length:var(--text-h3)] leading-[1.1] font-[family-name:var(--font-heading)] font-semibold">
                      {pkg.name}
                    </h3>

                    <p className="mt-4 text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                      {pkg.description}
                    </p>

                    <div className="mt-6 pt-4 border-t border-border/40">
                      <p className="text-[length:min(var(--text-h2),2.5rem)] font-[family-name:var(--font-heading)] font-semibold leading-none tracking-tight text-foreground">
                        {pkg.price}
                      </p>
                      <p className="mt-1.5 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
                        {pkg.period}
                      </p>
                    </div>

                    <div className="mt-6 pt-6 border-t border-border/40 flex-1 space-y-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                        INCLUDED IN PACKAGE:
                      </p>
                      <ul className="space-y-2.5">
                        {pkg.features.map((feat, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs text-foreground/90">
                            <Check className="w-4 h-4 text-[#244BE8] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-4">
                      <Link
                        to={`/apply?package=${pkg.id}`}
                        className={`w-full ${pkg.popular ? "btn-primary" : "btn-secondary"} justify-between px-5 py-3`}
                      >
                        <span className="btn-label">{pkg.ctaText}</span>
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 12 12"
                          fill="none"
                          className="size-3 shrink-0"
                        >
                          <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.2" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
