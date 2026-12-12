import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AutoFillText from "@/components/animation/AutoFillText";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterFillTitleProps = { title?: string; className?: string };

const FooterFillTitle = ({ title = "Brand", className }: FooterFillTitleProps) => (
  <footer aria-label="Footer" className={cn("relative z-20 w-full bg-background text-foreground", className)}>
    <div className="mx-auto w-[var(--container)] pb-8 lg:pb-12">
      <AutoFillText paddingY="" className="bg-[linear-gradient(var(--foreground)_30%,var(--muted-foreground)_95%)] bg-clip-text pt-[0.04em] font-semibold tracking-normal text-transparent">{title}</AutoFillText>
    </div>
  </footer>
);

export default FooterFillTitle;
