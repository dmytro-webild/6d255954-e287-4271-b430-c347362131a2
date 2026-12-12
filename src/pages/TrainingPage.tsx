import { Link } from "react-router-dom";
import TrainingPackages from "@/components/sections/pricing/TrainingPackages";
import { Dumbbell, ShieldCheck, Zap, ArrowUpRight } from "lucide-react";

export default function TrainingPage() {
  return (
    <div className="pt-24 pb-16 space-y-20">
      {/* Page Header */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="w-[var(--container)] mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#244BE8]/40 bg-[#244BE8]/10 text-[#244BE8] text-xs font-mono uppercase tracking-widest font-semibold">
            PROGRAMMING & PACKAGES
          </div>
          <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground max-w-4xl">
            Private 1:1 Training Models
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Custom physical programming engineered around your available equipment, schedule, and physical target. Direct, focused, and personalized.
          </p>
        </div>
      </section>

      {/* Package Specs */}
      <TrainingPackages />

      {/* Equipment Adaptability Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-[#14161f] border-y border-border/30">
        <div className="w-[var(--container)] mx-auto space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#244BE8] font-bold">
              EQUIPMENT INTEGRATION ARCHITECTURE
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-foreground">
              Built for your environment, wherever you are.
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed">
              You do not need a commercial weight room to achieve progressive overload. Programs adapt seamlessly to your exact gear.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-card border border-border/50 space-y-4">
              <Dumbbell className="w-8 h-8 text-[#244BE8]" />
              <h3 className="font-heading text-xl font-bold text-foreground">
                Home Dumbbells & Kettlebells
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Single or double pair setups. Optimized exercise selection, mechanical advantage adjustments, and precise tempo cueing.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-card border border-border/50 space-y-4">
              <Zap className="w-8 h-8 text-[#244BE8]" />
              <h3 className="font-heading text-xl font-bold text-foreground">
                Hotel & Travel Gyms
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Adaptive exercise swapping for variable cable machines, fixed barbells, or limited cardio equipment while on the road.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-card border border-border/50 space-y-4">
              <ShieldCheck className="w-8 h-8 text-[#244BE8]" />
              <h3 className="font-heading text-xl font-bold text-foreground">
                Full Private Facilities
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Complete periodization for full barbell setups, power racks, specialty bars, and heavy resistance equipment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="w-[var(--container)] mx-auto p-12 rounded-3xl bg-card border border-[#244BE8]/40 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-foreground">
              Ready to submit your application?
            </h3>
            <p className="text-sm text-muted-foreground">
              Select your package and complete the 2-minute client profile intake.
            </p>
          </div>
          <Link
            to="/apply"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#244BE8] text-white font-medium hover:bg-[#1f40cd] transition-all shadow-lg shadow-[#244BE8]/30 shrink-0"
          >
            <span>Apply Now</span>
            <ArrowUpRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
