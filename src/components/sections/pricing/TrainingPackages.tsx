import { Link } from "react-router-dom";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { Check, Video, Plane, MapPin } from "lucide-react";

export default function TrainingPackages() {
  const packages = [
    {
      id: "virtual",
      name: "Live Virtual 1:1",
      badge: "VIRTUAL COACHING",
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
      ctaText: "APPLY FOR LIVE VIRTUAL",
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
      ctaText: "APPLY FOR IN-PERSON",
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
      ctaText: "APPLY FOR DEDICATED TRAVEL",
    },
  ];

  return (
    <section id="packages" aria-label="Training Packages Section" className="relative py-[var(--section-space)] text-foreground bg-background">
      <div className="w-[var(--container)] mx-auto space-y-12">
        {/* Section Tag & Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D6AA58] font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D6AA58]" />
              <span>TRAINING PACKAGES</span>
            </p>
            <JetexTitle heavy="Training" serif="Packages" />
          </div>
          <p className="max-w-md text-sm sm:text-base text-muted-foreground leading-relaxed">
            Private coaching, by application. Transparent structure. Select the format that aligns with your schedule.
          </p>
        </div>

        {/* Packages Columns */}
        <ul className="grid grid-cols-1 lg:grid-cols-3 gap-[var(--gap)] items-stretch">
          {packages.map((pkg, index) => {
            const Icon = pkg.icon;
            return (
              <li key={pkg.id} className="min-w-0 h-full">
                <ColorBlockReveal
                  flow
                  direction="right"
                  colorClassName="bg-current"
                  delay={index * 0.1}
                  className="h-full rounded-[var(--radius-card)]"
                  contentClassName="kit-card flex h-full flex-col p-6 sm:p-8 border border-border space-y-6 relative"
                >
                  {/* Top Line Accent */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-current opacity-25"
                  />

                  {/* Badge & Icon */}
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-full bg-[#D6AA58]/15 text-[#D6AA58]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border border-border text-muted-foreground font-semibold">
                      {pkg.badge}
                    </span>
                  </div>

                  {/* Name & Description */}
                  <div className="space-y-2">
                    <h3 className="font-[family-name:var(--font-heading)] text-2xl font-extrabold text-foreground uppercase tracking-tight">
                      {pkg.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {pkg.description}
                    </p>
                  </div>

                  {/* Ivory Serif Price */}
                  <div className="pt-4 border-t border-border">
                    <p className="font-[family-name:var(--font-accent)] text-4xl sm:text-5xl font-normal text-foreground">
                      {pkg.price}
                    </p>
                    <p className="mt-1 font-mono text-xs uppercase text-[#D6AA58] font-bold">
                      {pkg.period}
                    </p>
                  </div>

                  {/* Features list */}
                  <div className="pt-4 border-t border-border flex-1 space-y-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                      INCLUDED IN PACKAGE:
                    </p>
                    <ul className="space-y-2.5">
                      {pkg.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs text-foreground/90 leading-snug">
                          <Check className="w-4 h-4 text-[#D6AA58] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <div className="pt-4">
                    <Link
                      to={`/apply?package=${pkg.id}`}
                      className="btn-primary w-full inline-flex items-center justify-between"
                    >
                      <span>{pkg.ctaText}</span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 12 12"
                        fill="none"
                        className="size-3 shrink-0"
                      >
                        <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </Link>
                  </div>
                </ColorBlockReveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}