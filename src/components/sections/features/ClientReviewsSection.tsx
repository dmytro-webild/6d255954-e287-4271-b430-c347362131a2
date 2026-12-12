import { approvedReviews, type ClientReview } from "@/utils/reviewsData";
import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { Quote, ExternalLink } from "lucide-react";

export default function ClientReviewsSection() {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  if (approvedReviews.length === 0) {
    return null;
  }

  const primaryReview: ClientReview = approvedReviews[0];
  const additionalReviews: ClientReview[] = approvedReviews.slice(1);
  const titleWords = ["Client", "Experiences"];

  return (
    <section id="reviews" className="relative py-[var(--section-space)] text-foreground">
      <div className="w-[var(--container)] mx-auto space-y-8">
        <div className="kit-glass flex flex-col p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
          {/* Tag */}
          <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase text-[#244BE8]">
            <span className="size-2 rounded-full bg-[#244BE8]" />
            <span>VERIFIED CLIENT FEEDBACK</span>
          </div>

          <h2 aria-label="Client Experiences" className="mt-6 text-balance text-[length:var(--text-h2)] leading-[1.05] tracking-[-0.045em] font-[family-name:var(--font-heading)] font-semibold">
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

          {/* Featured Prominent Review Card */}
          <div className="mt-8 relative kit-card p-8 sm:p-12 space-y-6 border border-[#244BE8]/40 shadow-xl overflow-hidden">
            <Quote className="w-10 h-10 text-[#244BE8]/50" />

            <blockquote className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] font-medium leading-relaxed text-foreground">
              "{primaryReview.quote}"
            </blockquote>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-border/40">
              <div>
                <div className="font-semibold text-base text-foreground">
                  {primaryReview.approvedName}
                </div>
                <div className="font-mono text-xs text-[#244BE8] mt-0.5">
                  Target: {primaryReview.trainingGoal}
                </div>
              </div>

              {primaryReview.sourceLink && (
                <a
                  href={primaryReview.sourceLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-link inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-[#244BE8]"
                >
                  <span>View Verification</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Additional Reviews Grid */}
          {additionalReviews.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
              {additionalReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="kit-card p-6 border border-border/40 space-y-4 flex flex-col justify-between"
                >
                  <Quote className="w-6 h-6 text-[#244BE8]/40" />
                  <p className="text-sm text-foreground/90 italic leading-relaxed">
                    "{rev.quote}"
                  </p>
                  <div className="pt-4 border-t border-border/30 flex items-center justify-between font-mono text-xs">
                    <div>
                      <span className="font-semibold text-foreground block font-[family-name:var(--font-heading)]">
                        {rev.approvedName}
                      </span>
                      <span className="text-[#244BE8]">{rev.trainingGoal}</span>
                    </div>
                    {rev.sourceLink && (
                      <a
                        href={rev.sourceLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-[#244BE8]"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
