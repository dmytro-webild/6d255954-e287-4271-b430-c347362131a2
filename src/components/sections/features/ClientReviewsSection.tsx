import { approvedReviews, type ClientReview } from "@/utils/reviewsData";
import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { Quote, Star, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function ClientReviewsSection() {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  if (approvedReviews.length === 0) {
    return null;
  }

  const primaryReview: ClientReview = approvedReviews[0];
  const additionalReviews: ClientReview[] = approvedReviews.slice(1);
  const titleWords = ["Client", "Experiences", "&", "Results"];

  return (
    <section id="reviews" aria-label="Testimonials section" className="relative py-[var(--section-space)] text-foreground">
      <div className="w-[var(--container)] mx-auto">
        <div className="kit-glass flex flex-col p-[1.375rem] lg:p-[clamp(2rem,3vw,3rem)]">
          {/* Section Mono Tag */}
          <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase text-[#244BE8]">
            <span className="size-2 rounded-full bg-[#244BE8]" />
            <span>VERIFIED CLIENT FEEDBACK</span>
          </div>

          {/* Title & Subtitle */}
          <div className="mt-6 flex flex-col gap-6 lg:mt-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2 aria-label="Client Experiences & Results" className="min-w-0 text-balance text-[length:var(--text-h2)] leading-[1.05] tracking-[-0.045em] font-[family-name:var(--font-heading)] font-semibold">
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
              Direct feedback from private 1:1 coaching clients across executive conditioning, live virtual training, and travel-adaptive strength programs.
            </p>
          </div>

          {/* Featured Primary Review Card */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.slow, ease: kit.ease }}
            className="mt-[clamp(2rem,3vw,3rem)] kit-card p-[clamp(1.5rem,2.5vw,2.5rem)] border border-border/40 hover:border-[#244BE8]/40 transition-colors flex flex-col justify-between space-y-6 relative"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1 text-[#244BE8]">
                {[...Array(primaryReview.rating || 5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#244BE8] text-[#244BE8]" />
                ))}
              </div>
              <div className="flex items-center gap-2 px-3 py-1 font-mono text-[length:var(--text-label)] text-[#244BE8] bg-[#244BE8]/10 border border-[#244BE8]/30 uppercase font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>FEATURED CLIENT STORY</span>
              </div>
            </div>

            <div className="space-y-4">
              <Quote className="w-8 h-8 text-[#244BE8] opacity-80" />
              <blockquote className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] font-semibold leading-[1.15] text-foreground">
                "{primaryReview.quote}"
              </blockquote>
            </div>

            <div className="pt-6 border-t border-border/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-[family-name:var(--font-heading)] font-semibold text-[length:var(--text-body-lg)] text-foreground">
                  {primaryReview.approvedName}
                </h3>
                <p className="font-mono text-[length:var(--text-label)] text-[#244BE8] uppercase mt-0.5">
                  GOAL: {primaryReview.trainingGoal}
                </p>
              </div>

              <Link
                to="/apply"
                className="btn-secondary group justify-between px-5 py-3 w-full sm:w-auto"
              >
                <span className="btn-label">Apply for Similar Goal</span>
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

          {/* Additional Reviews Grid */}
          {additionalReviews.length > 0 && (
            <ul className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
              {additionalReviews.map((rev, index) => (
                <motion.li
                  key={rev.id}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: kit.slow, ease: kit.ease, delay: index * 0.08 }}
                  className="h-full"
                >
                  <div className="kit-card p-[clamp(1.25rem,1.8vw,1.75rem)] border border-border/40 hover:border-[#244BE8]/40 transition-colors flex flex-col justify-between h-full relative">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex gap-1 text-[#244BE8]">
                          {[...Array(rev.rating || 5)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-[#244BE8] text-[#244BE8]" />
                          ))}
                        </div>
                        <Quote className="w-5 h-5 text-[#244BE8] opacity-40" />
                      </div>
                      <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                        "{rev.quote}"
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-border/40">
                      <h3 className="font-[family-name:var(--font-heading)] font-semibold text-foreground text-sm">
                        {rev.approvedName}
                      </h3>
                      <p className="font-mono text-[length:var(--text-label)] text-[#244BE8] uppercase mt-1">
                        {rev.trainingGoal}
                      </p>
                    </div>
                  </div>
                </motion.li>
              ))}
            </ul>
          )}

          {/* Bottom Callout Box */}
          <div className="mt-[clamp(2rem,3vw,3rem)] kit-card p-6 sm:p-8 border border-border/40 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="font-[family-name:var(--font-heading)] font-semibold text-[length:var(--text-h3)] text-foreground">
                Ready for high-accountability private coaching?
              </h3>
              <p className="text-[length:var(--text-body)] text-muted-foreground">
                Every application is personally reviewed within 24 hours.
              </p>
            </div>
            <Link
              to="/apply"
              className="btn-primary group justify-between px-6 py-3.5 shrink-0 w-full sm:w-auto"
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
          </div>
        </div>
      </div>
    </section>
  );
}
