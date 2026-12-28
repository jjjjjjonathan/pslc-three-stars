import { createFileRoute } from '@tanstack/react-router';
import { useTRPC } from '#/integrations/trpc/react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { Button } from '#/components/ui/button';

export const Route = createFileRoute('/_authed/competitions/$id')({
  component: RouteComponent,
  loader: async ({ params, context }) => {
    const id = params.id;
    const data = await context.queryClient.query(
      context.trpc.comet.getCompetitionDetails.queryOptions({ id }),
    );

    return data;
  },
});

function RouteComponent() {
  const { id: competitionId } = Route.useParams();
  const trpc = useTRPC();
  const competitionDetails = Route.useLoaderData();

  const { data, hasNextPage, fetchNextPage, isFetchingNextPage } =
    useInfiniteQuery(
      trpc.comet.listMatches.infiniteQueryOptions(
        { competitionId },
        { getNextPageParam: (lastPage) => lastPage.nextCursor },
      ),
    );

  if (!data) {
    return <p>loading</p>;
  }

  const matches = data.pages.flatMap((page) => page.matches);

  return (
    <>
      <main className='page-wrap px-4 pt-14 pb-8'>
        <section className='island-shell rise-in relative overflow-hidden rounded-4xl px-6 py-10 sm:px-10 sm:py-14'>
          <div className='pointer-events-none absolute -top-24 -left-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(79,184,178,0.32),transparent_66%)]' />
          <div className='pointer-events-none absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(47,106,74,0.18),transparent_66%)]' />
          <p className='island-kicker mb-3'>{competitionDetails.name}</p>
          <h1 className='display-title mb-5 max-w-3xl text-4xl leading-[1.02] font-bold tracking-tight text-sea-ink sm:text-6xl'>
            {competitionDetails.name}
          </h1>
          <p className='mb-8 max-w-2xl text-base text-sea-ink-soft sm:text-lg'>
            {'Select one of the matches below.'}
          </p>
        </section>

        <section className='mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {matches.map((match) => (
            <Link
              key={match.id}
              className='island-shell feature-card rise-in rounded-2xl p-5 flex flex-col align-center justify-between'
              to={`/matches/$id`}
              params={{ id: match.id.toString(10) }}
            >
              <h2 className='mb-2 text-base font-semibold text-sea-ink'>
                {match.homeTeam.name} vs. {match.awayTeam.name}
              </h2>
              <p>{match.dateTimeUTC}</p>
            </Link>
          ))}
        </section>
        <Button
          onClick={() => fetchNextPage()}
          disabled={!hasNextPage || isFetchingNextPage}
          variant='default'
          className='flex items-center w-full mt-5'
        >
          {hasNextPage
            ? isFetchingNextPage
              ? 'Wait...'
              : 'Get more'
            : 'None left'}
        </Button>
      </main>
    </>
  );
}
