import { getUser } from '@netlify/identity';
import type { Config } from '@netlify/functions';

function configuredAdminEmails() {
  const value = Netlify.env.get('AUTH_ADMIN_GOOGLE_EMAILS') ?? '';
  return new Set(
    value
      .split(/[\s,;]+/)
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean),
  );
}

export default async () => {
  const user = await getUser();
  if (!user) {
    return Response.json(
      { isAdmin: false, roles: [] },
      { status: 401, headers: { 'Cache-Control': 'no-store' } },
    );
  }

  const email = user.email?.trim().toLowerCase() ?? '';
  const roles = (user.roles ?? []).filter((role) => role !== 'admin');
  const isAdmin = email.length > 0 && configuredAdminEmails().has(email);

  if (isAdmin) roles.push('admin');

  return Response.json(
    { isAdmin, roles: [...new Set(roles)] },
    { headers: { 'Cache-Control': 'no-store' } },
  );
};

export const config: Config = {
  path: '/api/auth/identity-role',
};
