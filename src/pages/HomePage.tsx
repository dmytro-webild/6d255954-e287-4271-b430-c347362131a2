import HeroCinematic from "@/components/sections/hero/HeroCinematic";
import QuickLinksStrip from "@/components/sections/hero/QuickLinksStrip";
import HowTrainingIsBuilt from "@/components/sections/features/HowTrainingIsBuilt";
import MyVision from "@/components/sections/features/MyVision";
import TrainingPackages from "@/components/sections/pricing/TrainingPackages";
import ClientReviewsSection from "@/components/sections/features/ClientReviewsSection";
import HomepageApplyCta from "@/components/sections/features/HomepageApplyCta";

export default function HomePage() {
  return (
    <>
      {/* 1. Cinematic Hero */}
      <div id="hero" data-webild-section="HeroCinematic" data-section="hero">
        <HeroCinematic />
      </div>

      {/* 2. Quick Links Strip */}
      <div id="quick-links" data-webild-section="QuickLinksStrip" data-section="quick-links">
        <QuickLinksStrip />
      </div>

      {/* 3. How Your Training Is Built */}
      <div id="how-built-section" data-webild-section="HowTrainingIsBuilt" data-section="features">
        <HowTrainingIsBuilt />
      </div>

      {/* 4. My Vision */}
      <div id="vision-section" data-webild-section="MyVision" data-section="features">
        <MyVision />
      </div>

      {/* 5. Training Packages */}
      <div id="packages-section" data-webild-section="TrainingPackages" data-section="pricing">
        <TrainingPackages />
      </div>

      {/* 6. Client Reviews */}
      <div id="reviews-section" data-webild-section="ClientReviewsSection" data-section="testimonials">
        <ClientReviewsSection />
      </div>

      {/* 7. Apply CTA */}
      <div id="apply-section" data-webild-section="HomepageApplyCta" data-section="cta">
        <HomepageApplyCta />
      </div>
    </>
  );
}
