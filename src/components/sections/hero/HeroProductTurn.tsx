import { useRef, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import GrainTitle from "@/components/kit/GrainTitle";
import { headphoneSlot, headphoneState, type HeadphoneSlot } from "@/components/kit/headphoneStore";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const modelShown = () => headphoneState.shown > 0.1;

type HeroProductTurnProps = {
  title?: string;
  notes?: string[];
  primaryButton?: { text: string; href: string };
  model?: HeadphoneSlot;
  className?: string;
};

const HeroProductTurn = ({ title = "Product name", notes = [], primaryButton = { text: "Buy", href: "#buy" }, model = {}, className }: HeroProductTurnProps) => {
  const reduce = useReducedMotion() ?? false;
  const titleRef = useRef<HTMLHeadingElement>(null);
  const fit = Math.min(1.45, Math.max(0.75, 11 / Math.max(title.length, 1)));
  const { scrollY } = useScroll();
  const fade = useTransform(scrollY, [20, 160], [1, 0]);
  const visibility = useTransform(fade, (value) => (value > 0 ? "visible" : "hidden"));
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.28, 0.11, 0.32, 1] as const },
  });

  return (
    <section aria-label="Introduction" data-scene className={cn("relative h-svh min-h-[36rem] w-full overflow-x-clip", className)}>
      <h1 ref={titleRef} style={{ "--fit": fit } as CSSProperties} className="absolute inset-x-0 top-[6rem] whitespace-nowrap bg-[linear-gradient(var(--foreground)_30%,var(--muted-foreground)_95%)] bg-clip-text text-center text-[calc(14vw*var(--fit))] font-semibold leading-none tracking-[-0.02em] text-transparent lg:top-[calc(32svh-6.5vw*var(--fit))] lg:text-[calc(13vw*var(--fit))]">{title}</h1>
      <GrainTitle titleRef={titleRef} text={title} canStart={modelShown} />
      <div aria-hidden="true" {...headphoneSlot(model)} className="absolute inset-x-10 bottom-[13rem] top-[9rem] lg:inset-x-[24%] lg:bottom-[12rem] lg:top-[6rem]" />
      <motion.div style={{ opacity: fade, visibility }} className="absolute inset-x-0 bottom-[5svh] z-20 flex flex-col items-center px-5 text-center">
        <motion.a {...rise(0.4)} href={primaryButton.href} className="btn-primary">{primaryButton.text}</motion.a>
        <motion.div {...rise(0.5)} className="type-small mt-4 font-semibold">
          {notes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroProductTurn;
