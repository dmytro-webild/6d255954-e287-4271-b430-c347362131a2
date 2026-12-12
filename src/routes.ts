export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/training', label: 'Training', pageFile: 'TrainingPage' },
  { path: '/how-it-works', label: 'How It Works', pageFile: 'HowItWorksPage' },
  { path: '/cities-and-travel', label: 'Cities & Travel', pageFile: 'CitiesTravelPage' },
  { path: '/apply', label: 'Apply', pageFile: 'ApplyPage' },
  { path: '/client-portal', label: 'Client Portal', pageFile: 'ClientPortalPage' },
  { path: '/contact', label: 'Contact', pageFile: 'ContactPage' },
  { path: '/privacy', label: 'Privacy', pageFile: 'PrivacyPage' },
  { path: '/terms', label: 'Terms', pageFile: 'TermsPage' },
];
