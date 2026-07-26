import type { Handler } from '@netlify/functions';

const handler: Handler = async (event) => {
  const payload = JSON.parse(event.body || '{}');
  const user = payload.user ?? {};

  return {
    statusCode: 200,
    body: JSON.stringify({
      app_metadata: {
        ...(user.app_metadata ?? {}),
        roles: ['member'],
      },
    }),
  };
};

export { handler };
