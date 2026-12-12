import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Icon from "@/components/kit/Icon";
import { headphoneCard, setHeadphoneColor, useHeadphoneColor, type HeadphoneCard } from "@/components/kit/headphoneStore";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type PricingProductBuyProps = {
  title?: string;
  name?: string;
  price?: string;
  description?: string;
  colors?: { name: string; swatch: string; [key: string]: string }[];
  primaryButton?: { text: string; href: string };
  items?: { icon?: string; title: string; description?: string }[];
  model?: HeadphoneCard;
  className?: string;
};

const PricingProductBuy = ({
  title = "Make it yours.",
  name = "Product",
  price = "$0",
  description,
  colors = [],
  primaryButton = { text: "Buy", href: "#" },
  items = [],
  model,
  className,
}: PricingProductBuyProps) => {
  const active = useHeadphoneColor();
  return (
    <section aria-label={title} className={cn("w-full bg-background pb-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <h2 className="type-section relative z-20 text-balance lg:w-3/4">{title}</h2>
        <div className="mt-8 grid items-center gap-6 overflow-hidden rounded-[var(--radius-card)] bg-card p-6 text-card-foreground lg:mt-14 lg:h-[42.5rem] lg:grid-cols-2 lg:p-16">
          <div aria-hidden="true" className="relative h-[20rem] w-full lg:h-full">
            {model && <canvas {...headphoneCard({ still: true, ...model })} className="absolute inset-0 size-full" />}
            <div className="absolute inset-0" />
          </div>
          <div className="relative z-20 flex flex-col items-center pb-6 text-center lg:items-start lg:pb-0 lg:text-left">
            <h3 className="type-section">{name}</h3>
            {description && <p className="type-body mt-4 max-w-[24em] text-balance">{description}</p>}
            <div role="radiogroup" aria-label="Colour" className="mt-8 flex gap-3">
              {colors.map((color, i) => (
                <button
                  key={color.name}
                  type="button"
                  role="radio"
                  aria-checked={i === active}
                  aria-label={color.name}
                  onClick={() => setHeadphoneColor(i)}
                  style={{ background: color.swatch }}
                  className={cn("size-8 cursor-pointer rounded-full border-3 border-card ring-2 transition-shadow duration-300", i === active ? "ring-primary" : "ring-border")}
                />
              ))}
            </div>
            <p className="type-small mt-3 font-semibold">{colors[active]?.name}</p>
            <div className="mt-8 flex items-center gap-6">
              <p className="type-lead whitespace-nowrap">{price}</p>
              <a href={primaryButton.href} className="btn-primary">{primaryButton.text}</a>
            </div>
          </div>
        </div>
        {items.length > 0 && (
          <div className="relative z-20 mt-5 grid gap-5 lg:grid-cols-4">
            {items.map((item) => (
              <div key={item.title} className="rounded-[var(--radius-card)] bg-card p-8 text-card-foreground lg:min-h-[20rem]">
                <Icon name={item.icon} aria-hidden="true" strokeWidth={1.5} className="size-9 text-primary" />
                <h3 className="type-lead mt-5 text-balance">{item.title}</h3>
                <p className="type-body mt-3">{item.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PricingProductBuy;
