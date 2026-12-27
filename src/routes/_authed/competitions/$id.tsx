import { createFileRoute, useParams } from '@tanstack/react-router';
import { useTRPC } from '#/integrations/trpc/react';
import { useInfiniteQuery } from '@tanstack/react-query';

export const Route = createFileRoute('/_authed/competitions/$id')({
  component: RouteComponent,
  loader: async ({ params, context }) => {
    const competitionId = params.id;
    const data = await context.queryClient.query(
      context.trpc.comet.listMatches.queryOptions({ competitionId }),
    );

    return data;
  },
});

function RouteComponent() {
  const { id: competitionId } = Route.useParams();
  const trpc = useTRPC();
  const initialData = Route.useLoaderData();

  const { data } = useInfiniteQuery(
    trpc.comet.listMatches.infiniteQueryOptions(
      { competitionId },
      { getNextPageParam: (lastPage) => lastPage.result[0].id },
    ),
  );

  if (!data) {
    return (
      <ul>
        {initialData.result.map((match) => (
          <li key={match.id}>
            {match.homeTeam.name} vs. {match.awayTeam.name}
          </li>
        ))}
      </ul>
    );
  }
  const results = data.pages.flatMap((page) => page.result);
  return (
    <ul>
      {results.map((match) => (
        <li key={match.id}>
          {match.homeTeam.name} v. {match.awayTeam.name}
        </li>
      ))}
    </ul>
  );
}
