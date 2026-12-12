import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { headphoneCard, type HeadphonePose } from "@/components/kit/headphoneStore";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type HighlightItem = { title: string; model?: HeadphonePose; background?: string; side?: "left" | "right" };

type FeaturesHighlightRailProps = {
  title?: string;
  items?: HighlightItem[];
  seconds?: number;
  className?: string;
};

const FeaturesHighlightRail = ({
  title = "Get to know it.",
  items = [{ title: "First highlight in one line." }, { title: "Second highlight in one line." }],
  seconds = 5,
  className,
}: FeaturesHighlightRailProps) => {
  const railRef = useRef<HTMLDivElement>(null);
  const inView = useInView(railRef, { amount: 0.6 });
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const running = playing && inView && !reduce;

  const go = (index: number) => {
    const rail = railRef.current;
    const card = rail?.children[index] as HTMLElement | undefined;
    if (rail && card) rail.scrollTo({ left: card.offsetLeft - (rail.clientWidth - card.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  };

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive([...rail.children].indexOf(entry.target));
        }),
      { root: rail, threshold: 0.6 },
    );
    [...rail.children].forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [items.length]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => go((active + 1) % items.length), seconds * 1000);
    return () => window.clearTimeout(timer);
  });

  return (
    <section aria-label={title} className={cn("w-full py-[var(--section-space)]", className)}>
      <h2 className="type-section mx-auto w-[var(--container)] text-balance">{title}</h2>
      <div ref={railRef} className="relative mt-8 flex lg:mt-14 snap-x snap-mandatory gap-5 overflow-x-auto overflow-y-hidden px-[calc((100%-var(--container))/2)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((item) => (
          <article
            key={item.title}
            style={item.background ? { background: item.background } : undefined}
            className="kit-card relative h-[30rem] w-full shrink-0 snap-center overflow-hidden lg:h-[42.5rem]"
          >
            {item.model && <canvas aria-hidden="true" {...headphoneCard(item.model)} className="absolute inset-0 size-full [mask-image:linear-gradient(black_62%,transparent_80%)] lg:[mask-image:none]" />}
            {item.model && <div aria-hidden="true" className={cn("absolute inset-x-0 top-0 h-[68%] lg:inset-y-0 lg:h-full lg:w-1/2", item.side === "left" ? "lg:left-1/2 lg:right-auto" : "lg:left-0 lg:right-auto")} />}
            <div className={cn("absolute inset-x-0 bottom-0 z-20 flex items-end justify-center p-7 text-center lg:inset-y-0 lg:w-1/2 lg:items-center lg:p-12 lg:text-left", item.side === "left" ? "lg:left-0 lg:right-auto lg:justify-start" : "lg:left-1/2 lg:right-auto")}>
              <h3 className="type-card max-w-[14.5em] text-balance">{item.title}</h3>
            </div>
          </article>
        ))}
      </div>
      <div className="relative z-20 mt-8 flex items-center justify-center gap-3">
        <button type="button" aria-label={playing ? "Pause highlights" : "Play highlights"} onClick={() => setPlaying(!playing)} className="flex size-14 cursor-pointer items-center justify-center rounded-full bg-secondary text-secondary-foreground">
          {playing ? <Pause aria-hidden="true" className="size-5 fill-current stroke-0" /> : <Play aria-hidden="true" className="size-5 fill-current stroke-0" />}
        </button>
        <div className="flex h-14 items-center gap-1 rounded-full bg-secondary px-5">
          {items.map((item, i) => (
            <button key={item.title} type="button" aria-label={`Show highlight ${i + 1}`} aria-current={i === active} onClick={() => go(i)} className="group flex h-full cursor-pointer items-center px-1">
              <div className={cn("relative h-2 overflow-hidden rounded-full bg-foreground/45 transition-[width] duration-500", i === active ? "w-12" : "w-2")}>
                {i === active && running && <div key={active} style={{ animationDuration: `${seconds}s` }} className="absolute inset-0 origin-left animate-[rail-progress_linear_forwards] bg-foreground" />}
              </div>
            </button>
          ))}
        </div>
      </div>
      <style>{"@keyframes rail-progress{from{transform:scaleX(0)}to{transform:scaleX(1)}}"}</style>
    </section>
  );
};

export default FeaturesHighlightRail;
