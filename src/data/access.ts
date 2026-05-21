export type MemberRole = 'guest' | 'free' | 'premium' | 'admin';

export const roleRank: Record<MemberRole, number> = {
  guest: 0,
  free: 1,
  premium: 2,
  admin: 3,
};

export function canAccessRole(currentRole: MemberRole, requiredRole: Exclude<MemberRole, 'guest'>) {
  return roleRank[currentRole] >= roleRank[requiredRole];
}
