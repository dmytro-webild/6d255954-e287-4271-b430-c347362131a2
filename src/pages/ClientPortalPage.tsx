import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Calendar,
  Clock,
  Video,
  CheckCircle2,
  Sparkles,
  CreditCard,
  UserCheck,
  Target,
  BarChart3,
  FileText,
  Upload,
  Trash2,
  Lock,
  ChevronRight,
  Brain,
  Send,
  ExternalLink,
  Info,
  RefreshCw,
  Sliders,
  Receipt,
} from "lucide-react";

type TabType =
  | "sessions"
  | "weekly-plan"
  | "progress"
  | "checkin"
  | "vision"
  | "coach-brief"
  | "stripe-payment"
  | "integrations";

export default function ClientPortalPage() {
  const [searchParams] = useSearchParams();

  const initialParam = searchParams.get("tab");
  const validTabs: TabType[] = [
    "sessions",
    "weekly-plan",
    "progress",
    "checkin",
    "vision",
    "coach-brief",
    "stripe-payment",
    "integrations",
  ];
  const initialTab: TabType = validTabs.includes(initialParam as TabType)
    ? (initialParam as TabType)
    : "sessions";

  const [activeTab, setActiveTab] = useState<TabType>(initialTab);

  // Mode: Client view vs Coach view
  const [userRole, setUserRole] = useState<"client" | "coach">("client");

  // Mock Client Intake / Profile State
  const [clientData] = useState({
    name: "Marcus Vance",
    email: "",
    package: "Live Virtual 1:1 ($560 / 4 weeks)",
    primaryGoal: "Get Stronger & Leaner",
    selectedGoals: ["Get Stronger", "Get Leaner & More Defined", "Build Consistency"],
    timeZone: "EST (UTC-5)",
    weeklyFrequency: "3 Days / Week",
    equipment: "PowerBlock Adjustable Dumbbells, Adjustable Bench, Resistance Bands",
    barriers: "Frequent executive work trips, past minor shoulder impingement",
    startDate: "Monday, October 14, 2024",
    status: "Active — Paid via Stripe (Cycle #2)",
  });

  // --- MY VISION PORTAL STATE ---
  const [visionPhotoChoice, setVisionPhotoChoice] = useState<
    "none" | "upload" | "no-photo" | "skip"
  >("none");
  const [consentChecked, setConsentChecked] = useState(false);
  const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState<string | null>(null);
  const [isGeneratingAiVisual, setIsGeneratingAiVisual] = useState(false);
  const [aiVisualGenerated, setAiVisualGenerated] = useState(false);

  // --- CHECK-IN FORM STATE ---
  const [checkinData, setCheckinData] = useState({
    workoutsCompleted: "3",
    energyLevel: "8",
    nutritionAdherence: "9",
    sleepHours: "7.5",
    jointDiscomfort: "None — shoulder felt stable during incline dumbbell presses",
    notes: "Felt strong on Day 2 strength work. Ready to increase load on Bulgarian split squats.",
  });
  const [checkinSubmitted, setCheckinSubmitted] = useState(false);
  const [isAiAnalyzingCheckin, setIsAiAnalyzingCheckin] = useState(false);

  // --- STRIPE SIMULATION STATE ---
  const [paymentStatus, setPaymentStatus] = useState<"unpaid" | "processing" | "paid">("paid");
  const [customInvoiceAmount, setCustomInvoiceAmount] = useState("1250");
  const [customInvoiceNotes, setCustomInvoiceNotes] = useState(
    "Dedicated Travel Stop — London (3-day intensive protocol + travel stipend)"
  );
  const [simulatedReceiptSent, setSimulatedReceiptSent] = useState(false);

  // Handle Photo File Upload
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setUploadedPhotoUrl(url);
      setVisionPhotoChoice("upload");
    }
  };

  const handleGenerateAiGoal = () => {
    setIsGeneratingAiVisual(true);
    setTimeout(() => {
      setIsGeneratingAiVisual(false);
      setAiVisualGenerated(true);
    }, 1200);
  };

  const handleDeletePhoto = () => {
    setUploadedPhotoUrl(null);
    setConsentChecked(false);
    setAiVisualGenerated(false);
    setVisionPhotoChoice("none");
  };

  const handleCheckinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAiAnalyzingCheckin(true);
    setTimeout(() => {
      setIsAiAnalyzingCheckin(false);
      setCheckinSubmitted(true);
    }, 1000);
  };

  const handleStripePay = () => {
    setPaymentStatus("processing");
    setTimeout(() => {
      setPaymentStatus("paid");
      setSimulatedReceiptSent(true);
    }, 1500);
  };

  return (
    <section className="relative pt-28 pb-20 text-foreground">
      {/* Background Soft Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D6AA58]/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="w-[var(--container)] mx-auto space-y-8">
        {/* Main Glass Section Container */}
        <div className="kit-glass flex flex-col p-6 sm:p-8 lg:p-10 space-y-8">
          {/* Section Header Tag & Title */}
          <div className="space-y-4 border-b border-border/40 pb-6">
            <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase text-[#D6AA58]">
              <span className="size-2 rounded-full bg-[#D6AA58] animate-pulse" />
              <span>PRIVATE CLIENT AREA & WORKFLOWS</span>
            </div>
            
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-[length:var(--text-h2)] font-heading font-semibold leading-[1.05] tracking-[-0.045em] text-foreground uppercase">
                  Client Portal
                </h1>
                <p className="mt-2 text-[length:var(--text-body)] font-sans text-muted-foreground max-w-2xl">
                  Client ID #8492 — Protocol: {clientData.package}
                </p>
              </div>

              {/* View Mode Switcher */}
              <div className="flex items-center gap-3 kit-card border border-border/40 p-2 self-start md:self-auto">
                <span className="font-mono text-xs text-muted-foreground uppercase px-2">View:</span>
                <button
                  onClick={() => setUserRole("client")}
                  className={`btn-secondary text-xs px-3 py-1.5 font-mono ${
                    userRole === "client" ? "bg-[#D6AA58] text-white" : ""
                  }`}
                >
                  Client Dashboard
                </button>
                <button
                  onClick={() => setUserRole("coach")}
                  className={`btn-secondary text-xs px-3 py-1.5 font-mono ${
                    userRole === "coach" ? "bg-[#D6AA58] text-white" : ""
                  }`}
                >
                  Coach Brief & AI Workspace
                </button>
              </div>
            </div>
          </div>

          {/* Navigation Tabs Bar */}
          <div className="flex flex-wrap items-center gap-2 border-b border-border/40 pb-6">
            {[
              { id: "sessions", label: "Upcoming Sessions", icon: Calendar },
              { id: "weekly-plan", label: "Weekly Plan", icon: FileText },
              { id: "progress", label: "Progress Tracking", icon: BarChart3 },
              { id: "checkin", label: "Weekly Check-in", icon: Target },
              { id: "vision", label: "My Vision Portal", icon: Sparkles },
              { id: "coach-brief", label: "Coach Brief & AI", icon: Brain },
              { id: "stripe-payment", label: "Stripe & Invoicing", icon: CreditCard },
              { id: "integrations", label: "External Connections", icon: ExternalLink },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all border ${
                    isActive
                      ? "bg-[#D6AA58] text-white border-[#D6AA58]"
                      : "kit-card text-muted-foreground hover:text-foreground border-border/40 hover:border-border"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: UPCOMING SESSIONS */}
          {activeTab === "sessions" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-heading text-2xl font-semibold text-foreground tracking-tight">
                    Scheduled 1:1 Sessions
                  </h2>
                  <p className="font-mono text-xs text-muted-foreground mt-1">
                    Direct live virtual 45-minute training calls & in-person travel stops.
                  </p>
                </div>
                <div className="px-3 py-1.5 kit-card border border-[#D6AA58]/40 text-[#D6AA58] font-mono text-xs font-bold uppercase tracking-wider self-start sm:self-auto">
                  2 Sessions Remaining This Cycle
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Session 1 Card */}
                <div className="kit-card border border-[#D6AA58]/60 p-6 sm:p-8 space-y-6 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 px-2.5 py-1 bg-[#D6AA58]/20 text-[#D6AA58] font-mono text-xs font-bold uppercase tracking-wider">
                        <Video className="w-3.5 h-3.5" />
                        <span>LIVE VIRTUAL 1:1</span>
                      </div>
                      <span className="font-mono text-xs text-emerald-400 font-semibold flex items-center gap-1 uppercase">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>CONFIRMED</span>
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-heading text-xl font-semibold text-foreground">
                        Upper Body Hypertrophy & Shoulder Stability
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-[#D6AA58]" />
                          <span>Thursday, Oct 17 @ 08:30 AM EST</span>
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-[#D6AA58]" />
                          <span>45 Min</span>
                        </span>
                      </div>
                    </div>

                    <div className="p-4 bg-background border border-border/40 font-mono text-xs text-muted-foreground space-y-1">
                      <span className="text-[10px] text-[#D6AA58] uppercase font-bold block">
                        PRE-SESSION READINESS:
                      </span>
                      <p>Have 25lb & 35lb PowerBlocks ready, bench flat, water bottle & resistance band nearby.</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                    <button
                      onClick={() => alert("Launching encrypted Video Room simulation...")}
                      className="btn-primary w-full sm:flex-1 justify-center py-3.5"
                    >
                      <Video className="w-4 h-4" />
                      <span className="btn-label">Join Encrypted Call</span>
                    </button>
                    <button
                      onClick={() => alert("Reschedule request sent to coach.")}
                      className="btn-secondary w-full sm:w-auto justify-center py-3.5 px-6"
                    >
                      <span className="btn-label">Reschedule</span>
                    </button>
                  </div>
                </div>

                {/* Session 2 Card */}
                <div className="kit-card border border-border/40 p-6 sm:p-8 space-y-6 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 px-2.5 py-1 bg-purple-500/10 text-purple-400 font-mono text-xs font-bold uppercase tracking-wider">
                        <Video className="w-3.5 h-3.5" />
                        <span>LIVE VIRTUAL 1:1</span>
                      </div>
                      <span className="font-mono text-xs text-muted-foreground uppercase">UPCOMING</span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-heading text-xl font-semibold text-foreground">
                        Lower Body Power & Posterior Chain
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-[#D6AA58]" />
                          <span>Saturday, Oct 19 @ 09:00 AM EST</span>
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-[#D6AA58]" />
                          <span>45 Min</span>
                        </span>
                      </div>
                    </div>

                    <div className="p-4 bg-background border border-border/40 font-mono text-xs text-muted-foreground space-y-1">
                      <span className="text-[10px] text-[#D6AA58] uppercase font-bold block">
                        FOCUS BENCHMARKS:
                      </span>
                      <p>Bulgarian split squat load progression + Tempo RDL eccentric control.</p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      disabled
                      className="btn-secondary w-full justify-center py-3.5 opacity-60 cursor-not-allowed"
                    >
                      <Clock className="w-4 h-4" />
                      <span>Opens 15 Min Before Session</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: WEEKLY PLAN */}
          {activeTab === "weekly-plan" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/40 pb-4">
                <div>
                  <h2 className="font-heading text-2xl font-semibold text-foreground tracking-tight">
                    Week 3 Protocol — Strength & Recomposition
                  </h2>
                  <p className="font-mono text-xs text-muted-foreground mt-1">
                    Tailored to your equipment: Dumbbells, Bench & Band setup.
                  </p>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-[#D6AA58] font-bold uppercase">
                  <Sparkles className="w-4 h-4" />
                  <span>Coach Approved</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    day: "Day 1 — Upper Body Strength",
                    focus: "Incline Press & Heavy Row",
                    exercises: [
                      "A1. Incline Dumbbell Bench Press — 4 sets x 8 reps @ 35lbs (Tempo 3-1-1)",
                      "A2. Chest-Supported DB Row — 4 sets x 10 reps @ 35lbs",
                      "B1. Standing DB Shoulder Press — 3 sets x 10 reps @ 25lbs",
                      "B2. Face Pulls (Band) — 3 sets x 15 reps",
                    ],
                    habits: "3.5L Water | 8,000 Steps",
                  },
                  {
                    day: "Day 2 — Zone 2 & Core Mobility",
                    focus: "Cardiovascular Engine & Shoulder Health",
                    exercises: [
                      "30 Min Incline Ruck Walk / Treadmill Zone 2 Cardio",
                      "Deadbug Core Iso-Holds — 3 sets x 45s",
                      "Band Y-T-W Shoulder Scapular Circuit — 3 sets",
                    ],
                    habits: "3.5L Water | 10,000 Steps",
                  },
                  {
                    day: "Day 3 — Lower Body Density",
                    focus: "Quad & Glute Hypertrophy",
                    exercises: [
                      "A1. DB Bulgarian Split Squat — 4 sets x 8 reps/leg @ 25lbs",
                      "A2. DB Roman Deadlift — 4 sets x 10 reps @ 35lbs (Slight knee bend)",
                      "B1. DB Goblet Squat — 3 sets x 12 reps @ 35lbs",
                      "B2. Single-Leg Calf Raise — 3 sets x 15 reps",
                    ],
                    habits: "3.5L Water | 8,000 Steps",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="kit-card border border-border/40 p-6 space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="font-mono text-xs uppercase text-[#D6AA58] font-bold tracking-wider">
                        {item.day}
                      </div>
                      <h3 className="font-heading text-lg font-semibold text-foreground">
                        {item.focus}
                      </h3>
                      <div className="pt-3 border-t border-border/30 space-y-2">
                        <span className="text-[10px] font-mono text-muted-foreground uppercase font-semibold block">
                          PRESCRIBED EXERCISES:
                        </span>
                        <ul className="space-y-1.5">
                          {item.exercises.map((ex, i) => (
                            <li key={i} className="text-xs text-foreground/90 font-mono leading-relaxed">
                              • {ex}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-border/30 font-mono text-[11px] text-[#D6AA58] font-semibold uppercase">
                      DAILY TARGET: {item.habits}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PROGRESS TRACKING */}
          {activeTab === "progress" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-heading text-2xl font-semibold text-foreground tracking-tight">
                    Body & Strength Metrics
                  </h2>
                  <p className="font-mono text-xs text-muted-foreground mt-1">
                    Tracked over 6-week cycle baseline.
                  </p>
                </div>
                <span className="font-mono text-xs text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1.5 border border-emerald-500/20 uppercase tracking-wider self-start sm:self-auto">
                  +14.5% Strength Gain
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="kit-card border border-border/40 p-6 space-y-3">
                  <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider block">Fat Loss / Body Comp</span>
                  <div className="font-heading text-3xl sm:text-4xl font-semibold text-[#D6AA58]">-3.4 LBS</div>
                  <p className="text-xs text-muted-foreground font-sans">Waist down 0.75 in while preserving lean mass.</p>
                </div>

                <div className="kit-card border border-border/40 p-6 space-y-3">
                  <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider block">Incline DB Press PR</span>
                  <div className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">35 LBS x 8</div>
                  <p className="text-xs text-emerald-400 font-mono">+10 lbs over initial baseline evaluation.</p>
                </div>

                <div className="kit-card border border-border/40 p-6 space-y-3">
                  <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider block">Protocol Adherence</span>
                  <div className="font-heading text-3xl sm:text-4xl font-semibold text-[#D6AA58]">96%</div>
                  <p className="text-xs text-muted-foreground font-sans">11 of 12 workouts completed on schedule.</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: WEEKLY CHECK-IN FORM */}
          {activeTab === "checkin" && (
            <div className="max-w-3xl mx-auto kit-card border border-border/40 p-6 sm:p-10 space-y-6">
              <div className="flex items-center justify-between border-b border-border/40 pb-4">
                <div>
                  <div className="font-mono text-xs uppercase text-[#D6AA58] font-bold tracking-wider">
                    WEEKLY PROTOCOL CHECK-IN
                  </div>
                  <h2 className="font-heading text-2xl font-semibold text-foreground tracking-tight mt-1">
                    Submit Week 3 Progress & Feedback
                  </h2>
                </div>
                <span className="font-mono text-xs text-muted-foreground uppercase">Confidential Intake</span>
              </div>

              {checkinSubmitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 bg-[#D6AA58]/20 text-[#D6AA58] border border-[#D6AA58] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-foreground">
                    Check-in Submitted & AI Analyzed
                  </h3>
                  <p className="text-sm font-sans text-muted-foreground max-w-md mx-auto leading-relaxed">
                    Your response has been logged. The AI Coach Brief system generated load adjustment recommendations for Week 4.
                  </p>
                  <div className="pt-4">
                    <button
                      onClick={() => setActiveTab("coach-brief")}
                      className="btn-primary py-3.5 px-8"
                    >
                      <span className="btn-label">View AI Coach Summary & Adjustments</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCheckinSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="font-mono text-xs uppercase text-muted-foreground font-semibold block">
                        Workouts Completed This Week (0-5) *
                      </label>
                      <select
                        value={checkinData.workoutsCompleted}
                        onChange={(e) =>
                          setCheckinData({ ...checkinData, workoutsCompleted: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-[#111318] border border-border/60 text-foreground font-mono text-sm focus:border-[#D6AA58] focus:outline-none"
                      >
                        <option value="1">1 Workout</option>
                        <option value="2">2 Workouts</option>
                        <option value="3">3 Workouts</option>
                        <option value="4">4 Workouts</option>
                        <option value="5">5 Workouts</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="font-mono text-xs uppercase text-muted-foreground font-semibold block">
                        Overall Energy Rating (1-10) *
                      </label>
                      <select
                        value={checkinData.energyLevel}
                        onChange={(e) =>
                          setCheckinData({ ...checkinData, energyLevel: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-[#111318] border border-border/60 text-foreground font-mono text-sm focus:border-[#D6AA58] focus:outline-none"
                      >
                        <option value="6">6 / 10 — Moderate</option>
                        <option value="7">7 / 10 — Good</option>
                        <option value="8">8 / 10 — High Energy</option>
                        <option value="9">9 / 10 — Excellent</option>
                        <option value="10">10 / 10 — Peak Readiness</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="font-mono text-xs uppercase text-muted-foreground font-semibold block">
                      Joint Readiness & Recovery Notes *
                    </label>
                    <textarea
                      required
                      value={checkinData.jointDiscomfort}
                      onChange={(e) =>
                        setCheckinData({ ...checkinData, jointDiscomfort: e.target.value })
                      }
                      rows={2}
                      className="w-full px-4 py-3 bg-[#111318] border border-border/60 text-foreground font-mono text-sm focus:border-[#D6AA58] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="font-mono text-xs uppercase text-muted-foreground font-semibold block">
                      Additional Notes for Coach *
                    </label>
                    <textarea
                      required
                      value={checkinData.notes}
                      onChange={(e) =>
                        setCheckinData({ ...checkinData, notes: e.target.value })
                      }
                      rows={3}
                      className="w-full px-4 py-3 bg-[#111318] border border-border/60 text-foreground font-mono text-sm focus:border-[#D6AA58] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isAiAnalyzingCheckin}
                    className="btn-primary w-full py-4 justify-center disabled:opacity-50"
                  >
                    {isAiAnalyzingCheckin ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span className="btn-label">Running AI Weekly Check-in Analysis...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span className="btn-label">Submit Weekly Check-In</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          )}

          {/* TAB 5: MY VISION PORTAL — PRIVATE CLIENT EDITION */}
          {activeTab === "vision" && (
            <div className="space-y-8">
              <div className="kit-card border border-[#D6AA58]/60 p-8 text-foreground space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D6AA58]/20 text-[#D6AA58] font-mono text-xs uppercase tracking-wider font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>MY VISION PORTAL — PRIVATE EDITION</span>
                </div>
                <h2 className="font-heading text-3xl font-semibold text-foreground tracking-tight">
                  Faceless Goal Management & AI Visualization
                </h2>
                <p className="font-sans text-muted-foreground text-sm max-w-2xl leading-relaxed">
                  Upload a private progress photo, generate an illustrative AI goal visualization, or manage your focus targets without any photo upload. All photos remain 100% private and encrypted.
                </p>
              </div>

              {/* Photo Choice Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button
                  onClick={() => setVisionPhotoChoice("upload")}
                  className={`p-6 kit-card border text-left transition-all space-y-3 ${
                    visionPhotoChoice === "upload"
                      ? "border-[#D6AA58] bg-[#D6AA58]/10 text-foreground"
                      : "border-border/40 hover:border-[#D6AA58]/40"
                  }`}
                >
                  <Upload className="w-6 h-6 text-[#D6AA58]" />
                  <h3 className="font-heading font-semibold text-base">Option A: Use My Photo</h3>
                  <p className="font-sans text-xs text-muted-foreground">
                    Upload a private baseline photo for AI goal visualization overlay.
                  </p>
                </button>

                <button
                  onClick={() => {
                    setVisionPhotoChoice("no-photo");
                    handleGenerateAiGoal();
                  }}
                  className={`p-6 kit-card border text-left transition-all space-y-3 ${
                    visionPhotoChoice === "no-photo"
                      ? "border-[#D6AA58] bg-[#D6AA58]/10 text-foreground"
                      : "border-border/40 hover:border-[#D6AA58]/40"
                  }`}
                >
                  <Sparkles className="w-6 h-6 text-[#D6AA58]" />
                  <h3 className="font-heading font-semibold text-base">Option B: Create Without Photo</h3>
                  <p className="font-sans text-xs text-muted-foreground">
                    Generate illustrative target milestone graphics based purely on metric targets.
                  </p>
                </button>

                <button
                  onClick={() => setVisionPhotoChoice("skip")}
                  className={`p-6 kit-card border text-left transition-all space-y-3 ${
                    visionPhotoChoice === "skip"
                      ? "border-[#D6AA58] bg-[#D6AA58]/10 text-foreground"
                      : "border-border/40 hover:border-[#D6AA58]/40"
                  }`}
                >
                  <Lock className="w-6 h-6 text-muted-foreground" />
                  <h3 className="font-heading font-semibold text-base">Option C: Skip for Now</h3>
                  <p className="font-sans text-xs text-muted-foreground">
                    Keep My Vision limited to dimensional text targets and weekly action items.
                  </p>
                </button>
              </div>

              {/* Upload & Consent Panel */}
              {visionPhotoChoice === "upload" && (
                <div className="kit-card border border-border/40 p-6 sm:p-8 space-y-6">
                  <div className="flex items-center justify-between border-b border-border/40 pb-4">
                    <div className="font-mono text-xs uppercase text-[#D6AA58] font-bold tracking-wider">
                      PRIVATE PHOTO MANAGEMENT & EXPLICIT CONSENT
                    </div>
                    <span className="font-mono text-xs text-emerald-400 font-semibold flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5" />
                      <span>Private Sandbox</span>
                    </span>
                  </div>

                  {/* Explicit Consent Checkbox */}
                  <div className="p-4 bg-[#111318] border border-border/40 flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="consent"
                      checked={consentChecked}
                      onChange={(e) => setConsentChecked(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#D6AA58] cursor-pointer"
                    />
                    <label htmlFor="consent" className="font-sans text-xs text-muted-foreground leading-relaxed cursor-pointer">
                      <span className="font-semibold text-foreground">Explicit Consent Agreement:</span> I consent to uploading my photo strictly to my private client area. I understand my image is processed in an isolated sandbox for illustrative AI goal visualizations, is never stored on public servers, and can be deleted instantly at any time.
                    </label>
                  </div>

                  {consentChecked && (
                    <div className="space-y-6">
                      {!uploadedPhotoUrl ? (
                        <div className="p-8 sm:p-12 border-2 border-dashed border-[#D6AA58]/40 text-center space-y-4 bg-[#D6AA58]/5">
                          <Upload className="w-10 h-10 text-[#D6AA58] mx-auto" />
                          <div>
                            <p className="font-heading font-semibold text-foreground text-sm">
                              Select a private baseline photo to upload
                            </p>
                            <p className="font-mono text-xs text-muted-foreground mt-1">
                              Supported: JPEG, PNG, WebP (Max 10MB)
                            </p>
                          </div>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoUpload}
                            className="hidden"
                            id="photo-upload-input"
                          />
                          <label
                            htmlFor="photo-upload-input"
                            className="btn-primary inline-flex cursor-pointer py-3.5 px-8"
                          >
                            <span className="btn-label">Choose File</span>
                          </label>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                          {/* Preview Photo Card */}
                          <div className="kit-card border border-border/40 p-4 space-y-3">
                            <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
                              <span>Private Upload</span>
                              <span className="text-emerald-400">Encrypted</span>
                            </div>
                            <div className="relative aspect-square bg-muted overflow-hidden">
                              <img
                                src={uploadedPhotoUrl}
                                alt="Uploaded private client baseline photo"
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>

                          {/* AI Goal Visualization Result / Generator */}
                          <div className="space-y-4">
                            <div className="kit-card border border-[#D6AA58]/40 p-5 space-y-4 bg-[#D6AA58]/5">
                              <div className="flex items-center justify-between">
                                <span className="px-2.5 py-0.5 bg-[#D6AA58] text-white font-mono text-[10px] font-bold uppercase">
                                  Illustrative AI Goal Visualization
                                </span>
                                <span className="font-mono text-[10px] text-muted-foreground">Faceless & Private</span>
                              </div>

                              <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                                Simulates your 6-week target (Shoulder taper + athletic posture alignment).
                              </p>

                              <button
                                onClick={handleGenerateAiGoal}
                                disabled={isGeneratingAiVisual}
                                className="btn-primary w-full py-3.5 justify-center disabled:opacity-50"
                              >
                                {isGeneratingAiVisual ? (
                                  <>
                                    <RefreshCw className="w-4 h-4 animate-spin" />
                                    <span className="btn-label">Processing AI Visualization...</span>
                                  </>
                                ) : (
                                  <>
                                    <Sparkles className="w-4 h-4" />
                                    <span className="btn-label">Generate AI Goal Overlay</span>
                                  </>
                                )}
                              </button>
                            </div>

                            {/* Delete Photo Option */}
                            <button
                              onClick={handleDeletePhoto}
                              className="btn-secondary w-full justify-center py-3.5 text-red-400 hover:text-red-300"
                            >
                              <Trash2 className="w-4 h-4" />
                              <span className="btn-label">Delete Uploaded Photo & AI Visuals</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* AI Goal Generated / Text Visual Display */}
              {(aiVisualGenerated || visionPhotoChoice === "no-photo" || visionPhotoChoice === "skip") && (
                <div className="kit-card border border-[#D6AA58]/40 p-6 sm:p-8 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/40 pb-4">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-[#D6AA58] text-white font-mono text-xs font-bold uppercase">
                        My Vision Target Roadmap
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">6-Week Focus Cycle</span>
                    </div>

                    <span className="font-mono text-xs text-[#D6AA58] font-semibold flex items-center gap-1">
                      <Info className="w-3.5 h-3.5" />
                      <span>Illustrative AI Goal Visualization — Faceless & Private</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="kit-card border border-border/40 p-5 space-y-2">
                      <span className="font-mono text-[10px] uppercase text-[#D6AA58] font-bold block">SAMPLE GOAL CARD</span>
                      <h4 className="font-heading text-lg font-semibold text-foreground">
                        "Increase shoulder press to 40lbs while dropping 3lbs body fat"
                      </h4>
                      <p className="font-sans text-xs text-muted-foreground">Targeting lean upper-body muscular definition.</p>
                    </div>

                    <div className="kit-card border border-border/40 p-5 space-y-2">
                      <span className="font-mono text-[10px] uppercase text-emerald-400 font-bold block">4-WEEK MILESTONE</span>
                      <h4 className="font-heading text-lg font-semibold text-foreground">
                        Consistent 3x Weekly Resistance Protocol
                      </h4>
                      <p className="font-sans text-xs text-muted-foreground">100% adherence on progressive eccentric load sets.</p>
                    </div>

                    <div className="kit-card border border-[#D6AA58]/40 p-5 space-y-2 bg-[#D6AA58]/5">
                      <span className="font-mono text-[10px] uppercase text-[#D6AA58] font-bold block">THIS WEEK'S ACTION</span>
                      <h4 className="font-heading text-lg font-semibold text-foreground">
                        Execute 3 Coached Sessions + 3.5L Hydration
                      </h4>
                      <p className="font-sans text-xs text-muted-foreground">Log top set loads in client progress tracker.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 6: COACH BRIEF & AI WORKFLOWS (FOR TRAINER / ADMIN) */}
          {(activeTab === "coach-brief" || userRole === "coach") && (
            <div className="space-y-8">
              <div className="kit-card border border-[#D6AA58]/40 p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D6AA58]/20 text-[#D6AA58] font-mono text-xs uppercase tracking-wider font-semibold">
                    <Brain className="w-3.5 h-3.5" />
                    <span>PRIVATE COACH BRIEF WORKFLOW (AI-POWERED)</span>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground uppercase">Admin & Trainer Workspace</span>
                </div>
                <h2 className="font-heading text-3xl font-semibold text-foreground tracking-tight">
                  Intake Data Summarizer & Weekly Program Adjuster
                </h2>
                <p className="font-sans text-muted-foreground text-sm max-w-2xl leading-relaxed">
                  Automatically compiles applicant intake data into a concise Coach Brief with follow-up suggestions, alongside weekly check-in summaries for program adjustments.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Box 1: Initial Applicant Coach Brief */}
                <div className="kit-card border border-border/40 p-6 sm:p-8 space-y-6">
                  <div className="flex items-center justify-between border-b border-border/40 pb-4">
                    <h3 className="font-heading text-xl font-semibold text-foreground flex items-center gap-2">
                      <UserCheck className="w-5 h-5 text-[#D6AA58]" />
                      <span>Applicant Intake Brief</span>
                    </h3>
                    <span className="font-mono text-[10px] uppercase px-2 py-0.5 bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20">
                      CONFIRMED APPLICANT
                    </span>
                  </div>

                  <div className="space-y-4 font-mono text-xs leading-relaxed text-muted-foreground">
                    <div className="p-4 bg-background border border-border/40 space-y-1">
                      <span className="text-[#D6AA58] font-bold uppercase block">Client Profile:</span>
                      <p className="text-foreground">Marcus Vance (EST Timezone) — Live Virtual 1:1 ($560 / 4 wks)</p>
                    </div>

                    <div className="p-4 bg-background border border-border/40 space-y-1">
                      <span className="text-[#D6AA58] font-bold uppercase block">Goals & Equipment:</span>
                      <p className="text-foreground">
                        Primary: Get Stronger & Leaner | Equipment: PowerBlocks, Bench, Bands.
                      </p>
                    </div>

                    <div className="p-4 bg-background border border-border/40 space-y-1">
                      <span className="text-[#D6AA58] font-bold uppercase block">Obstacles / Barriers:</span>
                      <p className="text-foreground">Executive travel schedule; historical right shoulder discomfort.</p>
                    </div>
                  </div>

                  {/* AI Follow-up Suggestions */}
                  <div className="p-5 kit-card border border-[#D6AA58]/40 bg-[#D6AA58]/5 space-y-3">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase text-[#D6AA58] font-bold">
                      <Sparkles className="w-4 h-4" />
                      <span>AI Follow-Up & Protocol Suggestions</span>
                    </div>
                    <ul className="space-y-2 text-xs text-foreground/90 font-mono">
                      <li className="flex items-start gap-2">
                        <ChevronRight className="w-4 h-4 text-[#D6AA58] shrink-0 mt-0.5" />
                        <span>
                          <strong>Split Proposal:</strong> 3-day upper/lower hybrid split adapted for home dumbbells.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight className="w-4 h-4 text-[#D6AA58] shrink-0 mt-0.5" />
                        <span>
                          <strong>Risk Mitigation:</strong> Substitute flat barbell bench with neutral-grip DB press at 30° incline for shoulder preservation.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight className="w-4 h-4 text-[#D6AA58] shrink-0 mt-0.5" />
                        <span>
                          <strong>Travel Contingency:</strong> Provide bodyweight & band routine for travel weeks.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Box 2: Weekly Check-in AI Program Adjustments */}
                <div className="kit-card border border-border/40 p-6 sm:p-8 space-y-6">
                  <div className="flex items-center justify-between border-b border-border/40 pb-4">
                    <h3 className="font-heading text-xl font-semibold text-foreground flex items-center gap-2">
                      <Sliders className="w-5 h-5 text-[#D6AA58]" />
                      <span>Weekly Program Adjustment System</span>
                    </h3>
                    <span className="font-mono text-[10px] uppercase px-2 py-0.5 bg-[#D6AA58]/20 text-[#D6AA58] font-bold">
                      WEEK 3 ANALYSIS
                    </span>
                  </div>

                  <div className="p-4 bg-background border border-border/40 font-mono text-xs space-y-2">
                    <div className="text-muted-foreground uppercase font-bold text-[10px]">
                      LATEST CLIENT CHECK-IN SUMMARY:
                    </div>
                    <p className="text-foreground">
                      "Workouts Completed: 3/3 | Energy: 8/10 | Shoulder feel: Stable. Requesting load progression on DB Press."
                    </p>
                  </div>

                  {/* AI Adjustment Options */}
                  <div className="space-y-3">
                    <span className="font-mono text-xs uppercase text-muted-foreground font-semibold block">
                      AI-RECOMMENDED ADJUSTMENTS FOR WEEK 4:
                    </span>

                    <div className="p-4 border border-emerald-500/30 bg-emerald-500/5 space-y-2">
                      <div className="flex items-center justify-between font-mono">
                        <span className="text-xs text-emerald-400 font-bold">
                          RECOMMENDATION #1: LOAD PROGRESSION
                        </span>
                        <span className="text-[10px] text-muted-foreground">High Confidence</span>
                      </div>
                      <p className="text-xs text-foreground font-mono">
                        Increase Incline DB Press top-set load from 35lbs to 40lbs for 3 sets of 6-8 reps.
                      </p>
                    </div>

                    <div className="p-4 border border-[#D6AA58]/30 bg-[#D6AA58]/5 space-y-2">
                      <div className="flex items-center justify-between font-mono">
                        <span className="text-xs text-[#D6AA58] font-bold">
                          RECOMMENDATION #2: MOBILITY MAINTAIN
                        </span>
                        <span className="text-[10px] text-muted-foreground">Preventative</span>
                      </div>
                      <p className="text-xs text-foreground font-mono">
                        Keep Band Y-T-W warmup series before heavy presses to maintain shoulder socket stability.
                      </p>
                    </div>

                    <button
                      onClick={() => alert("Program adjustments approved & synced to Client Weekly Plan!")}
                      className="btn-primary w-full py-3.5 justify-center"
                    >
                      <span className="btn-label">Approve & Apply Adjustments to Client Plan</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: STRIPE PAYMENT & INVOICING INTEGRATION */}
          {activeTab === "stripe-payment" && (
            <div className="space-y-8">
              <div className="kit-card border border-border/40 p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D6AA58]/15 text-[#D6AA58] font-mono text-xs uppercase tracking-wider font-semibold">
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>SECURE STRIPE PAYMENT PROCESS</span>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">PCI-DSS Level 1 Compliant</span>
                </div>
                <h2 className="font-heading text-3xl font-semibold text-foreground tracking-tight">
                  Stripe Hosted Checkout & Custom Invoices
                </h2>
                <p className="font-sans text-muted-foreground text-sm max-w-2xl leading-relaxed">
                  Cards are collected 100% securely via Stripe hosted payment links or custom invoices. No credit card numbers touch our application server.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Option A: Live Virtual Package Hosted Checkout */}
                <div className="kit-card border border-[#D6AA58]/60 p-6 sm:p-8 space-y-6 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 bg-[#D6AA58]/20 text-[#D6AA58] font-mono text-xs font-bold uppercase">
                        VIRTUAL PACKAGE CHECKOUT
                      </span>
                      <span className="font-mono text-xl font-bold text-[#D6AA58]">$560 USD</span>
                    </div>

                    <h3 className="font-heading text-xl font-semibold text-foreground">
                      Live Virtual 1:1 Package (4 Weeks)
                    </h3>
                    <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                      Includes 8 live 45-minute sessions, equipment-customized programming, and weekly check-in reviews. One-time purchase for the first 4-week cycle.
                    </p>

                    <div className="p-4 bg-background border border-border/40 font-mono text-xs text-muted-foreground space-y-2">
                      <div className="flex items-center gap-2 text-foreground font-semibold">
                        <Lock className="w-3.5 h-3.5 text-[#D6AA58]" />
                        <span>Stripe Checkout Flow:</span>
                      </div>
                      <p>1. Client applies → 2. Availability confirmed → 3. Stripe hosted checkout link sent → 4. Confirmed payment triggers instant onboarding email & scheduling access.</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border/30 space-y-3">
                    <button
                      onClick={handleStripePay}
                      disabled={paymentStatus === "processing"}
                      className="btn-primary w-full py-4 justify-center"
                    >
                      <CreditCard className="w-4 h-4" />
                      <span className="btn-label">
                        {paymentStatus === "paid"
                          ? "Pay $560 via Stripe Hosted Checkout"
                          : paymentStatus === "processing"
                          ? "Redirecting to Stripe..."
                          : "Pay $560 via Stripe"}
                      </span>
                    </button>

                    {simulatedReceiptSent && (
                      <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 font-mono text-xs text-emerald-400 text-center flex items-center justify-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Stripe Payment Confirmed! Onboarding email & first-session link sent.</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Option B: Custom Stripe Invoice for Travel Sessions */}
                <div className="kit-card border border-border/40 p-6 sm:p-8 space-y-6 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 bg-purple-500/15 text-purple-400 font-mono text-xs font-bold uppercase">
                        CUSTOM TRAVEL INVOICING
                      </span>
                      <span className="font-mono text-xl font-bold text-foreground">Custom Quote</span>
                    </div>

                    <h3 className="font-heading text-xl font-semibold text-foreground">
                      Traveling In-Person & Dedicated Travel
                    </h3>
                    <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                      Used for dedicated travel bookings (From $750 + expenses) and traveling session hubs (From $125). Custom Stripe Invoice sent after scope and dates are agreed.
                    </p>

                    <div className="space-y-3">
                      <label className="font-mono text-xs uppercase text-muted-foreground font-semibold block">
                        Simulate Custom Invoice Total ($USD):
                      </label>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-foreground font-bold">$</span>
                        <input
                          type="number"
                          value={customInvoiceAmount}
                          onChange={(e) => setCustomInvoiceAmount(e.target.value)}
                          className="w-full px-4 py-2.5 bg-[#111318] border border-border/60 text-foreground font-mono text-sm focus:border-[#D6AA58] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="font-mono text-xs uppercase text-muted-foreground font-semibold block">
                        Agreed Itinerary & Scope Notes:
                      </label>
                      <input
                        type="text"
                        value={customInvoiceNotes}
                        onChange={(e) => setCustomInvoiceNotes(e.target.value)}
                        className="w-full px-4 py-2.5 bg-[#111318] border border-border/60 text-foreground font-mono text-xs focus:border-[#D6AA58] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border/30">
                    <button
                      onClick={() =>
                        alert(
                          `Custom Stripe Invoice #${Math.floor(
                            1000 + Math.random() * 9000
                          )} for $${customInvoiceAmount} generated and sent to client email!`
                        )
                      }
                      className="btn-secondary w-full py-4 justify-center text-[#D6AA58] border-[#D6AA58]/40"
                    >
                      <Receipt className="w-4 h-4" />
                      <span className="btn-label">Generate & Send Custom Stripe Invoice</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 8: EXTERNAL CONNECTIONS CHECKLIST (FOR SITE OWNER) */}
          {activeTab === "integrations" && (
            <div className="space-y-8">
              <div className="kit-card border border-[#D6AA58]/40 p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D6AA58]/20 text-[#D6AA58] font-mono text-xs uppercase tracking-wider font-semibold">
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>PRODUCTION INTEGRATION CHECKLIST</span>
                  </div>
                  <span className="font-mono text-xs text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 border border-emerald-500/20 uppercase">
                    Safety Guard Active
                  </span>
                </div>
                <h2 className="font-heading text-3xl font-semibold text-foreground tracking-tight">
                  Required External Connections & Services
                </h2>
                <p className="font-sans text-muted-foreground text-sm max-w-2xl leading-relaxed">
                  All client area & payment workflows are fully structured. Below is the list of required external APIs. Features dependent on these services remain unpublished to public visitors until production authentication & keys are connected.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: "1. Email Delivery Service",
                    provider: "Resend / Postmark / SendGrid",
                    purpose:
                      "Sends instant application confirmations, Stripe payment receipts, onboarding instructions, and weekly check-in reminders.",
                    envVars: ["EMAIL_API_KEY", "ONBOARDING_FROM_ADDRESS", "ADMIN_ALERT_EMAIL"],
                    status: "Active (Connected to Webild Form Intake & Email Notifications)",
                  },
                  {
                    title: "2. Stripe Payment & Invoicing",
                    provider: "Stripe API & Webhook Listener",
                    purpose:
                      "Processes $560 virtual packages via Stripe Hosted Checkout links and generates custom itemized Stripe Invoices for travel bookings. Listens for `checkout.session.completed` and `invoice.paid` webhooks.",
                    envVars: ["STRIPE_SECRET_KEY", "STRIPE_WEBHOOK_SECRET", "STRIPE_VIRTUAL_PRICE_ID"],
                    status: "Structured (Card collection securely delegated to Stripe)",
                  },
                  {
                    title: "3. Private Authentication & Secure Storage",
                    provider: "Supabase Auth / Clerk + Private S3 / Supabase Bucket",
                    purpose:
                      "Handles client sign-in, session authorization, explicit consent tracking, and private encrypted image storage with instant deletion endpoints.",
                    envVars: ["AUTH_SECRET", "STORAGE_BUCKET_NAME", "STORAGE_PRIVATE_KEY"],
                    status: "Structured & Safeguarded (Photos private by default)",
                  },
                  {
                    title: "4. AI Integration API",
                    provider: "OpenAI GPT-4o / Anthropic Claude + Replicate / DALL-E 3",
                    purpose:
                      "Generates structured Coach Brief summaries, weekly check-in adjustment proposals, and illustrative AI goal visualization overlays with required AI disclaimers.",
                    envVars: ["OPENAI_API_KEY", "REPLICATE_API_TOKEN"],
                    status: "Structured (Includes AI disclaimer badges & privacy controls)",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="kit-card border border-border/40 p-6 space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-heading font-semibold text-lg text-foreground">
                          {item.title}
                        </h3>
                        <span className="font-mono text-[10px] text-[#D6AA58] font-bold px-2 py-0.5 bg-[#D6AA58]/10 border border-[#D6AA58]/30">
                          {item.status}
                        </span>
                      </div>

                      <div className="font-mono text-xs text-[#D6AA58]">
                        Service Provider: {item.provider}
                      </div>

                      <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                        {item.purpose}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-border/30 space-y-1">
                      <span className="font-mono text-[10px] text-muted-foreground uppercase font-semibold block">
                        REQUIRED ENVIRONMENT VARIABLES:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {item.envVars.map((v, i) => (
                          <code key={i} className="font-mono text-[10px] px-2 py-0.5 bg-[#111318] border border-border/40 text-foreground">
                            {v}
                          </code>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="kit-card border border-emerald-500/30 bg-emerald-500/5 p-6 font-mono text-xs text-emerald-400 space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Production Security Guard Active</span>
                </div>
                <p className="font-sans text-muted-foreground leading-relaxed">
                  Public visitors see only the polished faceless marketing site ($560 / $125 / $750 pricing, intake application, cities & travel details, and philosophy). The private client portal, payment checkout simulations, and AI workflows remain safely accessible to authorized test users and clients in preview mode.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
