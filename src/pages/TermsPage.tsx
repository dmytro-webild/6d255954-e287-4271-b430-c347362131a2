export default function TermsPage() {
  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-[#0D0C0B] text-[#F4EFE6]">
      <div className="w-[var(--container)] mx-auto max-w-3xl space-y-8">
        <div className="space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#D6AA58] font-bold">
            CLIENT AGREEMENT
          </span>
          <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-normal tracking-tight text-[#F4EFE6]">
            Training Terms & Conditions
          </h1>
          <p className="text-xs font-mono text-muted-foreground">
            Effective Date: January 1, 2026
          </p>
        </div>

        <div className="space-y-6 text-muted-foreground leading-relaxed text-sm">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-normal text-[#F4EFE6]">
            1. Package Structure & USD Billing
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-[#F4EFE6]">Live Virtual 1:1:</strong> $560 per four weeks. Includes eight live 45-minute sessions, workouts built around client equipment and goals, and a weekly check-in.
            </li>
            <li>
              <strong className="text-[#F4EFE6]">Traveling In-Person 1:1:</strong> From $125 per 60-minute session in confirmed travel cities.
            </li>
            <li>
              <strong className="text-[#F4EFE6]">Dedicated Travel:</strong> From $750 plus travel expenses. Dates, scope, and total confirmed prior to payment.
            </li>
          </ul>

          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-normal text-[#F4EFE6]">
            2. Application & Approval
          </h2>
          <p>
            All coaching services are offered by application only. Submission of an intake form does not guarantee admission until confirmed by the coach.
          </p>

          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-normal text-[#F4EFE6]">
            3. Cancellation & Travel Confirmations
          </h2>
          <p>
            Virtual sessions require a 24-hour notice for rescheduling. Travel bookings require confirmed dates and pre-approved travel expenses prior to itinerary execution.
          </p>
        </div>
      </div>
    </div>
  );
}