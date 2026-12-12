import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import KettlebellCanvas from "@/components/hero/KettlebellCanvas";
import { useKitMotion } from "@/components/kit/kitMotion";
import AuroraBackground from "@/components/backgrounds/AuroraBackground";

const RollButtonLink = ({ text, to }: { text: string; to: string }) => {
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: slow, ease, delay: 0.2 }}
    >
      <Link
        to={to}
        className="btn-primary group w-full sm:w-auto min-w-[14rem] justify-between px-6 py-3.5 bg-[#244BE8] hover:bg-[#1f40cd] text-white border-none shadow-lg shadow-[#244BE8]/30"
      >
        <span className="btn-label">{text}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          fill="none"
          className="size-3 shrink-0 transition-transform duration-[450ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-[2px] group-hover:translate-x-[2px]"
        >
          <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </Link>
    </motion.div>
  );
};

const RollAnchorLink = ({ text, href }: { text: string; href: string }) => {
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  return (
    <motion.a
      href={href}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: slow, ease, delay: 0.26 }}
      className="btn-secondary group w-full sm:w-auto min-w-[13rem] justify-between px-6 py-3.5 text-[#F6F3EC] border-white/20 hover:border-white/40"
    >
      <span className="btn-label">{text}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        fill="none"
        className="size-3 shrink-0 transition-transform duration-[450ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-[2px]"
      >
        <path d="M6 2.5v7M2.5 6l3.5 3.5L9.5 6" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    </motion.a>
  );
};

export default function HeroCinematic() {
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const [go] = useState(true);

  const tag = "PRIVATE 1:1 PERSONAL TRAINING";
  const tagChars = Array.from(tag);
  const words = ["Train", "for", "who", "you’re", "becoming."];

  return (
    <section aria-label="Hero Section" className="relative overflow-x-clip bg-[#111318] text-[#F6F3EC] pt-28 pb-16 lg:pt-36 lg:pb-24">
      {/* Soft Drifting Aurora in Brand Colour */}
      <AuroraBackground animated soft className="absolute inset-0 -z-10 opacity-70" />

      {/* Oversized CHOICE Backdrop */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden -z-10">
        <span className="font-heading font-extrabold text-[22vw] sm:text-[24vw] leading-none tracking-tighter text-[#F6F3EC]/[0.035] uppercase whitespace-nowrap blur-[1px]">
          CHOICE
        </span>
      </div>

      <div className="w-[var(--container)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col items-start z-10">
          {/* Tag */}
          <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-[#244BE8]">
            <span className="w-2 h-2 rounded-full bg-[#244BE8] animate-pulse" />
            <div aria-hidden="true" className="flex whitespace-nowrap font-bold">
              {tagChars.map((char, i) => (
                <motion.div
                  key={i}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={go ? { opacity: 1 } : undefined}
                  transition={{ duration: 0.01, delay: i * 0.015 }}
                  className="whitespace-pre"
                >
                  {char}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Title */}
          <h1
            aria-label="Train for who you’re becoming."
            className="mt-6 text-balance text-[length:calc(var(--text-h1)*0.95)] font-[family-name:var(--font-heading)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#F6F3EC]"
          >
            {words.map((word, i) => (
              <div key={i} aria-hidden="true" className="mr-[0.24em] inline-block overflow-hidden align-top pt-[0.08em] -mt-[0.08em] pb-[0.15em] -mb-[0.15em] last:mr-0">
                <motion.div
                  initial={reduce ? false : { y: "110%" }}
                  animate={go ? { y: "0%" } : undefined}
                  transition={{ duration: slow, ease, delay: 0.2 + i * 0.04 }}
                  className={i >= 3 ? "text-[#244BE8]" : "text-[#F6F3EC]"}
                >
                  {word}
                </motion.div>
              </div>
            ))}
          </h1>

          {/* Description */}
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={go ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: slow, ease, delay: 0.12 }}
            className="mt-6 max-w-[34rem] text-balance text-[length:var(--text-body-lg)] leading-[1.4] text-[#F6F3EC]/80"
          >
            Train with me live online, or request private training in your city.
          </motion.p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <RollButtonLink text="Apply for Coaching" to="/apply" />
            <RollAnchorLink text="Explore Training" href="#packages" />
          </div>

          {/* Bullets */}
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={go ? { opacity: 1 } : undefined}
            transition={{ duration: slow, ease, delay: 0.4 }}
            className="mt-10 pt-6 flex flex-wrap items-center gap-6 font-mono text-[length:var(--text-label)] text-[#F6F3EC]/70 border-t border-white/10 w-full"
          >
            <span>• Private 1:1 Coaching</span>
            <span>• Live 1:1 Virtual</span>
            <span>• In-Person & Travel</span>
          </motion.div>
        </div>

        {/* Right Column: Isolated Black Kettlebell with Subtle Cobalt Rim Lighting */}
        <div className="lg:col-span-5 relative flex items-center justify-center min-h-[380px] sm:min-h-[460px] w-full isolate">
          {/* Subtle Cobalt #244BE8 Rim Lighting Glow Background */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
            <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px] rounded-full bg-[#244BE8]/30 blur-[95px] animate-pulse" />
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(36,75,232,0.25)_0%,transparent_70%)] pointer-events-none" />

          {/* Isolated Black Kettlebell Image with Cobalt Rim Lighting */}
          <div className="relative flex items-center justify-center w-72 h-72 sm:w-96 sm:h-96 lg:w-[420px] lg:h-[420px]">
            <img
              src="https://img.b2bpic.net/free-photo/close-up-man-training-with-weights_23-2148603882.jpg"
              alt="Close-up man training with weights"
              className="w-full h-full object-contain filter drop-shadow-[0_20px_50px_rgba(36,75,232,0.65)] drop-shadow-[0_0_30px_rgba(36,75,232,0.45)] transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>

          {/* Optional WebGL 3D Canvas Enhancement */}
          <div className="absolute inset-0 pointer-events-none opacity-0 sm:opacity-100 transition-opacity">
            <KettlebellCanvas />
          </div>
        </div>
      </div>
    </section>
  );
}
