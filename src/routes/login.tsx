import { createFileRoute, redirect } from '@tanstack/react-router';
import Login from '#/components/Login';
import { authClient } from '#/lib/auth-client';
import { getSessionFn } from '#/lib/auth-server';

export const Route = createFileRoute('/login')({
  component: RouteComponent,
  beforeLoad: async () => {
    const session = await getSessionFn();
    if (session?.user) {
      throw redirect({ to: '/' });
    }
  },
});

function RouteComponent() {
  return <Login authClient={authClient} />;
}
