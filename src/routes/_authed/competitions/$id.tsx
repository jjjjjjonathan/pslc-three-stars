import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_authed/competitions/$id')({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/_authed/competitions/$id"!</div>;
}
