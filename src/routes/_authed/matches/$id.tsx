import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authed/matches/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_authed/matches/$id"!</div>
}
