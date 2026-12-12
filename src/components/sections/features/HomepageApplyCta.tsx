import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { Lock, CheckCircle } from "lucide-react";

export default function HomepageApplyCta() {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const titleWords = ["Ready", "to", "elevate", "your", "training", "standard?"];

  return (
    <section id="apply-cta" className="relative py-[var(--section-space)] text-foreground">
      <div className="w-[var(--container)] mx-auto">
        <div className="kit-glass flex flex-col p-[1.375rem] lg:p-[clamp(2.5rem,4.5vw,4.5rem)] relative overflow-hidden">
          <div className="max-w-3xl space-y-6 relative z-10">
            {/* Tag */}
            <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase text-[#244BE8]">
              <Lock className="w-3.5 h-3.5" />
              <span>STRICTLY BY APPLICATION</span>
            </div>

            {/* Title */}
            <h2 aria-label="Ready to elevate your training standard?" className="text-balance text-[length:var(--text-h2)] leading-[1.05] tracking-[-0.045em] font-[family-name:var(--font-heading)] font-semibold">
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

            {/* Subtitle */}
            <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
              Accepting clients committed to consistent execution, real communication, and physical adaptation. Applications are reviewed within 24 hours.
            </p>

            {/* Features check list */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 font-mono text-[length:var(--text-label)] uppercase text-foreground/90">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#244BE8]" />
                <span>Live 1:1 Coaching</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#244BE8]" />
                <span>Travel Flexibility</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#244BE8]" />
                <span>Absolute Discretion</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                to="/apply"
                className="btn-primary group justify-between px-7 py-3.5"
              >
                <span className="btn-label">Apply for Coaching</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 12"
                  fill="none"
                  className="size-3 shrink-0 transition-transform duration-[450ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-[2px] group-hover:translate-x-[2px]"
                >
                  <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </Link>
              <Link
                to="/training"
                className="btn-secondary group justify-between px-7 py-3.5"
              >
                <span className="btn-label">Review Package Specs</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 12"
                  fill="none"
                  className="size-3 shrink-0"
                >
                  <path d="M2.5 6h7M6.5 2.5L10 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
