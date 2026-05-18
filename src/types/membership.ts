export type MembershipPlanStatus = 'available' | 'coming-soon';

export type MembershipPlan = {
  id: string;
  name: string;
  description: string;
  priceLabel: string;
  features: string[];
  status: MembershipPlanStatus;
};
