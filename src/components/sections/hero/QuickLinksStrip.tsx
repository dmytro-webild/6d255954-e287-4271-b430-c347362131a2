import { hasApprovedReviews } from "@/utils/reviewsData";

export default function QuickLinksStrip() {
  const showReviews = hasApprovedReviews();

  return (
    <div className="w-full kit-glass border-x-0 border-y border-border/40 py-4 px-4 sm:px-6 lg:px-8 shadow-inner">
      <div className="w-[var(--container)] mx-auto flex flex-wrap items-center justify-between gap-4 md:gap-8">
        <div className="flex items-center gap-2.5">
          <span className="size-2 rounded-full bg-[#244BE8] animate-pulse" />
          <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground font-semibold">
            NAVIGATION DIRECTORY
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6 sm:gap-10 font-mono text-[length:var(--text-label)] uppercase">
          <a
            href="#how-built"
            className="btn-link group flex items-center gap-2 text-foreground hover:text-[#244BE8] transition-colors py-1"
          >
            <span className="w-1 h-3.5 bg-[#244BE8] transition-transform group-hover:scale-y-125" />
            <span>How Your Training Is Built</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 12 12"
              fill="none"
              className="size-3 text-[#244BE8] transition-transform duration-300 group-hover:translate-x-0.5"
            >
              <path d="M2.5 6h7M6.5 2.5L10 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </a>

          <div className="hidden sm:block w-px h-4 bg-border/60" />

          <a
            href="#vision"
            className="btn-link group flex items-center gap-2 text-foreground hover:text-[#244BE8] transition-colors py-1"
          >
            <span className="w-1 h-3.5 bg-[#244BE8] transition-transform group-hover:scale-y-125" />
            <span>My Vision</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 12 12"
              fill="none"
              className="size-3 text-[#244BE8] transition-transform duration-300 group-hover:translate-x-0.5"
            >
              <path d="M2.5 6h7M6.5 2.5L10 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </a>

          {showReviews && (
            <>
              <div className="hidden sm:block w-px h-4 bg-border/60" />

              <a
                href="#reviews"
                className="btn-link group flex items-center gap-2 text-foreground hover:text-[#244BE8] transition-colors py-1"
              >
                <span className="w-1 h-3.5 bg-[#244BE8] transition-transform group-hover:scale-y-125" />
                <span>Client Reviews</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 12"
                  fill="none"
                  className="size-3 text-[#244BE8] transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  <path d="M2.5 6h7M6.5 2.5L10 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
