export type MembershipPlanStatus = 'preview' | 'coming-soon';

export type MembershipPlan = {
  id: string;
  name: string;
  description: string;
  price: string;
  period: string;
  badge: string;
  features: string[];
  cta: string;
  href: string;
  status: MembershipPlanStatus;
  highlighted?: boolean;
};
