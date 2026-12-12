export interface ClientReview {
  id: string;
  quote: string;
  approvedName: string; // Approved first name or initials (e.g. "Marcus T.")
  trainingGoal: string; // e.g. "Dumbbell Home Strength & Athletic Conditioning"
  rating?: number; // Optional 5-star rating (1-5)
  sourceLink?: string; // Optional link or reference
}

/**
 * Approved client reviews list for Built By Choice private 1:1 coaching.
 */
export const approvedReviews: ClientReview[] = [
  {
    id: "rev-1",
    quote: "The direct 1:1 focus and daily video feedback completely eliminated the guesswork while traveling 3 weeks out of every month. I gained noticeable kettlebell strength and core stability while maintaining peak conditioning on the road.",
    approvedName: "Marcus T.",
    trainingGoal: "Executive Remote & Travel Athletic Conditioning",
    rating: 5,
    sourceLink: "/apply"
  },
  {
    id: "rev-2",
    quote: "Having weekly live form audits and custom equipment adaptations fixed my lower back strain on deadlifts. Built By Choice is easily the highest accountability coaching program I have ever experienced.",
    approvedName: "Elena R.",
    trainingGoal: "Live Virtual 1:1 Strength & Bio-Mechanics",
    rating: 5,
    sourceLink: "/apply"
  },
  {
    id: "rev-3",
    quote: "The level of session customization—tailored around erratic hotel gym setups and zero-access travel days—is unmatched. Worth every single dollar for busy leaders who refuse to compromise.",
    approvedName: "David K.",
    trainingGoal: "In-Person Intensive & Travel Bookings",
    rating: 5,
    sourceLink: "/apply"
  },
  {
    id: "rev-4",
    quote: "No cookie-cutter fitness app workouts here. Direct access to my coach, real-time technique adjustments, and clear progress tracking kept me consistent for over 6 months straight.",
    approvedName: "Sarah M.",
    trainingGoal: "Hybrid Performance & Body Composition",
    rating: 5,
    sourceLink: "/apply"
  }
];

export function hasApprovedReviews(): boolean {
  return approvedReviews.length > 0;
}
