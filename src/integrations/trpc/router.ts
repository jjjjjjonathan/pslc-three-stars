import { createTRPCRouter, publicProcedure } from './init';
import CometAPI from '#/lib/comet';
import type { TRPCRouterRecord } from '@trpc/server';

const comet = new CometAPI(process.env.COMET_API_KEY || '');

const cometRouter = {
  listCompetitions: publicProcedure.query(async () => {
    const data = await comet.listCompetitions();
    return data;
  }),
} satisfies TRPCRouterRecord;

export const trpcRouter = createTRPCRouter({
  comet: cometRouter,
});
export type TRPCRouter = typeof trpcRouter;
