import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { getSessionFn } from '#/lib/auth-server';

export const Route = createFileRoute('/_authed')({
  beforeLoad: async () => {
    const session = await getSessionFn();

    if (!session?.user) {
      throw redirect({ to: '/login' });
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
  return <Outlet />;
}
