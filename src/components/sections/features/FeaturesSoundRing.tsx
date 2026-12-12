import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import SoundRing from "@/components/kit/SoundRing";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FeaturesSoundRingProps = {
  tag?: string;
  title?: string;
  lead?: string;
  description?: string;
  stats?: { label?: string; value: string; description?: string }[];
  className?: string;
};

const FeaturesSoundRing = ({ tag, title = "One clear promise.", lead, description = "A few lines that explain it.", stats = [], className }: FeaturesSoundRingProps) => (
  <section aria-label={title} data-scene className={cn("relative z-20 w-full overflow-clip bg-background pb-[var(--section-space)]", className)}>
    <div className="relative left-1/2 aspect-square w-[145vw] -translate-x-1/2 lg:w-[min(100%,84rem)] xl:w-[min(82vw,100rem)]">
      <SoundRing />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {tag && <p className="type-lead">{tag}</p>}
        <h2 className="type-title mt-2 max-w-[6.6em] bg-[image:var(--title-tint,linear-gradient(var(--foreground),var(--foreground)))] bg-clip-text pb-[0.1em] text-transparent text-balance lg:mt-3 xl:text-[6rem] xl:leading-[1.05]">{title}</h2>
      </div>
    </div>
    <div className="mx-auto w-[min(var(--container),66rem)] lg:-mt-6">
      <p className="type-card max-w-[26em] text-pretty text-[color:var(--feature-muted)]">
        {lead && <strong className="font-semibold text-foreground">{lead}</strong>} {description}
      </p>
      <div className="mt-12 grid grid-cols-2 gap-6 lg:mt-16 lg:gap-24">
        {stats.map((stat) => (
          <div key={stat.value} className="border-t border-muted-foreground pt-6">
            <p className="type-feature text-[color:var(--feature-muted)]">{stat.label}</p>
            <p className="type-title my-1 whitespace-nowrap">{stat.value}</p>
            <p className="type-feature max-w-[13em] text-balance text-[color:var(--feature-muted)]">{stat.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSoundRing;
