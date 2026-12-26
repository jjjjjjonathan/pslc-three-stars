import { createFileRoute } from '@tanstack/react-router';
import { Link } from '@tanstack/react-router';

export const Route = createFileRoute('/_authed/')({
  component: App,
  loader: async ({ context }) => {
    const data = await context.queryClient.query(
      context.trpc.comet.listCompetitions.queryOptions(),
    );
    return data;
  },
});

function App() {
  const data = Route.useLoaderData();

  return (
    <main className='page-wrap px-4 pt-14 pb-8'>
      <section className='island-shell rise-in relative overflow-hidden rounded-4xl px-6 py-10 sm:px-10 sm:py-14'>
        <div className='pointer-events-none absolute -top-24 -left-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(79,184,178,0.32),transparent_66%)]' />
        <div className='pointer-events-none absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(47,106,74,0.18),transparent_66%)]' />
        <p className='island-kicker mb-3'>PSLC Three Stars</p>
        <h1 className='display-title mb-5 max-w-3xl text-4xl leading-[1.02] font-bold tracking-tight text-sea-ink sm:text-6xl'>
          Enter the three stars of each PSLC match
        </h1>
        <p className='mb-8 max-w-2xl text-base text-sea-ink-soft sm:text-lg'>
          {
            "This app collects three-star data from each match, entered by the MDOC or the coach of each team. This helps calculate Team Of The Week and Team Of The Year for OPL and BCPL. Start by selecting the competition you're entering for below."
          }
        </p>
      </section>

      <section className='mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {data.map((competition, index) => (
          <Link
            key={competition.id}
            className='island-shell feature-card rise-in rounded-2xl p-5 flex items-center'
            style={{ animationDelay: `${index * 90 + 80}ms` }}
            to={`/competitions/$id`}
            params={{ id: competition.id.toString(10) }}
          >
            <h2 className='mb-2 text-base font-semibold text-sea-ink'>
              {competition.name}
            </h2>
          </Link>
        ))}
      </section>
    </main>
  );
}
