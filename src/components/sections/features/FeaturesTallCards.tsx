import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { localMediaSrc } from "@/components/kit/mediaSrc";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type TallCard = { title: string; description?: string; headline?: string; imageSrc?: string; imageAlt?: string };

type FeaturesTallCardsProps = { title?: string; items?: TallCard[]; className?: string };

const FeaturesTallCards = ({ title = "Made for every day.", items = [{ title: "First card.", headline: "One big line" }], className }: FeaturesTallCardsProps) => {
  const railRef = useRef<HTMLDivElement>(null);
  const move = (direction: number) => railRef.current?.scrollBy({ left: direction * ((railRef.current.children[0] as HTMLElement).offsetWidth + 20), behavior: "smooth" });

  return (
    <section aria-label={title} className={cn("w-full py-[var(--section-space)]", className)}>
      <h2 className="type-title relative z-20 mx-auto w-[var(--container)] max-w-[11em] text-balance text-center">{title}</h2>
      <div className="mt-10 lg:mt-20">
        <div ref={railRef} className="relative z-20 flex snap-x scroll-px-[calc((100%-var(--container))/2)] gap-5 overflow-x-auto overflow-y-hidden px-[calc((100%-var(--container))/2)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item) => (
            <article key={item.title} className="w-[17.5rem] shrink-0 snap-start lg:w-[23.25rem]">
              <div className="relative h-[26rem] overflow-hidden rounded-[1.25rem] bg-card text-card-foreground lg:h-[36.25rem]">
                {item.imageSrc && <img src={localMediaSrc(item.imageSrc)} alt={item.imageAlt ?? ""} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />}
                {item.headline && <p className="type-stat absolute inset-x-6 top-8 text-balance text-center">{item.headline}</p>}
              </div>
              <div className="type-caption mt-5 px-2.5">
                <h3 className="type-caption inline">{item.title}</h3> <p className="inline text-muted-foreground">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="relative z-20 mx-auto mt-8 flex w-[var(--container)] justify-end gap-4">
        <button type="button" aria-label="Previous" onClick={() => move(-1)} className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-[var(--control)]"><ChevronLeft aria-hidden="true" className="size-5" /></button>
        <button type="button" aria-label="Next" onClick={() => move(1)} className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-[var(--control)]"><ChevronRight aria-hidden="true" className="size-5" /></button>
      </div>
    </section>
  );
};

export default FeaturesTallCards;
