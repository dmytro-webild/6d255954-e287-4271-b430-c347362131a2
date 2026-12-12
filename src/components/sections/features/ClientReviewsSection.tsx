import { approvedReviews, type ClientReview } from "@/utils/reviewsData";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { Quote, Star, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function ClientReviewsSection() {
  if (approvedReviews.length === 0) {
    return null;
  }

  const primaryReview: ClientReview = approvedReviews[0];
  const additionalReviews: ClientReview[] = approvedReviews.slice(1);

  return (
    <section id="reviews" aria-label="Testimonials section" className="relative py-[var(--section-space)] text-foreground bg-background">
      <div className="w-[var(--container)] mx-auto space-y-12">
        {/* Section Mono Tag & Title */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D6AA58] font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D6AA58]" />
              <span>VERIFIED CLIENT FEEDBACK</span>
            </p>
            <JetexTitle heavy="Client Experiences" serif="& Results" />
          </div>

          <p className="max-w-md text-sm sm:text-base text-muted-foreground leading-relaxed">
            Direct feedback from private 1:1 coaching clients across executive conditioning, live virtual training, and travel-adaptive strength programs.
          </p>
        </div>

        {/* Featured Primary Review Card */}
        <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.1} className="rounded-[var(--radius-card)]">
          <div className="kit-card p-6 sm:p-10 border border-[#D6AA58]/30 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1 text-[#D6AA58]">
                {[...Array(primaryReview.rating || 5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D6AA58] text-[#D6AA58]" />
                ))}
              </div>
              <div className="flex items-center gap-2 px-3 py-1 font-mono text-xs text-[#D6AA58] bg-[#D6AA58]/10 border border-[#D6AA58]/30 uppercase font-bold rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>FEATURED CLIENT STORY</span>
              </div>
            </div>

            <div className="space-y-4">
              <Quote className="w-8 h-8 text-[#D6AA58] opacity-80" />
              <blockquote className="text-xl sm:text-3xl font-[family-name:var(--font-accent)] font-normal italic leading-snug text-foreground">
                "{primaryReview.quote}"
              </blockquote>
            </div>

            <div className="pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-[family-name:var(--font-heading)] font-extrabold uppercase text-lg text-foreground">
                  {primaryReview.approvedName}
                </h3>
                <p className="font-mono text-xs text-[#D6AA58] uppercase mt-0.5">
                  GOAL: {primaryReview.trainingGoal}
                </p>
              </div>

              <Link
                to="/apply"
                className="btn-primary inline-flex items-center justify-between"
              >
                <span>APPLY FOR SIMILAR GOAL</span>
              </Link>
            </div>
          </div>
        </ColorBlockReveal>

        {/* Additional Reviews Grid */}
        {additionalReviews.length > 0 && (
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-[var(--gap)] items-stretch">
            {additionalReviews.map((rev, index) => (
              <li key={rev.id} className="min-w-0 h-full">
                <ColorBlockReveal
                  flow
                  direction="right"
                  colorClassName="bg-current"
                  delay={0.2 + index * 0.1}
                  className="h-full rounded-[var(--radius-card)]"
                  contentClassName="kit-card p-6 border border-border flex flex-col justify-between h-full space-y-4"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1 text-[#D6AA58]">
                        {[...Array(rev.rating || 5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-[#D6AA58] text-[#D6AA58]" />
                        ))}
                      </div>
                      <Quote className="w-4 h-4 text-[#D6AA58] opacity-50" />
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-serif italic">
                      "{rev.quote}"
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <h3 className="font-[family-name:var(--font-heading)] font-extrabold uppercase text-foreground text-sm">
                      {rev.approvedName}
                    </h3>
                    <p className="font-mono text-xs text-[#D6AA58] uppercase mt-0.5">
                      {rev.trainingGoal}
                    </p>
                  </div>
                </ColorBlockReveal>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}