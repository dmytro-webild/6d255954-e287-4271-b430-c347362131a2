import { hasApprovedReviews } from "@/utils/reviewsData";

export default function QuickLinksStrip() {
  const showReviews = hasApprovedReviews();

  return (
    <div className="w-full kit-card border-x-0 border-y border-border py-4 px-4 sm:px-6 lg:px-8 bg-card/60 backdrop-blur-md">
      <div className="w-[var(--container)] mx-auto flex flex-wrap items-center justify-between gap-4 md:gap-8">
        <div className="flex items-center gap-2.5">
          <span className="size-2 rounded-full bg-[#D6AA58] animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#D6AA58] font-bold">
            NAVIGATION DIRECTORY
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6 sm:gap-10 font-mono text-xs uppercase">
          <a
            href="#how-built-section"
            className="btn-link text-foreground hover:text-[#D6AA58] py-1"
          >
            <span>How Your Training Is Built</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 12 12"
              fill="none"
              className="size-3 text-[#D6AA58]"
            >
              <path d="M2.5 6h7M6.5 2.5L10 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </a>

          <div className="hidden sm:block w-px h-4 bg-border" />

          <a
            href="#vision-section"
            className="btn-link text-foreground hover:text-[#D6AA58] py-1"
          >
            <span>My Vision</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 12 12"
              fill="none"
              className="size-3 text-[#D6AA58]"
            >
              <path d="M2.5 6h7M6.5 2.5L10 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </a>

          {showReviews && (
            <>
              <div className="hidden sm:block w-px h-4 bg-border" />

              <a
                href="#reviews"
                className="btn-link text-foreground hover:text-[#D6AA58] py-1"
              >
                <span>Client Reviews</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 12"
                  fill="none"
                  className="size-3 text-[#D6AA58]"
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