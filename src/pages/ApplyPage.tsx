import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useSiteForm } from "@/components/kit/submitForm";
import AuroraBackground from "@/components/backgrounds/AuroraBackground";
import {
  Check,
  Send,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Video,
  MapPin,
  Plane,
  Target,
  UserCheck,
  Clock,
  Dumbbell,
  Globe,
  Calendar,
  Building,
} from "lucide-react";

const AVAILABLE_GOAL_OPTIONS = [
  "Lose Weight",
  "Get Leaner & More Defined",
  "Get Stronger",
  "Build Muscle",
  "Build Endurance",
  "Improve Athletic Performance",
  "Build Consistency",
  "Something Else",
];

export default function ApplyPage() {
  const [searchParams] = useSearchParams();
  const form = useSiteForm();

  // Current active step (1, 2, or 3)
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1: Training package
  const initialPackage = searchParams.get("package") || "virtual";
  const [selectedPackage, setSelectedPackage] = useState(initialPackage);

  // Step 2: Goal selection & details
  const initialGoalParam = searchParams.get("goal");
  const availableGoalOptions = AVAILABLE_GOAL_OPTIONS;

  const [selectedGoals, setSelectedGoals] = useState<string[]>(() => {
    if (initialGoalParam) {
      return [initialGoalParam];
    }
    return ["Lose Weight"];
  });

  const [primaryGoal, setPrimaryGoal] = useState<string>(
    initialGoalParam || "Lose Weight"
  );
  const [progressDescription, setProgressDescription] = useState("");
  const [trainingExperience, setTrainingExperience] = useState("");
  const [barriers, setBarriers] = useState("");

  // Conditional fields for Virtual
  const [timeZone, setTimeZone] = useState("EST (UTC-5)");
  const [weeklyDays, setWeeklyDays] = useState("3");
  const [equipmentSetup, setEquipmentSetup] = useState("");

  // Conditional fields for In-Person / Travel
  const [cityCountry, setCityCountry] = useState("");
  const [preferredDates, setPreferredDates] = useState("");
  const [locationType, setLocationType] = useState("Home Gym");

  // Step 3: Contact Info
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [contactMethod, setContactMethod] = useState<"email" | "phone" | "whatsapp" | "sms">("email");

  // Sync search params if navigated directly with query params
  useEffect(() => {
    const pkg = searchParams.get("package");
    if (pkg) setSelectedPackage(pkg);

    const goal = searchParams.get("goal");
    if (goal) {
      const matchedGoal =
        AVAILABLE_GOAL_OPTIONS.find(
          (g) => g.toLowerCase() === goal.toLowerCase()
        ) || goal;
      setSelectedGoals([matchedGoal]);
      setPrimaryGoal(matchedGoal);
    }
  }, [searchParams]);

  const packages = [
    {
      id: "virtual",
      name: "Live Virtual 1:1",
      price: "$560",
      period: "per 4 weeks",
      icon: Video,
      summary:
        "Eight live 45-minute sessions, workouts built around the client’s equipment and goals, and a weekly check-in.",
      badge: "VIRTUAL COACHING",
    },
    {
      id: "in-person",
      name: "Traveling In-Person 1:1",
      price: "From $125",
      period: "per session",
      icon: MapPin,
      summary:
        "In-person 1:1 sessions in cities with confirmed availability.",
      badge: "CONFIRMED CITIES",
    },
    {
      id: "travel",
      name: "Dedicated Travel",
      price: "From $750",
      period: "+ travel expenses",
      icon: Plane,
      summary:
        "Dedicated travel coaching. Confirm dates, scope, and total before payment.",
      badge: "EXCLUSIVE BOOKING",
    },
  ];

  const toggleGoalSelection = (goalName: string) => {
    if (selectedGoals.includes(goalName)) {
      if (selectedGoals.length === 1) return; // keep at least one selected
      const updated = selectedGoals.filter((g) => g !== goalName);
      setSelectedGoals(updated);
      if (primaryGoal === goalName) {
        setPrimaryGoal(updated[0]);
      }
    } else {
      const updated = [...selectedGoals, goalName];
      setSelectedGoals(updated);
    }
  };

  const isPhoneRequired = contactMethod !== "email";

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  return (
    <div className="relative overflow-hidden pt-24 pb-20 px-4 sm:px-6 lg:px-8 space-y-12 text-[#F4EFE6] bg-[#0D0C0B]">
      <AuroraBackground animated soft className="absolute inset-0 -z-10 opacity-30" />
      {/* Page Title & Subtitle */}
      <div className="w-[var(--container)] mx-auto max-w-4xl space-y-4 text-center">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#D6AA58] font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>CONFIDENTIAL CLIENT INTAKE</span>
        </div>
        <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-6xl font-normal tracking-tight text-[#F4EFE6]">
          Apply for Private Coaching
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Private coaching, by application only. Complete the three intake steps below to review availability and protocol alignment.
        </p>
      </div>

      <div className="w-[var(--container)] mx-auto max-w-4xl space-y-8">
        {/* Progress Indicator */}
        <div className="kit-glass p-6 flex flex-col space-y-4 border border-[#F4EFE6]/10 bg-[#121110]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider font-semibold">
              INTAKE PROGRESS — STEP {step} OF 3
            </span>
            <span className="font-mono text-xs text-[#D6AA58] uppercase font-bold">
              {step === 1 && "1. Training Option"}
              {step === 2 && "2. Goals & Intake"}
              {step === 3 && "3. Contact Details"}
            </span>
          </div>

          {/* Step Track */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { num: 1, label: "Choose Training" },
              { num: 2, label: "Tell Us Goals" },
              { num: 3, label: "Contact Info" },
            ].map((s) => {
              const isCurrent = step === s.num;
              const isCompleted = step > s.num;

              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => {
                    if (s.num < step) setStep(s.num as 1 | 2 | 3);
                  }}
                  disabled={s.num > step}
                  className={`flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2 p-3 rounded-xl border font-mono text-xs uppercase tracking-wider transition-all ${
                    isCurrent
                      ? "bg-[#D6AA58]/15 border-[#D6AA58] text-[#F4EFE6] font-semibold"
                      : isCompleted
                      ? "bg-[#161412] border-[#F4EFE6]/20 text-muted-foreground hover:border-[#D6AA58]/40 cursor-pointer"
                      : "bg-[#0D0C0B] border-[#F4EFE6]/10 text-muted-foreground/40 cursor-not-allowed"
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full text-xs font-mono font-bold flex items-center justify-center shrink-0 ${
                      isCurrent
                        ? "bg-[#D6AA58] text-[#0D0C0B]"
                        : isCompleted
                        ? "bg-[#D6AA58]/20 text-[#D6AA58] border border-[#D6AA58]"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {isCompleted ? <Check className="w-3.5 h-3.5" /> : s.num}
                  </div>
                  <span className="truncate hidden sm:inline-block">
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 1: Choose Your Training */}
        {step === 1 && (
          <form onSubmit={handleStep1Submit} className="space-y-8">
            <div className="kit-glass p-6 sm:p-8 space-y-6 border border-[#F4EFE6]/10 bg-[#121110]">
              <div className="flex items-center justify-between border-b border-[#F4EFE6]/10 pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[#D6AA58] font-bold flex items-center gap-2">
                  <UserCheck className="w-4 h-4" />
                  <span>STEP 1: SELECT TRAINING PACKAGE</span>
                </span>
                <span className="font-mono text-xs text-muted-foreground uppercase">
                  Transparent USD Pricing
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {packages.map((pkg) => {
                  const Icon = pkg.icon;
                  const isSelected = selectedPackage === pkg.id;
                  return (
                    <div
                      key={pkg.id}
                      onClick={() => setSelectedPackage(pkg.id)}
                      className={`kit-card p-6 border cursor-pointer transition-all flex flex-col justify-between space-y-6 bg-[#161412] ${
                        isSelected
                          ? "border-[#D6AA58] bg-[#D6AA58]/10 shadow-lg"
                          : "border-[#F4EFE6]/15 hover:border-[#D6AA58]/40"
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="p-2.5 rounded-full bg-[#D6AA58]/15 text-[#D6AA58]">
                            <Icon className="w-5 h-5" />
                          </div>
                          {isSelected ? (
                            <div className="w-6 h-6 rounded-full bg-[#D6AA58] text-[#0D0C0B] flex items-center justify-center">
                              <Check className="w-4 h-4" />
                            </div>
                          ) : (
                            <span className="text-[10px] font-mono text-muted-foreground uppercase px-2 py-0.5 border border-[#F4EFE6]/15 rounded-full">
                              {pkg.badge}
                            </span>
                          )}
                        </div>

                        <div>
                          <h3 className="font-[family-name:var(--font-heading)] font-normal text-xl text-[#F4EFE6]">
                            {pkg.name}
                          </h3>
                          <div className="mt-1 font-[family-name:var(--font-heading)] text-3xl font-normal text-[#D6AA58]">
                            {pkg.price}{" "}
                            <span className="text-xs font-mono text-muted-foreground font-normal">
                              {pkg.period}
                            </span>
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {pkg.summary}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-[#F4EFE6]/10">
                        <span
                          className={`text-xs font-mono font-medium flex items-center gap-1 uppercase ${
                            isSelected ? "text-[#D6AA58]" : "text-muted-foreground"
                          }`}
                        >
                          {isSelected ? "Selected Model" : "Click to Select"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-between px-8 py-4 rounded-full bg-[#D6AA58] text-[#0D0C0B] font-mono font-extrabold text-xs tracking-widest uppercase hover:bg-[#e2b968] transition-all shadow-md"
              >
                <span>CONTINUE TO STEP 2: TELL US YOUR GOALS</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 12"
                  fill="none"
                  className="size-3 shrink-0 ml-3"
                >
                  <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            </div>
          </form>
        )}

        {/* Step 2: Tell Us Your Goals */}
        {step === 2 && (
          <form onSubmit={handleStep2Submit} className="space-y-8">
            <div className="kit-glass p-6 sm:p-8 space-y-6 border border-[#F4EFE6]/10 bg-[#121110]">
              <div className="flex items-center justify-between border-b border-[#F4EFE6]/10 pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[#D6AA58] font-bold flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  <span>STEP 2: CLIENT PROFILE & GOALS</span>
                </span>
                <span className="font-mono text-xs text-muted-foreground uppercase">
                  Confidential
                </span>
              </div>

              {/* Goal Chips Multi-Select */}
              <div className="space-y-3">
                <label className="font-mono text-xs uppercase text-muted-foreground font-semibold block">
                  Select All Applicable Goals *
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {availableGoalOptions.map((goalName) => {
                    const isChecked = selectedGoals.includes(goalName);
                    return (
                      <button
                        key={goalName}
                        type="button"
                        onClick={() => toggleGoalSelection(goalName)}
                        className={`px-4 py-2.5 rounded-full text-xs font-mono font-semibold transition-all flex items-center gap-2 border ${
                          isChecked
                            ? "bg-[#D6AA58] text-[#0D0C0B] border-[#D6AA58] shadow-md"
                            : "bg-[#161412] text-muted-foreground border-[#F4EFE6]/15 hover:border-[#D6AA58]/50"
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5" />}
                        <span>{goalName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Primary Goal Dropdown */}
              <div className="space-y-2">
                <label className="font-mono text-xs uppercase text-muted-foreground font-semibold block">
                  Primary Physical Goal *
                </label>
                <select
                  value={primaryGoal}
                  onChange={(e) => setPrimaryGoal(e.target.value)}
                  className="w-full px-4 py-3 bg-[#161412] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors rounded-lg"
                >
                  {availableGoalOptions.map((g) => (
                    <option key={g} value={g} className="bg-[#161412] text-[#F4EFE6]">
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              {/* Progress Description */}
              <div className="space-y-2">
                <label className="font-mono text-xs uppercase text-muted-foreground font-semibold block">
                  What does progress look like to you? *
                </label>
                <textarea
                  required
                  value={progressDescription}
                  onChange={(e) => setProgressDescription(e.target.value)}
                  rows={3}
                  placeholder="Describe your ideal physical outcome, feeling, or benchmark..."
                  className="w-full px-4 py-3 bg-[#161412] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors rounded-lg"
                />
              </div>

              {/* Training Experience */}
              <div className="space-y-2">
                <label className="font-mono text-xs uppercase text-muted-foreground font-semibold block">
                  Past & Current Training Experience *
                </label>
                <textarea
                  required
                  value={trainingExperience}
                  onChange={(e) => setTrainingExperience(e.target.value)}
                  rows={3}
                  placeholder="e.g. Home dumbbell strength, body composition, athletic performance"
                  className="w-full px-4 py-3 bg-[#161412] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors rounded-lg"
                />
              </div>

              {/* Main Barriers */}
              <div className="space-y-2">
                <label className="font-mono text-xs uppercase text-muted-foreground font-semibold block">
                  Main Barriers or Obstacles *
                </label>
                <textarea
                  required
                  value={barriers}
                  onChange={(e) => setBarriers(e.target.value)}
                  rows={2}
                  placeholder="e.g. Work travel schedule, past shoulder discomfort, accountability..."
                  className="w-full px-4 py-3 bg-[#161412] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors rounded-lg"
                />
              </div>

              {/* Conditional Section Based on Package */}
              <div className="pt-4 border-t border-[#F4EFE6]/10 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase text-[#D6AA58] font-bold flex items-center gap-2">
                    {selectedPackage === "virtual" ? (
                      <Clock className="w-4 h-4" />
                    ) : (
                      <Globe className="w-4 h-4" />
                    )}
                    <span>
                      {selectedPackage === "virtual"
                        ? "VIRTUAL LOGISTICS & EQUIPMENT"
                        : "LOCATION & TRAVEL DETAILS"}
                    </span>
                  </span>
                </div>

                {selectedPackage === "virtual" ? (
                  /* Virtual Conditional Fields */
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="font-mono text-xs uppercase text-muted-foreground font-semibold block">
                        Time Zone *
                      </label>
                      <input
                        type="text"
                        required
                        value={timeZone}
                        onChange={(e) => setTimeZone(e.target.value)}
                        placeholder="EST (UTC-5)"
                        className="w-full px-4 py-3 bg-[#161412] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors rounded-lg"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="font-mono text-xs uppercase text-muted-foreground font-semibold block">
                        Available Days Per Week *
                      </label>
                      <select
                        value={weeklyDays}
                        onChange={(e) => setWeeklyDays(e.target.value)}
                        className="w-full px-4 py-3 bg-[#161412] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors rounded-lg"
                      >
                        <option value="2" className="bg-[#161412] text-[#F4EFE6]">2 Days / Week</option>
                        <option value="3" className="bg-[#161412] text-[#F4EFE6]">3 Days / Week</option>
                        <option value="4" className="bg-[#161412] text-[#F4EFE6]">4 Days / Week</option>
                        <option value="5+" className="bg-[#161412] text-[#F4EFE6]">5+ Days / Week</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2 space-y-2">
                      <label className="font-mono text-xs uppercase text-muted-foreground font-semibold flex items-center gap-1.5">
                        <Dumbbell className="w-3.5 h-3.5 text-[#D6AA58]" />
                        <span>Available Equipment *</span>
                      </label>
                      <textarea
                        required
                        value={equipmentSetup}
                        onChange={(e) => setEquipmentSetup(e.target.value)}
                        rows={2}
                        placeholder="e.g. 2 pairs of dumbbells (20lb & 35lb), resistance bands, workout bench..."
                        className="w-full px-4 py-3 bg-[#161412] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors rounded-lg"
                      />
                    </div>
                  </div>
                ) : (
                  /* In-Person / Travel Conditional Fields */
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="font-mono text-xs uppercase text-muted-foreground font-semibold flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#D6AA58]" />
                        <span>Location (City & Country) *</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={cityCountry}
                        onChange={(e) => setCityCountry(e.target.value)}
                        placeholder="e.g. London, UK or New York, US"
                        className="w-full px-4 py-3 bg-[#161412] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors rounded-lg"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="font-mono text-xs uppercase text-muted-foreground font-semibold flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#D6AA58]" />
                        <span>Preferred Dates / Timeframe *</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={preferredDates}
                        onChange={(e) => setPreferredDates(e.target.value)}
                        placeholder="e.g. Next month or Oct 12-24"
                        className="w-full px-4 py-3 bg-[#161412] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors rounded-lg"
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-2">
                      <label className="font-mono text-xs uppercase text-muted-foreground font-semibold flex items-center gap-1.5">
                        <Building className="w-3.5 h-3.5 text-[#D6AA58]" />
                        <span>Training Location Type *</span>
                      </label>
                      <select
                        value={locationType}
                        onChange={(e) => setLocationType(e.target.value)}
                        className="w-full px-4 py-3 bg-[#161412] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors rounded-lg"
                      >
                        <option value="Home Gym" className="bg-[#161412] text-[#F4EFE6]">Home Gym</option>
                        <option value="Hotel Gym" className="bg-[#161412] text-[#F4EFE6]">Hotel / Resort Gym</option>
                        <option value="Private Facility" className="bg-[#161412] text-[#F4EFE6]">Private Training Facility</option>
                        <option value="Outdoor / Other" className="bg-[#161412] text-[#F4EFE6]">Outdoor / Other Location</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-6 py-3.5 rounded-full bg-[#161412] border border-[#F4EFE6]/20 text-[#F4EFE6] font-mono text-xs uppercase tracking-wider font-bold hover:border-[#D6AA58] hover:text-[#D6AA58] transition-all"
              >
                <span>Back to Step 1</span>
              </button>

              <button
                type="submit"
                className="inline-flex items-center justify-between px-8 py-4 rounded-full bg-[#D6AA58] text-[#0D0C0B] font-mono font-extrabold text-xs tracking-widest uppercase hover:bg-[#e2b968] transition-all shadow-md"
              >
                <span>CONTINUE TO STEP 3: CONTACT INFO</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 12"
                  fill="none"
                  className="size-3 shrink-0 ml-3"
                >
                  <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Contact Information */}
        {step === 3 && (
          <div className="kit-glass p-6 sm:p-10 border border-[#F4EFE6]/10 bg-[#121110] relative isolate">
            {form.sent ? (
              <div className="py-12 text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-[#D6AA58]/20 border border-[#D6AA58] text-[#D6AA58] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-3 max-w-xl mx-auto">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#D6AA58] font-bold">
                    CONFIRMATION
                  </span>
                  <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-normal text-[#F4EFE6]">
                    Application Received
                  </h2>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    Application received. I’ll review your goals and availability and follow up about next steps.
                  </p>
                </div>
                <div className="pt-6">
                  <Link
                    to="/"
                    className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#D6AA58] text-[#0D0C0B] font-mono font-extrabold text-xs tracking-widest uppercase hover:bg-[#e2b968] transition-all shadow-md"
                  >
                    <span>RETURN TO HOMEPAGE</span>
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={form.onSubmit} className="space-y-8">
                {form.honeypot}

                {/* Hidden form data payload */}
                <input type="hidden" name="training_package" value={selectedPackage} />
                <input type="hidden" name="selected_goals" value={selectedGoals.join(", ")} />
                <input type="hidden" name="primary_goal" value={primaryGoal} />
                <input type="hidden" name="progress_description" value={progressDescription} />
                <input type="hidden" name="training_experience" value={trainingExperience} />
                <input type="hidden" name="barriers" value={barriers} />
                {selectedPackage === "virtual" ? (
                  <>
                    <input type="hidden" name="time_zone" value={timeZone} />
                    <input type="hidden" name="weekly_days" value={weeklyDays} />
                    <input type="hidden" name="equipment_setup" value={equipmentSetup} />
                  </>
                ) : (
                  <>
                    <input type="hidden" name="city_country" value={cityCountry} />
                    <input type="hidden" name="preferred_dates" value={preferredDates} />
                    <input type="hidden" name="location_type" value={locationType} />
                  </>
                )}

                <div className="flex items-center justify-between border-b border-[#F4EFE6]/10 pb-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#D6AA58] font-bold flex items-center gap-2">
                    <UserCheck className="w-4 h-4" />
                    <span>STEP 3: CONTACT INFORMATION</span>
                  </span>
                  <span className="font-mono text-xs text-muted-foreground uppercase">
                    Complete Privacy
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-mono text-xs uppercase text-muted-foreground font-semibold block">
                      First Name / Initials *
                    </label>
                    <input
                      type="text"
                      name="first_name"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="e.g. M. K. or Marcus"
                      className="w-full px-4 py-3 bg-[#161412] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors rounded-lg"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="font-mono text-xs uppercase text-muted-foreground font-semibold block">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="last_name"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="e.g. Vance"
                      className="w-full px-4 py-3 bg-[#161412] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors rounded-lg"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-mono text-xs uppercase text-muted-foreground font-semibold block">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder=""
                      className="w-full px-4 py-3 bg-[#161412] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors rounded-lg"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="font-mono text-xs uppercase text-muted-foreground font-semibold block">
                      Preferred Contact Method *
                    </label>
                    <select
                      name="contact_method"
                      value={contactMethod}
                      onChange={(e) =>
                        setContactMethod(
                          e.target.value as "email" | "phone" | "whatsapp" | "sms"
                        )
                      }
                      className="w-full px-4 py-3 bg-[#161412] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors rounded-lg"
                    >
                      <option value="email" className="bg-[#161412] text-[#F4EFE6]">Email</option>
                      <option value="phone" className="bg-[#161412] text-[#F4EFE6]">Phone Call</option>
                      <option value="whatsapp" className="bg-[#161412] text-[#F4EFE6]">WhatsApp</option>
                      <option value="sms" className="bg-[#161412] text-[#F4EFE6]">SMS Text</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="font-mono text-xs uppercase text-muted-foreground font-semibold flex items-center justify-between">
                    <span>
                      Phone Number {isPhoneRequired ? "*" : "(Optional for email)"}
                    </span>
                    {isPhoneRequired && (
                      <span className="text-[#D6AA58] text-[10px]">Required for {contactMethod}</span>
                    )}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required={isPhoneRequired}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder=""
                    className="w-full px-4 py-3 bg-[#161412] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors rounded-lg"
                  />
                </div>

                {form.failed && (
                  <div className="flex items-center gap-2 text-xs font-mono text-red-400 bg-red-500/10 p-3 border border-red-500/20 rounded-lg">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{form.error || "Submission failed. Please check required fields and retry."}</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#F4EFE6]/10">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#161412] border border-[#F4EFE6]/20 text-[#F4EFE6] font-mono text-xs uppercase tracking-wider font-bold hover:border-[#D6AA58] hover:text-[#D6AA58] transition-all"
                  >
                    <span>Back to Step 2</span>
                  </button>

                  <button
                    type="submit"
                    disabled={form.sending}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#D6AA58] text-[#0D0C0B] font-mono font-extrabold text-xs tracking-widest uppercase hover:bg-[#e2b968] transition-all shadow-md disabled:opacity-50"
                  >
                    <Send className="w-4 h-4 shrink-0" />
                    <span>
                      {form.sending
                        ? "SUBMITTING APPLICATION..."
                        : "SUBMIT MY TRAINING APPLICATION"}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}