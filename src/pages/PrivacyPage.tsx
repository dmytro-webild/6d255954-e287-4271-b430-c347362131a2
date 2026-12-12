export default function PrivacyPage() {
  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="w-[var(--container)] mx-auto max-w-3xl space-y-8">
        <div className="space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#244BE8] font-bold">
            CONFIDENTIALITY PROTOCOL
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-foreground">
            Privacy Policy
          </h1>
          <p className="text-sm font-mono text-muted-foreground">
            Effective Date: January 1, 2026
          </p>
        </div>

        <div className="space-y-6 text-muted-foreground leading-relaxed text-sm">
          <p>
            At BUILT BY CHOICE, privacy and discretion are foundational pillars of our brand. We never sell, share, or publicly broadcast client data, training records, or intake information.
          </p>

          <h2 className="font-heading text-xl font-bold text-foreground">
            1. Information Collection & Usage
          </h2>
          <p>
            Information submitted through our private application forms (such as name or initials, contact email, equipment access, and physical goals) is strictly utilized to evaluate program alignment and deliver your 1:1 training.
          </p>

          <h2 className="font-heading text-xl font-bold text-foreground">
            2. Confidentiality & Public Exposure
          </h2>
          <p>
            We adhere to a faceless, private operating protocol. No client photos, videos, physical outcomes, or training logs are ever published online or shared with third parties without express written authorization.
          </p>

          <h2 className="font-heading text-xl font-bold text-foreground">
            3. Secure Storage
          </h2>
          <p>
            All communications and intake logs are encrypted and maintained in private, access-controlled data environments.
          </p>
        </div>
      </div>
    </div>
  );
}
