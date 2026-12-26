import { createTRPCRouter, publicProcedure } from './init';

import type { TRPCRouterRecord } from '@trpc/server';

const cometRouter = {
  listCompetitions: publicProcedure.query(async () => {
    const response = await fetch(
      `${process.env.COMET_LIVE_URL}/competition/list/active?organizationIdFilter=${process.env.COMET_ORGANIZATION_ID}`,
      {
        method: 'GET',
        headers: {
          API_KEY: process.env.COMET_API_KEY || '',
        },
      },
    );

    const data = await response.json();
    return data;
  }),
} satisfies TRPCRouterRecord;

export const trpcRouter = createTRPCRouter({
  comet: cometRouter,
});
export type TRPCRouter = typeof trpcRouter;
