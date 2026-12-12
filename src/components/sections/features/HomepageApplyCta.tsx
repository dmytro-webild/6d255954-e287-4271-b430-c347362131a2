import { Link } from "react-router-dom";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";

export default function HomepageApplyCta() {
  return (
    <section id="apply-section" aria-label="Closing Section" className="relative py-24 sm:py-36 text-foreground bg-background overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(214,170,88,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="w-[var(--container)] mx-auto text-center space-y-8 relative z-10 max-w-3xl flex flex-col items-center">
        {/* Headline */}
        <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.1}>
          <h2 className="font-[family-name:var(--font-heading)] text-5xl sm:text-7xl lg:text-8xl font-extrabold leading-[0.95] tracking-tight uppercase text-foreground">
            The choice is <br />
            <span className="font-[family-name:var(--font-accent)] font-normal italic lowercase text-[#D6AA58]">yours.</span>
          </h2>
        </ColorBlockReveal>

        {/* Subtext */}
        <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.25}>
          <p className="text-base sm:text-xl text-muted-foreground font-sans max-w-lg mx-auto">
            Limited roster. Applications are reviewed personally.
          </p>
        </ColorBlockReveal>

        {/* Single Gold Apply Button */}
        <div className="pt-4 flex justify-center">
          <Link
            to="/apply"
            className="btn-primary inline-flex items-center justify-center px-10 py-4"
          >
            <span>APPLY FOR COACHING</span>
          </Link>
        </div>
      </div>
    </section>
  );
}