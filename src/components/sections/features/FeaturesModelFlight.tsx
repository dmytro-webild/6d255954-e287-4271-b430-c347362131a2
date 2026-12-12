import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { headphoneSlot, type HeadphoneSlot } from "@/components/kit/headphoneStore";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FlightItem = { title: string; description?: string; model?: HeadphoneSlot; side?: "left" | "right" };

type FeaturesModelFlightProps = { items?: FlightItem[]; ariaLabel?: string; className?: string };

const FeaturesModelFlight = ({ items = [{ title: "One clear idea." }], ariaLabel = "Design", className }: FeaturesModelFlightProps) => {
  const reduce = useReducedMotion() ?? false;
  const [narrow] = useState(() => typeof window !== "undefined" && window.innerWidth < 880);
  return (
    <section aria-label={ariaLabel} data-scene className={cn("w-full overflow-x-clip", className)}>
      {items.map((item, i) => (
        <div key={item.title} className="relative mx-auto flex h-svh w-[min(var(--container),82rem)] items-end pb-16 lg:h-[92svh] lg:items-center lg:pb-0">
          {item.model && <div aria-hidden="true" {...headphoneSlot(item.model)} className={cn("absolute inset-x-6 bottom-[36%] top-20 lg:bottom-[15%] lg:top-[10%] lg:w-[56%] xl:w-[62%]", item.side === "right" ? "lg:left-0 lg:right-auto" : "lg:left-auto lg:right-0")} />}
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ amount: 0.6, margin: !narrow ? "0px 0px -30% 0px" : i < items.length - 1 ? "-74% 0px 0px 0px" : "0px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={cn("sticky bottom-16 z-20 w-full text-center lg:relative lg:bottom-auto lg:w-[42%] lg:text-left xl:w-[36%]", item.side === "right" && "lg:ml-auto")}
          >
            <h2 className="type-hero text-balance">{item.title}</h2>
            {item.description && <p className="type-lead mx-auto mt-4 max-w-[20em] text-balance text-[color:var(--feature-muted)] lg:mx-0 lg:mt-6">{item.description}</p>}
          </motion.div>
        </div>
      ))}
    </section>
  );
};

export default FeaturesModelFlight;
