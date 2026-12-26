import { createServerFn } from '@tanstack/react-start';
import { getRequestHeaders } from '@tanstack/react-start/server';
import { auth } from './auth';

export const getSessionFn = createServerFn({ method: 'GET' }).handler(
  async () => {
    const headers = getRequestHeaders();
    const session = await auth.api.getSession({ headers });
    return session;
  },
);

export const signIn = createServerFn({ method: 'POST' })
  .validator((creds: { email: string; password: string }) => creds)
  .handler(async ({ data }) => {
    await auth.api.signInEmail({ body: data, headers: getRequestHeaders() });
  });
