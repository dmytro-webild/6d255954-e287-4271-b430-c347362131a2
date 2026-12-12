export interface ClientReview {
  id: string;
  quote: string;
  approvedName: string; // Approved first name or initials (e.g. "M. K." or "Marcus")
  trainingGoal: string; // e.g. "Dumbbell Home Strength & Athletic Conditioning"
  sourceLink?: string; // Optional source link
}

/**
 * Approved client reviews list.
 * Note: Keeps section hidden until real, verified client reviews are supplied.
 * Do not populate with invented quotes, fake ratings, or artificial press mentions.
 */
export const approvedReviews: ClientReview[] = [
  // To activate reviews section, add approved client reviews here:
  // {
  //   id: "rev-1",
  //   quote: "The direct focus and customized daily feedback made all the difference.",
  //   approvedName: "D. R.",
  //   trainingGoal: "Travel-adaptive strength & body composition",
  //   sourceLink: ""
  // }
];

export function hasApprovedReviews(): boolean {
  return approvedReviews.length > 0;
}
