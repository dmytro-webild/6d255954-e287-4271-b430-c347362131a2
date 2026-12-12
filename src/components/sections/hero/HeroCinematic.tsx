import { Link } from "react-router-dom";
import KettlebellCanvas from "@/components/hero/KettlebellCanvas";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";

export default function HeroCinematic() {
  return (
    <section aria-label="Hero Section" className="relative overflow-hidden bg-background text-foreground pt-12 pb-16 lg:pt-20 lg:pb-28">
      {/* Background contour haze */}
      <div className="kit-pattern pointer-events-none" aria-hidden="true" />

      {/* Oversized CHOICE Backdrop */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden -z-10">
        <span className="font-[family-name:var(--font-heading)] font-extrabold text-[24vw] leading-none tracking-tight text-[#F4EFE6]/[0.025] uppercase whitespace-nowrap select-none">
          CHOICE
        </span>
      </div>

      <div className="w-[var(--container)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column (On mobile: rendered FIRST before kettlebell artwork) */}
        <div className="lg:col-span-7 flex flex-col items-start z-10 space-y-6">
          {/* Tag */}
          <ColorBlockReveal flow direction="right" colorClassName="bg-[#D6AA58]" delay={0.1}>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#D6AA58] font-bold">
              <span className="w-2 h-2 rounded-full bg-[#D6AA58] shrink-0 animate-pulse" />
              <span>PRIVATE 1:1 PERSONAL TRAINING</span>
            </div>
          </ColorBlockReveal>

          {/* Title - Elegant Serif/Two-voice, "becoming." in Italic Gold */}
          <div className="space-y-1">
            <ColorBlockReveal flow direction="right" colorClassName="bg-[#F4EFE6]" delay={0.2}>
              <h1 className="text-balance text-4xl sm:text-6xl lg:text-7xl font-[family-name:var(--font-heading)] font-extrabold leading-[0.95] tracking-tight uppercase text-[#F4EFE6]">
                Train for who <br className="hidden sm:inline" />
                you’re <span className="font-[family-name:var(--font-accent)] font-normal italic lowercase text-[#D6AA58]">becoming.</span>
              </h1>
            </ColorBlockReveal>
          </div>

          {/* Subhead / Service Description */}
          <ColorBlockReveal flow direction="right" colorClassName="bg-[#F4EFE6]" delay={0.35}>
            <p className="max-w-[34rem] text-balance text-base sm:text-xl font-sans leading-relaxed text-muted-foreground">
              Train with me live online, or request private training in your city.
            </p>
          </ColorBlockReveal>

          {/* Buttons: Reference btn-primary & btn-secondary */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <Link
              to="/apply"
              className="btn-primary w-full sm:w-auto min-w-[15rem] inline-flex items-center justify-between"
            >
              <span>APPLY FOR COACHING</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 12 12"
                fill="none"
                className="size-3.5 shrink-0"
              >
                <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </Link>

            <a
              href="#packages"
              className="btn-secondary w-full sm:w-auto min-w-[13rem] inline-flex items-center justify-between"
            >
              <span>EXPLORE TRAINING</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 12 12"
                fill="none"
                className="size-3.5 shrink-0"
              >
                <path d="M6 2.5v7M2.5 6l3.5 3.5L9.5 6" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
          </div>

          {/* Bullets */}
          <div className="pt-6 flex flex-wrap items-center gap-4 sm:gap-6 font-mono text-[11px] sm:text-xs tracking-wider text-muted-foreground border-t border-border w-full uppercase">
            <div className="flex items-center gap-1.5">
              <span className="text-[#D6AA58]">◆</span>
              <span>PRIVATE 1:1</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[#D6AA58]">◆</span>
              <span>LIVE VIRTUAL</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[#D6AA58]">◆</span>
              <span>IN-PERSON & TRAVEL</span>
            </div>
          </div>
        </div>

        {/* Right Column: Isolated Black Kettlebell Artwork */}
        <div className="lg:col-span-5 relative flex items-center justify-center min-h-[300px] sm:min-h-[440px] w-full isolate">
          <KettlebellCanvas />
        </div>
      </div>
    </section>
  );
}