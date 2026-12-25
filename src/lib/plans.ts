export type PlanTier = 'free' | 'pro' | 'dfy';

export type PlanConfig = {
  id: PlanTier;
  name: string;
  price: string;
  tagline: string;
  maxLinks: number | null; // null = unlimited
  showBadge: boolean;
  hasAnalytics: boolean;
  features: string[];
};

export const PLANS: Record<PlanTier, PlanConfig> = {
  free: {
    id: 'free',
    name: 'Free',
    price: '₹0',
    tagline: 'Individual & creators starting out.',
    maxLinks: 5,
    showBadge: true,
    hasAnalytics: false,
    features: [
      '1 Bento Portfolio Page',
      'Up to 5 Social & Web Links',
      'Hybrid 128px Avatar',
      'Made with LinkFile Badge',
    ],
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    price: '₹199/mo',
    tagline: 'Brands & creators converting clicks to clients.',
    maxLinks: null,
    showBadge: false,
    hasAnalytics: true,
    features: [
      'Unlimited Links & Actions',
      'Real-time Click Analytics Dashboard',
      'Verified Pro Badge & Remove Branding',
      'Direct WhatsApp Booking CTA',
    ],
  },
  dfy: {
    id: 'dfy',
    name: 'Done-For-You',
    price: '₹999 once',
    tagline: 'We design & launch your entire Bento page.',
    maxLinks: null,
    showBadge: false,
    hasAnalytics: true,
    features: [
      'Everything in Pro for 1 Year',
      'Custom Portfolio Setup & Copy',
      'WhatsApp Lead Flow Configuration',
      'Priority Support',
    ],
  },
};

export function canAddMoreLinks(plan: PlanTier, currentCount: number): boolean {
  const limit = PLANS[plan].maxLinks;
  if (limit === null) return true;
  return currentCount < limit;
}
