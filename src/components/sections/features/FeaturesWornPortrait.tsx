import { useEffect, useRef } from "react";
import { useScroll } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Icon from "@/components/kit/Icon";
import { localMediaSrc } from "@/components/kit/mediaSrc";
import { primeVideo } from "@/components/kit/videoPlayback";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FeaturesWornPortraitProps = {
  title?: string;
  description?: string;
  videoSrc?: string;
  posterSrc?: string;
  grainSrc?: string;
  videoAlt?: string;
  items?: { icon?: string; title: string; description?: string }[];
  className?: string;
};

const FeaturesWornPortrait = ({
  title = "One big idea.",
  description = "Two or three lines that explain it.",
  videoSrc,
  posterSrc,
  grainSrc,
  videoAlt = "",
  items = [],
  className,
}: FeaturesWornPortraitProps) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start 0.6", "end 0.5"] });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    primeVideo(video);
    let frame = 0;
    let time = -1;
    const step = () => {
      frame = requestAnimationFrame(step);
      if (!video.duration || video.seeking) return;
      const target = scrollYProgress.get() * (video.duration - 0.05);
      time = time < 0 ? target : time + (target - time) * 0.2;
      if (Math.abs(video.currentTime - time) > 0.012) video.currentTime = time;
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(step);
    });
    observer.observe(video);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [scrollYProgress, videoSrc]);

  return (
    <section aria-label={title} data-scene className={cn("relative z-20 w-full overflow-x-clip bg-background", className)}>
      <div ref={frameRef} className="relative aspect-[390/820] w-full overflow-hidden lg:aspect-[900/1120] xl:aspect-[880/870]">
        <video ref={videoRef} src={localMediaSrc(videoSrc)} poster={localMediaSrc(posterSrc)} muted playsInline preload="auto" aria-label={videoAlt} className="absolute inset-0 size-full object-cover" />
        {grainSrc && <div aria-hidden="true" style={{ backgroundImage: `url("${localMediaSrc(grainSrc)}")` }} className="absolute inset-0 bg-[length:256px_256px] opacity-35" />}
        <div className="absolute inset-x-0 bottom-0 h-[48%] bg-[linear-gradient(transparent,var(--background)_92%)]" />
        <div className="absolute inset-x-0 top-0 mx-auto flex w-[var(--container)] flex-col items-center pt-12 text-center lg:pt-20 xl:pt-[6.5%]">
          <h2 className="type-giant max-w-[8.2em] text-balance">{title}</h2>
          <p className="type-lead mt-4 max-w-[32em] text-balance lg:mt-5">{description}</p>
        </div>
      </div>
      {items.length > 0 && (
        <div className="relative z-10 mx-auto -mt-32 grid w-[var(--container)] max-w-[84rem] gap-12 pb-[var(--section-space)] lg:-mt-60 lg:grid-cols-3 lg:gap-12 xl:-mt-[23rem] xl:gap-20">
          {items.map((item) => (
            <div key={item.title} className="type-feature">
              <Icon name={item.icon} aria-hidden="true" strokeWidth={1.5} className="mb-5 size-12" />
              <h3 className="type-feature inline">{item.title}</h3> <p className="inline text-foreground/65">{item.description}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default FeaturesWornPortrait;
